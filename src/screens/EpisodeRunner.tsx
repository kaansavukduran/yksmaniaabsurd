import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, Newspaper } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { loadAllPlayableEpisodes, loadEpisodeById } from '../data/episodeRegistry';
import { getDueReviews } from '../domain/scheduler';
import { AnimatedStageEngine } from '../engine/AnimatedStageEngine';
import { BossBattleEngine } from '../engine/BossBattleEngine';
import { OsymArenaEngine } from '../engine/OsymArenaEngine';
import { SenseiDojoEngine } from '../engine/SenseiDojoEngine';
import { MiniGameDispatcher } from '../minigames/MiniGameDispatcher';
import { useGame } from '../state/useGame';
import type { BossAttack, EpisodeData, ScreenRoute } from '../types/game';

type Phase = 'intro' | 'dojo' | 'lab' | 'boss' | 'osym' | 'outro';

const PHASE_STEPS: { id: Phase; label: string }[] = [
  { id: 'intro', label: '1. Hikâye' },
  { id: 'dojo', label: '2. Sensei Dojo' },
  { id: 'lab', label: '3. Mini-Oyun' },
  { id: 'boss', label: '4. Boss Savaşı' },
  { id: 'osym', label: '5. ÖSYM Arenası' },
  { id: 'outro', label: '6. Gazete & Kapanış' },
];

interface EpisodeRunnerProps {
  episodeId: string;
  onNavigate: (route: ScreenRoute) => void;
}

export const EpisodeRunner: React.FC<EpisodeRunnerProps> = ({ episodeId, onNavigate }) => {
  const { save, recordWeakTopic, masterWeakTopic, completeEpisode, unlockEasterEgg } = useGame();
  const [episode, setEpisode] = useState<EpisodeData | null>(null);
  const [allPlayable, setAllPlayable] = useState<EpisodeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [phase, setPhase] = useState<Phase>('intro');
  const [maxReachedIdx, setMaxReachedIdx] = useState(0);
  const [earnedStars, setEarnedStars] = useState(3);

  useEffect(() => {
    setLoading(true);
    setPhase('intro');
    setMaxReachedIdx(0);
    Promise.all([loadEpisodeById(episodeId), loadAllPlayableEpisodes()])
      .then(([ep, all]) => {
        setEpisode(ep ?? null);
        setAllPlayable(all);
      })
      .finally(() => setLoading(false));
  }, [episodeId]);

  useEffect(() => {
    if (phase === 'dojo') AudioManager.playMusic('dojo');
    else if (phase === 'lab') AudioManager.playMusic('lab');
    else if (phase === 'osym') AudioManager.playMusic('exam_zen');
    else if (phase === 'intro' || phase === 'outro') AudioManager.playMusic('map');
  }, [phase]);

  // Adaptive OMEGA attacks generated dynamically from player's real Weak Topics!
  const adaptiveAttacks = useMemo<BossAttack[]>(() => {
    if (!episode?.boss.isAdaptiveFinal) return [];
    const weakest = Object.values(save.weakTopics)
      .sort((a, b) => b.misses - b.mastered - (a.misses - a.mastered))
      .slice(0, 5);
    const pulled: BossAttack[] = [];
    for (const wt of weakest) {
      const srcEp = allPlayable.find((e) => e.id === wt.episodeId);
      const match = srcEp?.boss.attacks.find((a) => a.conceptTag === wt.tag) ?? srcEp?.boss.attacks[0];
      if (match && !pulled.some((p) => p.id === `omega_${match.id}`)) {
        pulled.push({
          ...match,
          id: `omega_${match.id}`,
          attackName: `👑 OMEGA ADAPTİF EVRİM (${wt.label})`,
          bossLine: `Biiip! Hata Merkezi’ndeki "${wt.label}" açığından evrimleştim! ${match.bossLine}`,
        });
      }
    }
    return pulled;
  }, [episode, save.weakTopics, allPlayable]);

  if (loading) {
    return (
      <main className="main-container">
        <div className="comic-panel" style={{ textAlign: 'center', padding: '2rem' }}>
          Epizot yükleniyor...
        </div>
      </main>
    );
  }

  if (!episode) {
    return (
      <main className="main-container">
        <div className="comic-panel" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2>Epizot bulunamadı!</h2>
          <button type="button" className="btn btn-amber" style={{ marginTop: '1rem' }} onClick={() => onNavigate({ name: 'map' })}>
            Haritaya Dön
          </button>
        </div>
      </main>
    );
  }

  const advanceTo = (next: Phase) => {
    const idx = PHASE_STEPS.findIndex((p) => p.id === next);
    setMaxReachedIdx((m) => Math.max(m, idx));
    setPhase(next);
  };

  const currentIdx = PHASE_STEPS.findIndex((p) => p.id === phase);
  const dueReview = getDueReviews(save.completedEpisodes).find((d) => d.episodeId === episode.id);

  const nextEpisode = (() => {
    const pos = allPlayable.findIndex((e) => e.id === episode.id);
    return pos >= 0 && pos + 1 < allPlayable.length ? allPlayable[pos + 1] : undefined;
  })();

  return (
    <main className="main-container">
      <div className="ep-stepper">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-paper btn-sm"
            onClick={() => {
              AudioManager.playSfx('click');
              onNavigate({ name: 'map', track: episode.examTrack, subjectId: episode.subjectId });
            }}
          >
            <ArrowLeft size={14} /> Harita
          </button>
          <span className="ep-code">{episode.code}</span>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem' }}>
            {episode.absurdTitle}
          </strong>
        </div>

        <div className="stepper-pills">
          {PHASE_STEPS.map((st, idx) => {
            const isCurrent = idx === currentIdx;
            const isDone = idx < currentIdx;
            const clickable = idx <= maxReachedIdx || save.freeExploreMode;
            return (
              <button
                key={st.id}
                type="button"
                className={`step-pill ${isCurrent ? 'active' : isDone ? 'done' : ''}`}
                disabled={!clickable}
                style={{ cursor: clickable ? 'pointer' : 'default' }}
                onClick={() => {
                  if (clickable) {
                    AudioManager.playSfx('click');
                    setPhase(st.id);
                  }
                }}
              >
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {phase === 'intro' && (
        <AnimatedStageEngine
          key={`intro-${episode.id}`}
          lines={episode.storyIntro}
          defaultSceneBg={episode.sceneBg}
          playerName={save.playerName}
          badgeText={`${episode.code} • ${episode.unitTitle.toUpperCase()}`}
          easterEggId={episode.easterEggId}
          reducedMotion={save.reducedMotion}
          onUnlockEasterEgg={unlockEasterEgg}
          onComplete={() => advanceTo('dojo')}
        />
      )}

      {phase === 'dojo' && (
        <SenseiDojoEngine
          key={`dojo-${episode.id}`}
          cards={episode.dojoCards}
          episodeTitle={`${episode.code} — ${episode.curriculumTitle}`}
          reducedMotion={save.reducedMotion}
          onComplete={() => advanceTo('lab')}
        />
      )}

      {phase === 'lab' && (
        <MiniGameDispatcher
          key={`lab-${episode.id}`}
          config={episode.miniGame}
          onMiss={(tag, label) => recordWeakTopic(tag, label, episode.subjectId, episode.id)}
          onComplete={() => advanceTo('boss')}
        />
      )}

      {phase === 'boss' && (
        <BossBattleEngine
          key={`boss-${episode.id}`}
          boss={episode.boss}
          playerName={save.playerName}
          difficulty={save.difficulty}
          unlockedAllies={save.unlockedAllies}
          adaptiveAttacks={adaptiveAttacks}
          reducedMotion={save.reducedMotion}
          onRecordMiss={(tag, label) => recordWeakTopic(tag, label, episode.subjectId, episode.id)}
          onRecordMaster={(tag) => masterWeakTopic(tag)}
          onVictory={() => advanceTo('osym')}
        />
      )}

      {phase === 'osym' && (
        <OsymArenaEngine
          key={`osym-${episode.id}`}
          episodeCode={episode.code}
          questions={episode.osymQuestions}
          onRecordMiss={(tag, label) => recordWeakTopic(tag, label, episode.subjectId, episode.id)}
          onRecordMaster={(tag) => masterWeakTopic(tag)}
          onComplete={(stars, scorePct) => {
            setEarnedStars(stars);
            completeEpisode({
              episodeId: episode.id,
              subjectId: episode.subjectId,
              stars,
              scorePct,
              allyUnlocked: episode.allyUnlocked,
              hardcore: save.difficulty === 'hardcore',
              completedReviewMilestone: dueReview?.milestoneDay,
            });
            advanceTo('outro');
          }}
        />
      )}

      {phase === 'outro' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* ÖSYM GAZETESİ VICTORY CARD */}
          <article className="gazette-card">
            <div className="gazette-banner">
              <Newspaper size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              ÖSYM GAZETESİ — SON DAKİKA ÖZEL BASKI
            </div>
            <h2 style={{ fontSize: '1.45rem', textAlign: 'center' }}>
              {episode.codex.gazetteHeadline.replaceAll('{player}', save.playerName)}
            </h2>
            <p style={{ textAlign: 'center', marginTop: '0.4rem', fontWeight: 700, fontSize: '0.9rem' }}>
              Bölüm: {episode.code} ({episode.curriculumTitle}) • Kazanılan Yıldız: {'⭐'.repeat(earnedStars)}
            </p>
          </article>

          <AnimatedStageEngine
            key={`outro-${episode.id}`}
            lines={episode.storyOutro}
            defaultSceneBg={episode.sceneBg}
            playerName={save.playerName}
            badgeText={`${episode.code} TAMAMLANDI!`}
            easterEggId={episode.easterEggId}
            reducedMotion={save.reducedMotion}
            onUnlockEasterEgg={unlockEasterEgg}
            onComplete={() => {
              if (nextEpisode) {
                onNavigate({ name: 'episode', episodeId: nextEpisode.id });
              } else {
                onNavigate({ name: 'map', track: episode.examTrack, subjectId: episode.subjectId });
              }
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
            <button
              type="button"
              className="btn btn-paper"
              onClick={() => onNavigate({ name: 'map', track: episode.examTrack, subjectId: episode.subjectId })}
            >
              Haritaya Dön
            </button>
            {nextEpisode && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate({ name: 'episode', episodeId: nextEpisode.id })}
              >
                Sonraki Epizot: {nextEpisode.code} <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
