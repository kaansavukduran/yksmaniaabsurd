import React, { useEffect, useState } from 'react';
import { AlertTriangle, ArrowLeft, Lock, Play, Star, Unlock } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { SUBJECT_WORLDS, SUBJECT_WORLD_BY_ID } from '../data/cast';
import { loadSubjectEpisodes, PLAYABLE_SUBJECT_IDS } from '../data/episodeRegistry';
import { getDueReviews, getPendingWeakTopics } from '../domain/scheduler';
import { useGame } from '../state/useGame';
import type { EpisodeData, ExamTrack, ScreenRoute, SubjectId } from '../types/game';
import { SpriteActor } from '../visuals/SpriteActor';

interface MultiverseMapScreenProps {
  initialTrack?: ExamTrack;
  initialSubjectId?: SubjectId;
  onNavigate: (route: ScreenRoute) => void;
}

export const MultiverseMapScreen: React.FC<MultiverseMapScreenProps> = ({
  initialTrack = 'FOUNDATION',
  initialSubjectId,
  onNavigate,
}) => {
  const { save, toggleFreeExplore } = useGame();
  const [track, setTrack] = useState<ExamTrack>(initialTrack);
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(initialSubjectId ?? null);
  const [episodes, setEpisodes] = useState<EpisodeData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AudioManager.playMusic('map');
  }, []);

  useEffect(() => {
    if (!selectedSubject) return;
    setLoading(true);
    loadSubjectEpisodes(selectedSubject)
      .then((list) => setEpisodes(list))
      .finally(() => setLoading(false));
  }, [selectedSubject]);

  const pendingWeak = getPendingWeakTopics(save.weakTopics);
  const dueReviews = getDueReviews(save.completedEpisodes);

  if (selectedSubject) {
    const world = SUBJECT_WORLD_BY_ID.get(selectedSubject);
    return (
      <main className="main-container">
        <div className="ep-stepper">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-paper btn-sm"
              onClick={() => {
                AudioManager.playSfx('click');
                setSelectedSubject(null);
              }}
            >
              <ArrowLeft size={15} /> Tüm Dünyalar
            </button>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
              {world?.emoji} {world?.name} — {world?.worldTitle}
            </strong>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${save.freeExploreMode ? 'btn-aqua' : 'btn-paper'}`}
            onClick={() => {
              AudioManager.playSfx('click');
              toggleFreeExplore();
            }}
          >
            {save.freeExploreMode ? <Unlock size={14} /> : <Lock size={14} />}
            Serbest Keşif: {save.freeExploreMode ? 'AÇIK' : 'KAPALI'}
          </button>
        </div>

        {/* Interactive Serpentine 2D Adventure Map */}
        {!loading && episodes.length > 0 && (
          <div className="comic-panel" style={{ marginBottom: '1rem', padding: '0.8rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="ep-code">🗺️ 2D MACERA YOLU • {episodes.length} OYNANABİLİR EPİZOT</span>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                Bölge Boss’u: <strong>{world?.bossName}</strong>
              </span>
            </div>

            <svg
              viewBox={`0 0 920 ${Math.ceil(episodes.length / 5) * 86 + 34}`}
              width="100%"
              style={{ background: '#0E2A33', borderRadius: 12, border: '2.5px solid var(--ink)', display: 'block' }}
            >
              {episodes.map((ep, idx) => {
                const row = Math.floor(idx / 5);
                const colInRow = idx % 5;
                const col = row % 2 === 0 ? colInRow : 4 - colInRow;
                const x = 96 + col * 180;
                const y = 52 + row * 84;
                const next = episodes[idx + 1];
                const prog = save.completedEpisodes[ep.id];
                const unlocked = save.freeExploreMode || idx === 0 || Boolean(save.completedEpisodes[episodes[idx - 1].id]);

                let lineEl: React.ReactNode = null;
                if (next) {
                  const nr = Math.floor((idx + 1) / 5);
                  const ncRaw = (idx + 1) % 5;
                  const nc = nr % 2 === 0 ? ncRaw : 4 - ncRaw;
                  const nx = 96 + nc * 180;
                  const ny = 52 + nr * 84;
                  lineEl = (
                    <line
                      x1={x}
                      y1={y}
                      x2={nx}
                      y2={ny}
                      stroke={prog ? '#4ADE80' : '#475569'}
                      strokeWidth="5"
                      strokeDasharray={prog ? undefined : '8 6'}
                    />
                  );
                }

                return (
                  <g key={ep.id}>
                    {lineEl}
                    <g
                      onClick={() => {
                        if (!unlocked) return;
                        AudioManager.playSfx('click');
                        onNavigate({ name: 'episode', episodeId: ep.id });
                      }}
                      style={{ cursor: unlocked ? 'pointer' : 'not-allowed' }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={ep.boss.isWorldBoss ? 25 : 21}
                        fill={prog ? '#22C55E' : unlocked ? '#FBBF24' : '#334155'}
                        stroke="#102931"
                        strokeWidth="3.5"
                      />
                      <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill={unlocked ? '#102931' : '#94A3B8'}>
                        {ep.code.split(' ')[1] ?? idx + 1}
                      </text>
                      <text x={x} y={y + 36} textAnchor="middle" fontSize="10" fontWeight="700" fill="#FDF8EC">
                        {ep.absurdTitle.slice(0, 20)}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {loading ? (
          <div className="comic-panel" style={{ textAlign: 'center', padding: '2rem' }}>
            Yükleniyor...
          </div>
        ) : episodes.length === 0 ? (
          <div className="comic-panel" style={{ textAlign: 'center', padding: '2rem' }}>
            <SpriteActor character={world?.senseiId ?? 'aion'} emotion="think" height={120} />
            <h2 style={{ marginTop: '0.6rem' }}>{world?.name} Çok Yakında Açılıyor!</h2>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.4rem', fontWeight: 600 }}>
              Bu dünya sonraki sürüm güncellemesinde ({world?.plannedEpisodes} tam epizot, {world?.osymTopicCount} ÖSYM alt konusu)
              canlı olarak eklenecek!
            </p>
          </div>
        ) : (
          <div className="episodes-grid">
            {episodes.map((ep, idx) => {
              const prog = save.completedEpisodes[ep.id];
              const unlocked = save.freeExploreMode || idx === 0 || Boolean(save.completedEpisodes[episodes[idx - 1].id]);
              return (
                <article key={ep.id} className={`ep-card ${unlocked ? '' : 'locked'}`}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                      <span className="ep-code">{ep.code}</span>
                      <div style={{ display: 'flex', gap: 2 }}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            size={15}
                            fill={prog && s <= prog.stars ? '#FBBF24' : 'transparent'}
                            color={prog && s <= prog.stars ? '#D97706' : '#94A3B8'}
                          />
                        ))}
                      </div>
                    </div>
                    <h3 style={{ fontSize: '1.08rem', marginTop: '0.45rem' }}>{ep.absurdTitle}</h3>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--aqua)', marginTop: 2 }}>
                      {ep.curriculumTitle}
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', marginTop: '0.35rem' }}>
                      {ep.shortHook}
                    </p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.4rem' }}>
                    <span style={{ fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>
                      ⚔️ {ep.boss.name}
                    </span>
                    <button
                      type="button"
                      className={`btn btn-sm ${prog ? 'btn-primary' : 'btn-amber'}`}
                      disabled={!unlocked}
                      onClick={() => {
                        AudioManager.playSfx('gong');
                        onNavigate({ name: 'episode', episodeId: ep.id });
                      }}
                    >
                      <Play size={13} fill="currentColor" /> {prog ? 'Tekrar Oyna' : 'Başla'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    );
  }

  const visibleWorlds = SUBJECT_WORLDS.filter((w) => w.examTrack === track);

  return (
    <main className="main-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${track === 'FOUNDATION' ? 'btn-aqua' : 'btn-paper'}`}
            onClick={() => setTrack('FOUNDATION')}
          >
            🧱 Bölge 0: Temel İnşa (10 Ep)
          </button>
          <button
            type="button"
            className={`btn btn-sm ${track === 'TYT' ? 'btn-primary' : 'btn-paper'}`}
            onClick={() => setTrack('TYT')}
          >
            🏝️ Sezon 1: TYT Takımadaları (10 Ders)
          </button>
          <button
            type="button"
            className={`btn btn-sm ${track === 'AYT' ? 'btn-amber' : 'btn-paper'}`}
            onClick={() => setTrack('AYT')}
          >
            🗼 Sezon 2: AYT Sayısal Kulesi (5 Ders)
          </button>
          <button
            type="button"
            className={`btn btn-sm ${track === 'CROSS' ? 'btn-crimson' : 'btn-paper'}`}
            onClick={() => setTrack('CROSS')}
          >
            🌀 Çapraz-Ders Kaos (5 Ep)
          </button>
        </div>

        <button
          type="button"
          className={`btn btn-sm ${save.freeExploreMode ? 'btn-aqua' : 'btn-paper'}`}
          onClick={() => {
            AudioManager.playSfx('click');
            toggleFreeExplore();
          }}
        >
          {save.freeExploreMode ? <Unlock size={14} /> : <Lock size={14} />}
          Serbest Keşif: {save.freeExploreMode ? 'AÇIK' : 'KAPALI'}
        </button>
      </div>

      {/* Mutant Ambush / Due Review Banner */}
      {(pendingWeak.length > 0 || dueReviews.length > 0) && (
        <div
          style={{
            marginBottom: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: 14,
            border: '3px solid var(--crimson)',
            background: 'var(--crimson-pale)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.88rem' }}>
            <AlertTriangle size={20} color="var(--crimson)" />
            <span>
              <strong>⚠️ MUTANT PUSU ALARMI!</strong> Hata Merkezi’nde <strong>{pendingWeak.length} zayıf konu</strong> ve{' '}
              <strong>{dueReviews.length} günü gelen tekrar</strong> bekliyor!
            </span>
          </div>
          <button
            type="button"
            className="btn btn-crimson btn-sm"
            onClick={() => onNavigate({ name: 'exam', mode: 'WEAK' })}
          >
            Pusuyu Temizle →
          </button>
        </div>
      )}

      <div className="worlds-grid">
        {visibleWorlds.map((w) => {
          const isPlayable = PLAYABLE_SUBJECT_IDS.includes(w.id);
          const prefix = w.id === 'temel-insa' ? 'fnd-' : `${w.id}-`;
          const doneCount = Object.keys(save.completedEpisodes).filter((id) => id.startsWith(prefix)).length;
          const pct = Math.min(100, Math.round((doneCount / Math.max(1, w.plannedEpisodes)) * 100));

          return (
            <button
              key={w.id}
              type="button"
              className="world-card"
              onClick={() => {
                AudioManager.playSfx('click');
                setSelectedSubject(w.id);
              }}
              style={{ borderTopWidth: 6, borderTopColor: w.accent }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <div>
                  <span className="ep-code" style={{ background: isPlayable ? 'var(--emerald-pale)' : 'var(--paper-warm)' }}>
                    {isPlayable ? '✅ OYNANABİLİR' : '⏳ SONRAKİ SÜRÜM'}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', marginTop: '0.4rem' }}>
                    {w.emoji} {w.name}
                  </h3>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--aqua)' }}>{w.worldTitle}</div>
                </div>
                <SpriteActor character={w.senseiId} emotion="happy" height={72} reducedMotion={save.reducedMotion} />
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', fontWeight: 600 }}>
                📚 {w.osymTopicCount} ÖSYM alt konusu • {w.plannedEpisodes} Epizot • ⚔️ {w.bossName}
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginBottom: 3 }}>
                  <span>İlerleme</span>
                  <span>
                    {doneCount} / {w.plannedEpisodes} (%{pct})
                  </span>
                </div>
                <div className="hp-bar-outer" style={{ height: 10 }}>
                  <div className="hp-bar-fill player" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
};
