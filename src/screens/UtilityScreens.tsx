import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Download,
  Flame,
  PenTool,
  Play,
  Printer,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { CAST, getRankForXp, RANKS_AND_COSTUMES, SUBJECT_WORLD_BY_ID, SUBJECT_WORLDS, TROPHIES } from '../data/cast';
import { loadAllPlayableEpisodes } from '../data/episodeRegistry';
import { OSYM_TOPICS } from '../data/osymCatalog';
import {
  buildExamPaper,
  computeExamReadiness,
  computeSubjectBreakdown,
  SMART_PRESETS,
  type BuiltExamPaper,
} from '../domain/examEngine';
import {
  calculateNet,
  computePlusFiveNetCompass,
  daysBetween,
  getDueReviews,
  getPendingWeakTopics,
  toLocalDateKey,
} from '../domain/scheduler';
import { ScratchpadOverlay } from '../engine/ScratchpadOverlay';
import { useGame } from '../state/useGame';
import type {
  EpisodeData,
  ExamRecord,
  ScreenRoute,
  SubjectId,
  TrapStatement,
} from '../types/game';
import { SpriteActor } from '../visuals/SpriteActor';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function formatClock(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* ==================== 1. TODAY HUB SCREEN ==================== */
export const TodayHubScreen: React.FC<{ onNavigate: (r: ScreenRoute) => void }> = ({ onNavigate }) => {
  const { save, setTargetGoal, claimDailyQuest } = useGame();
  const [pomodoroSec, setPomodoroSec] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setPomodoroSec((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          AudioManager.playSfx('gong');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const dueReviews = getDueReviews(save.completedEpisodes);
  const pendingWeak = getPendingWeakTopics(save.weakTopics);
  const compass = computePlusFiveNetCompass(save);
  const readiness = useMemo(() => computeExamReadiness(save), [save]);
  const daysToExam = Math.max(0, daysBetween(toLocalDateKey(), save.examDateIso));

  const quests = [
    {
      id: 'q_ep',
      title: '1 Epizot Tamamla',
      done: save.dailyQuests.episodesDone >= 1,
      progress: `${save.dailyQuests.episodesDone}/1`,
      xp: 80,
    },
    {
      id: 'q_weak',
      title: '2 Zayıf Konu Temizle',
      done: save.dailyQuests.weakCleared >= 2,
      progress: `${save.dailyQuests.weakCleared}/2`,
      xp: 90,
    },
    {
      id: 'q_trap',
      title: '1 Tuzak Avcısı Turu Oyna',
      done: save.dailyQuests.trapRunsDone >= 1,
      progress: `${save.dailyQuests.trapRunsDone}/1`,
      xp: 70,
    },
  ];

  const mins = String(Math.floor(pomodoroSec / 60)).padStart(2, '0');
  const secs = String(pomodoroSec % 60).padStart(2, '0');

  return (
    <main className="main-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section className="comic-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <SpriteActor character="aion" emotion="happy" height={106} reducedMotion={save.reducedMotion} />
          <div>
            <span className="ep-code"><Calendar size={13} /> BUGÜN MERKEZİ • 1/3/7/21 SİSTEMİ</span>
            <h1 style={{ fontSize: '1.6rem', marginTop: '0.35rem' }}>Hoş geldin {save.playerName}!</h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginTop: 2 }}>
              🎯 Hedef: <strong>{save.targetGoal}</strong> • Kalan Gün: <strong>{daysToExam} gün</strong> • Hazırlık: <strong>%{readiness.overallPct}</strong>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          {([15, 30, 60] as const).map((m) => (
            <button
              key={m}
              type="button"
              className={`btn btn-sm ${m === 15 ? 'btn-primary' : m === 30 ? 'btn-aqua' : 'btn-amber'}`}
              onClick={() => onNavigate({ name: 'exam', mode: 'SMART', smartMinutes: m })}
            >
              <Sparkles size={14} /> Akıllı {m} dk
            </button>
          ))}
          <button type="button" className="btn btn-sm btn-paper" onClick={() => onNavigate({ name: 'exam', mode: 'RESCUE' })}>
            🩹 5 dk Kurtarma
          </button>
          {pendingWeak.length > 0 && (
            <button type="button" className="btn btn-sm btn-crimson" onClick={() => onNavigate({ name: 'exam', mode: 'WEAK' })}>
              🧹 Mutant Pusu ({pendingWeak.length})
            </button>
          )}
        </div>
      </section>

      <div className="dojo-grid">
        {/* Daily Quests & Pomodoro */}
        <section className="comic-panel">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.6rem' }}>🔥 Günlük 3 Mini Görev (Seri: {save.streakDays} gün)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
            {quests.map((q) => {
              const claimed = save.dailyQuests.claimedIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.55rem 0.75rem',
                    borderRadius: 10,
                    border: '2px solid var(--ink)',
                    background: q.done ? 'var(--emerald-pale)' : 'var(--paper-warm)',
                  }}
                >
                  <div>
                    <strong>{q.title}</strong>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Durum: {q.progress}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-amber"
                    disabled={!q.done || claimed}
                    onClick={() => {
                      AudioManager.playSfx('level_up');
                      claimDailyQuest(q.id, q.xp);
                    }}
                  >
                    {claimed ? '✅ Alındı' : `+${q.xp} XP`}
                  </button>
                </div>
              );
            })}
          </div>

          <h3 style={{ fontSize: '1.05rem', marginBottom: '0.45rem' }}>
            <Clock size={16} style={{ verticalAlign: 'middle' }} /> Ortak Kum Saati (Pomodoro)
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 800 }}>
              {mins}:{secs}
            </span>
            <button type="button" className="btn btn-sm btn-primary" onClick={() => setTimerRunning((v) => !v)}>
              {timerRunning ? 'Duraklat' : 'Başlat'}
            </button>
            <button type="button" className="btn btn-sm btn-paper" onClick={() => { setTimerRunning(false); setPomodoroSec(25 * 60); }}>
              25 dk
            </button>
            <button type="button" className="btn btn-sm btn-paper" onClick={() => { setTimerRunning(false); setPomodoroSec(45 * 60); }}>
              45 dk
            </button>
          </div>
        </section>

        {/* 1/3/7/21 Due Reviews & +5 Net Compass */}
        <section className="comic-panel">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.55rem' }}>🧭 +5 Net Pusulası &amp; 1/3/7/21 Tekrarlar</h2>
          {dueReviews.length > 0 ? (
            <div style={{ marginBottom: '0.8rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--crimson)', marginBottom: 4 }}>
                📅 Günü Gelen Tekrarlar ({dueReviews.length}):
              </div>
              {dueReviews.slice(0, 4).map((d) => (
                <div key={d.episodeId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>
                    {d.episodeId} • {d.milestoneDay}. Gün Tekrarı
                  </span>
                  <button type="button" className="btn btn-sm btn-amber" onClick={() => onNavigate({ name: 'episode', episodeId: d.episodeId })}>
                    Tekrarla →
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-soft)', marginBottom: '0.75rem' }}>
              ✅ Bugün gecikmiş 1/3/7/21 tekrarın yok! Yeni bir epizot bitirip takvimi doldurabilirsin.
            </p>
          )}

          {compass.length > 0 ? (
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--aqua)', marginBottom: 4 }}>
                🎯 En Hızlı Net Artıracak Zayıf Konuların ({pendingWeak.length} açık hata):
              </div>
              {compass.map((c) => (
                <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.45rem 0.6rem', background: 'var(--paper-warm)', borderRadius: 9, marginBottom: 4 }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                    {c.label} <strong style={{ color: 'var(--emerald)' }}>(+{c.estimatedNetGain} net)</strong>
                  </span>
                  <button type="button" className="btn btn-sm btn-paper" onClick={() => onNavigate({ name: 'episode', episodeId: c.episodeId })}>
                    Çalış
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              Hata Merkezi şu an tertemiz! Deneme veya Epizot çözdükçe +5 Net Pusulası zayıf konularını otomatik saptayacak.
            </p>
          )}

          <div style={{ marginTop: '0.85rem', paddingTop: '0.7rem', borderTop: '2px dashed var(--ink-muted)', display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', alignItems: 'end' }}>
            <div>
              <label htmlFor="goal-input" style={{ fontSize: '0.75rem', fontWeight: 800, display: 'block', marginBottom: 3 }}>
                HEDEF BÖLÜMÜN / SIRALAMAN:
              </label>
              <input
                id="goal-input"
                type="text"
                className="comic-input"
                value={save.targetGoal}
                onChange={(e) => setTargetGoal(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="exam-date-input" style={{ fontSize: '0.75rem', fontWeight: 800, display: 'block', marginBottom: 3 }}>
                YKS TARİHİ:
              </label>
              <input
                id="exam-date-input"
                type="date"
                className="comic-input"
                value={save.examDateIso}
                onChange={(e) => setTargetGoal(save.targetGoal, e.target.value)}
              />
            </div>
          </div>
        </section>
      </div>

      {/* 15-Subject Exam Readiness Thermometer */}
      <section className="comic-panel warm">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <h2 style={{ fontSize: '1.18rem' }}>🌡️ Sınav Hazırlık Termometresi ({readiness.totalDoneEps}/{readiness.totalPlannedEps} Epizot)</h2>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 800 }}>
            <span className="ep-code">🧱 Temel: %{readiness.foundationsPct}</span>
            <span className="ep-code">🏝️ TYT: %{readiness.tytPct}</span>
            <span className="ep-code">🗼 AYT Sayısal: %{readiness.aytPct}</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: '0.5rem' }}>
          {readiness.perSubject.filter((s) => s.examTrack === 'TYT' || s.examTrack === 'AYT').map((s) => (
            <button
              key={s.subjectId}
              type="button"
              onClick={() => onNavigate({ name: 'map', track: s.examTrack, subjectId: s.subjectId })}
              style={{
                textAlign: 'left',
                padding: '0.55rem 0.65rem',
                borderRadius: 10,
                border: '2px solid var(--ink)',
                background: 'var(--paper-card)',
                cursor: 'pointer',
                color: 'var(--ink)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 800 }}>
                <span>{s.emoji} {s.name}</span>
                <span>{s.doneEps}/{s.totalEps}</span>
              </div>
              <div style={{ height: 8, background: 'var(--paper-warm)', borderRadius: 99, border: '1.5px solid var(--ink)', marginTop: 5, overflow: 'hidden' }}>
                <div style={{ width: `${s.pct}%`, height: '100%', background: s.pct >= 100 ? 'var(--emerald)' : 'var(--aqua)' }} />
              </div>
              {s.weakCount > 0 && (
                <div style={{ fontSize: '0.7rem', color: 'var(--crimson)', fontWeight: 800, marginTop: 3 }}>
                  ⚠️ {s.weakCount} zayıf konu bekliyor
                </div>
              )}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};

/* ==================== 2. EXAM ARENA SCREEN (OPTICAL SHEET + NET) ==================== */
export const ExamArenaScreen: React.FC<{
  initialMode?: ExamRecord['mode'];
  initialSubjectId?: SubjectId;
  initialSmartMinutes?: 15 | 30 | 60;
  onNavigate: (r: ScreenRoute) => void;
}> = ({ initialMode, initialSubjectId, initialSmartMinutes, onNavigate }) => {
  const { save, recordExamResult, recordWeakTopic, masterWeakTopic } = useGame();
  const [episodes, setEpisodes] = useState<EpisodeData[]>([]);
  const [paper, setPaper] = useState<BuiltExamPaper | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [scratchOpen, setScratchOpen] = useState(false);

  useEffect(() => {
    loadAllPlayableEpisodes().then(setEpisodes).catch(() => {});
  }, []);

  const allQuestions = useMemo(() => episodes.flatMap((e) => e.osymQuestions), [episodes]);
  const questionCountBySubject = useMemo(() => {
    const counts: Partial<Record<SubjectId, number>> = {};
    for (const q of allQuestions) {
      counts[q.subjectId] = (counts[q.subjectId] ?? 0) + 1;
    }
    return counts;
  }, [allQuestions]);

  const startExam = (mode: ExamRecord['mode'], subj?: SubjectId, smartMin?: 15 | 30 | 60) => {
    if (episodes.length === 0) return;
    const built = buildExamPaper({
      mode,
      episodes,
      save,
      subjectId: subj,
      smartMinutes: smartMin ?? 15,
    });
    if (built.questions.length === 0) return;
    setPaper(built);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setElapsedSec(0);
    setSubmitted(false);
    AudioManager.playMusic('exam_zen');
    AudioManager.playSfx('gong');
  };

  const finishExam = () => {
    if (!paper || submitted) return;
    let correct = 0;
    let wrong = 0;
    let empty = 0;
    paper.questions.forEach((q, i) => {
      const ans = answers[i];
      if (ans === undefined) empty += 1;
      else if (ans === q.correctIndex) {
        correct += 1;
        masterWeakTopic(q.conceptTag);
      } else {
        wrong += 1;
        recordWeakTopic(q.conceptTag, q.topicLabel, q.subjectId, paper.episodeByQuestionId[q.id] ?? 'fnd-01');
      }
    });
    const net = calculateNet(correct, wrong);
    recordExamResult({
      mode: paper.mode,
      subjectId: paper.subjectId,
      correct,
      wrong,
      empty,
      net,
      durationSec: elapsedSec,
      totalQuestions: paper.questions.length,
    });
    setSubmitted(true);
    AudioManager.playSfx('victory');
  };

  useEffect(() => {
    if (!paper || submitted) return;
    const id = window.setInterval(() => {
      setElapsedSec((s) => {
        const next = s + 1;
        if (next >= paper.timeLimitSec) {
          window.clearInterval(id);
          finishExam();
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paper, submitted]);

  useEffect(() => {
    if (initialMode && episodes.length > 0 && !paper) {
      startExam(initialMode, initialSubjectId, initialSmartMinutes);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, initialSubjectId, initialSmartMinutes, episodes.length]);

  const branchWorlds = useMemo(
    () => SUBJECT_WORLDS.filter((w) => w.examTrack === 'TYT' || w.examTrack === 'AYT'),
    [],
  );

  if (!paper) {
    return (
      <main className="main-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <section className="comic-panel">
          <span className="ep-code"><Target size={13} /> GERÇEK ÖSYM DENEME ARENASI • NET = D − Y/4</span>
          <h1 style={{ fontSize: '1.6rem', marginTop: '0.35rem' }}>📝 Optik Formlu YKS Deneme Simülatörü</h1>
          <p style={{ color: 'var(--ink-soft)', marginTop: '0.35rem' }}>
            Havuzda <strong>{allQuestions.length} özgün 5 şıklı ÖSYM sorusu</strong> (15/15 ders, 510/510 alt konu) hazır!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 1fr))', gap: '0.7rem', marginTop: '1rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => startExam('TYT_FULL')}>
              🏝️ Tam TYT (120 Soru • 165 dk)
            </button>
            <button type="button" className="btn btn-amber" onClick={() => startExam('AYT_SAY_FULL')}>
              🗼 Tam AYT Sayısal (80 Soru • 180 dk)
            </button>
            <button type="button" className="btn btn-crimson" onClick={() => startExam('WEAK')}>
              🧹 Mutant Pusu (Zayıf Konular)
            </button>
            <button type="button" className="btn btn-paper" onClick={() => startExam('RESCUE')}>
              🩹 5 dk Kurtarma (5 Soru)
            </button>
          </div>

          <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '2px dashed var(--ink-muted)' }}>
            <h2 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>⚡ Akıllı Oturum Seç (Zayıf Konu Öncelikli)</h2>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {([15, 30, 60] as const).map((m) => (
                <button key={m} type="button" className="btn btn-sm btn-aqua" onClick={() => startExam('SMART', undefined, m)}>
                  <Sparkles size={14} /> {SMART_PRESETS[m].label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '2px dashed var(--ink-muted)' }}>
            <h2 style={{ fontSize: '1.05rem', marginBottom: '0.55rem' }}>🎯 15 Branş Denemesi (Boss Rush)</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '0.45rem' }}>
              {branchWorlds.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className="btn btn-sm btn-paper"
                  style={{ justifyContent: 'space-between' }}
                  onClick={() => startExam('BRANCH', w.id)}
                >
                  <span>{w.emoji} {w.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', opacity: 0.75 }}>
                    {Math.min(20, questionCountBySubject[w.id] ?? 0)}S
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {save.examHistory.length > 0 && (
          <section className="comic-panel warm">
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>📊 Son Deneme Karnelerin</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {save.examHistory.slice(0, 8).map((h) => (
                <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 700, padding: '0.45rem 0.65rem', background: 'var(--paper-card)', borderRadius: 8, border: '2px solid var(--ink)' }}>
                  <span>{h.date} • {h.subjectId ? (SUBJECT_WORLD_BY_ID.get(h.subjectId)?.name ?? h.mode) : h.mode}</span>
                  <span>✅ {h.correct} • ❌ {h.wrong} • ⬜ {h.empty}</span>
                  <span style={{ color: 'var(--emerald)' }}>NET: {h.net} / {h.totalQuestions}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  if (submitted) {
    const correct = paper.questions.filter((q, i) => answers[i] === q.correctIndex).length;
    const wrong = paper.questions.filter((q, i) => answers[i] !== undefined && answers[i] !== q.correctIndex).length;
    const empty = paper.questions.length - correct - wrong;
    const net = calculateNet(correct, wrong);
    const breakdown = computeSubjectBreakdown(paper.questions, answers);

    return (
      <main className="main-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <section className="comic-panel">
          <span className="ep-code">{paper.title}</span>
          <h1 style={{ fontSize: '1.65rem', marginTop: '0.35rem' }}>🏁 Deneme Sonuç Karnesi</h1>
          <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', margin: '0.85rem 0', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>
            <span className="ep-code">✅ Doğru: {correct}</span>
            <span className="ep-code">❌ Yanlış: {wrong}</span>
            <span className="ep-code">⬜ Boş: {empty}</span>
            <span className="ep-code" style={{ background: 'var(--emerald-pale)', color: '#102931' }}>🏆 NET: {net}</span>
            <span className="ep-code">⏱️ {formatClock(elapsedSec)}</span>
          </div>

          <h2 style={{ fontSize: '1.12rem', marginTop: '0.9rem', marginBottom: '0.5rem' }}>📊 Ders Bazlı Net Dağılımı</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
              <thead>
                <tr style={{ background: 'var(--paper-warm)', borderBottom: '2px solid var(--ink)' }}>
                  <th style={{ textAlign: 'left', padding: '0.45rem' }}>Ders</th>
                  <th style={{ textAlign: 'center', padding: '0.45rem' }}>Soru</th>
                  <th style={{ textAlign: 'center', padding: '0.45rem' }}>Doğru</th>
                  <th style={{ textAlign: 'center', padding: '0.45rem' }}>Yanlış</th>
                  <th style={{ textAlign: 'center', padding: '0.45rem' }}>Boş</th>
                  <th style={{ textAlign: 'right', padding: '0.45rem' }}>NET</th>
                </tr>
              </thead>
              <tbody>
                {breakdown.map((row) => (
                  <tr key={row.subjectId} style={{ borderBottom: '1px solid var(--ink-muted)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>{row.emoji} {row.label}</td>
                    <td style={{ textAlign: 'center', fontFamily: 'var(--font-mono)' }}>{row.total}</td>
                    <td style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', color: 'var(--emerald)', fontWeight: 800 }}>{row.correct}</td>
                    <td style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', color: 'var(--crimson)', fontWeight: 800 }}>{row.wrong}</td>
                    <td style={{ textAlign: 'center', fontFamily: 'var(--font-mono)' }}>{row.empty}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{row.net}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <button type="button" className="btn btn-amber" onClick={() => setPaper(null)}>
              Yeni Deneme Seç
            </button>
            <button type="button" className="btn btn-aqua" onClick={() => onNavigate({ name: 'today' })}>
              🧭 +5 Net Pusulasına Git
            </button>
          </div>
        </section>

        <section className="comic-panel warm">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>🔎 Soru Bazlı Çözüm &amp; Hızlı Epizot Dönüşü</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {paper.questions.map((q, i) => {
              const userAns = answers[i];
              const ok = userAns === q.correctIndex;
              const epId = paper.episodeByQuestionId[q.id];
              return (
                <div key={q.id} style={{ padding: '0.75rem', borderRadius: 12, border: '2px solid var(--ink)', background: ok ? 'var(--emerald-pale)' : 'var(--paper-card)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.9rem' }}>
                      Soru {i + 1} ({q.topicLabel}) — {userAns === undefined ? '⬜ Boş' : ok ? '✅ Doğru' : `❌ Senin: ${LETTERS[userAns]} | Doğru: ${LETTERS[q.correctIndex]}`}
                    </strong>
                    {!ok && epId && (
                      <button type="button" className="btn btn-sm btn-paper" onClick={() => onNavigate({ name: 'episode', episodeId: epId })}>
                        Konuyu Çalış →
                      </button>
                    )}
                  </div>
                  <p style={{ fontSize: '0.84rem', marginTop: 4 }}>{q.solutionSteps.join(' → ')}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  const q = paper.questions[currentIdx];
  const remainingSec = Math.max(0, paper.timeLimitSec - elapsedSec);
  const lowTime = remainingSec <= 300;
  const curWorld = SUBJECT_WORLD_BY_ID.get(q.subjectId);
  const answeredCount = Object.keys(answers).length;

  return (
    <main className="main-container">
      <div className="dojo-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <section className="comic-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="ep-code">
                SORU {currentIdx + 1}/{paper.questions.length}
              </span>
              <span className="ep-code" style={{ background: lowTime ? 'var(--crimson-pale)' : 'var(--paper-warm)', color: lowTime ? 'var(--crimson)' : 'var(--ink)' }}>
                ⏳ Kalan: {formatClock(remainingSec)}
              </span>
              {curWorld && (
                <span className="ep-code">
                  {curWorld.emoji} {curWorld.name}
                </span>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button type="button" className="btn btn-sm btn-paper" onClick={() => setScratchOpen(true)}>
                <PenTool size={13} /> Karalama
              </button>
              <button
                type="button"
                className={`btn btn-sm ${flagged[currentIdx] ? 'btn-amber' : 'btn-paper'}`}
                onClick={() => setFlagged((p) => ({ ...p, [currentIdx]: !p[currentIdx] }))}
              >
                🚩 {flagged[currentIdx] ? 'Turlama İşaretli' : 'Sonra Dön'}
              </button>
            </div>
          </div>

          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.6rem' }}>{q.stem}</p>
          {q.statements && (
            <div style={{ borderLeft: '4px solid var(--amber)', paddingLeft: '0.65rem', marginBottom: '0.6rem' }}>
              {q.statements.map((s) => <p key={s} style={{ fontWeight: 600 }}>{s}</p>)}
            </div>
          )}
          {q.questionEnd && <p style={{ fontWeight: 800, marginBottom: '0.6rem' }}>{q.questionEnd}</p>}

          <div className="options-grid">
            {q.options.map((opt, oIdx) => (
              <button
                key={opt}
                type="button"
                className={`option-btn ${answers[currentIdx] === oIdx ? 'selected' : ''}`}
                onClick={() => {
                  AudioManager.playSfx('click');
                  setAnswers((p) => {
                    const copy = { ...p };
                    if (copy[currentIdx] === oIdx) delete copy[currentIdx];
                    else copy[currentIdx] = oIdx;
                    return copy;
                  });
                }}
              >
                <span className="option-letter">{LETTERS[oIdx]}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.9rem' }}>
            <button type="button" className="btn btn-paper btn-sm" disabled={currentIdx === 0} onClick={() => setCurrentIdx((i) => i - 1)}>
              ← Önceki
            </button>
            <button type="button" className="btn btn-amber btn-sm" disabled={currentIdx + 1 >= paper.questions.length} onClick={() => setCurrentIdx((i) => i + 1)}>
              Sonraki →
            </button>
          </div>
        </section>

        {/* Optical Form Sidebar */}
        <aside className="comic-panel warm">
          <h3 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>📋 Optik Form ({answeredCount}/{paper.questions.length})</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginBottom: '0.55rem' }}>{paper.title}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.3rem', marginBottom: '0.9rem', maxHeight: 360, overflowY: 'auto' }}>
            {paper.questions.map((item, i) => {
              const ans = answers[i];
              const isFl = flagged[i];
              return (
                <button
                  key={item.id}
                  type="button"
                  title={`${i + 1}. ${item.topicLabel}`}
                  onClick={() => setCurrentIdx(i)}
                  style={{
                    padding: '0.32rem 0',
                    borderRadius: 7,
                    border: i === currentIdx ? '3px solid var(--crimson)' : '2px solid var(--ink)',
                    background: ans !== undefined ? 'var(--emerald-pale)' : isFl ? 'var(--amber-pale)' : 'var(--paper-card)',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 800,
                    fontSize: '0.74rem',
                    cursor: 'pointer',
                    color: ans !== undefined || isFl ? '#102931' : 'var(--ink)',
                  }}
                >
                  {i + 1}
                  {ans !== undefined ? LETTERS[ans] : isFl ? '🚩' : ''}
                </button>
              );
            })}
          </div>
          <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={finishExam}>
            🏁 Sınavı Bitir &amp; Net Hesapla
          </button>
        </aside>
      </div>

      <ScratchpadOverlay open={scratchOpen} onClose={() => setScratchOpen(false)} title={`Deneme Soru ${currentIdx + 1} Karalama`} />
    </main>
  );
};

/* ==================== 3. 60-SECOND TRAP HUNTER ARCADE ==================== */
const BUILTIN_TRAPS: TrapStatement[] = [
  { id: 'bt1', subjectId: 'tyt-biyoloji', statement: 'Yeryüzündeki tüm canlılar oksijenli solunum yapar.', isTrap: true, explanation: 'TUZAK! Bazı bakteriler oksijensiz solunum veya fermantasyon yapar; ortak olan ATP üretimidir.' },
  { id: 'bt2', subjectId: 'tyt-fizik', statement: 'Uluslararası Birim Sistemi (SI)’nde sıcaklığın temel birimi Kelvin (K)’dir.', isTrap: false, explanation: 'DOĞRU! SI sıcaklık birimi °C değil Kelvin’dir.' },
  { id: 'bt3', subjectId: 'tyt-matematik', statement: '−4² ile (−4)² ifadelerinin ikisi de +16’ya eşittir.', isTrap: true, explanation: 'TUZAK! −4² = −16 iken (−4)² = +16’dır.' },
  { id: 'bt4', subjectId: 'tyt-kimya', statement: 'O₂ gazı iki atomlu olduğu için bir bileşiktir.', isTrap: true, explanation: 'TUZAK! O₂ tek tür atom içerdiğinden moleküler ELEMENT’tir.' },
  { id: 'bt5', subjectId: 'tyt-cografya', statement: '1/50.000 ölçekli harita, 1/500.000 ölçekli haritadan daha büyük ölçeklidir.', isTrap: false, explanation: 'DOĞRU! Payda küçüldükçe kesir büyür ve harita daha ayrıntılı olur.' },
  { id: 'bt6', subjectId: 'tyt-tarih', statement: '1453 yılı 15. yüzyılın ikinci yarısında yer alır.', isTrap: false, explanation: 'DOĞRU! 14 + 1 = 15. yüzyıl, 53 > 50 olduğu için 2. yarı!' },
  { id: 'bt7', subjectId: 'tyt-turkce', statement: '"Balıkçı" sözcüğünün kökü "bal"dır.', isTrap: true, explanation: 'TUZAK! Kök ile sözcük arasında anlam bağı gerekir; kök "balık"tır.' },
  { id: 'bt8', subjectId: 'tyt-geometri', statement: 'Her kare aynı zamanda bir dikdörtgendir.', isTrap: false, explanation: 'DOĞRU! Kare, 4 açısı 90° olan özel bir dikdörtgendir.' },
  { id: 'bt9', subjectId: 'tyt-matematik', statement: '√(9 + 16) işlemi √9 + √16 = 7 biçiminde hesaplanır.', isTrap: true, explanation: 'TUZAK! Önce kök içi toplanır: √25 = 5!' },
  { id: 'bt10', subjectId: 'tyt-kimya', statement: '20 g tuz ile 80 g su karıştırılırsa çözelti kütlece %20’lik olur.', isTrap: false, explanation: 'DOĞRU! Toplam çözelti 100 g olduğundan 20/100 = %20!' },
];

type TrapFilter = 'ALL' | 'TYT_FEN' | 'TYT_MAT' | 'TYT_SOZ' | 'AYT_SAY';

export const TrapHunterScreen: React.FC = () => {
  const { save, recordTrapHunterScore } = useGame();
  const [allTraps, setAllTraps] = useState<TrapStatement[]>(BUILTIN_TRAPS);
  const [filter, setFilter] = useState<TrapFilter>('ALL');
  const [deck, setDeck] = useState<TrapStatement[]>(BUILTIN_TRAPS);
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [idx, setIdx] = useState(0);
  const [lastMsg, setLastMsg] = useState<string | null>(null);

  useEffect(() => {
    loadAllPlayableEpisodes().then((eps) => {
      const fromEps = eps.flatMap((e) => e.traps ?? []);
      if (fromEps.length > 0) setAllTraps([...BUILTIN_TRAPS, ...fromEps]);
    });
  }, []);

  const filteredPool = useMemo(() => {
    const match = allTraps.filter((t) => {
      if (filter === 'ALL') return true;
      if (filter === 'TYT_FEN') return ['tyt-fizik', 'tyt-kimya', 'tyt-biyoloji'].includes(t.subjectId);
      if (filter === 'TYT_MAT') return ['tyt-matematik', 'tyt-geometri'].includes(t.subjectId);
      if (filter === 'TYT_SOZ') return ['tyt-turkce', 'tyt-tarih', 'tyt-cografya', 'tyt-felsefe', 'tyt-din'].includes(t.subjectId);
      return t.subjectId.startsWith('ayt-') || t.subjectId === 'capraz-kaos';
    });
    return match.length > 0 ? match : allTraps;
  }, [allTraps, filter]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false);
          recordTrapHunterScore(score);
          AudioManager.playSfx('victory');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, score, recordTrapHunterScore]);

  const cur = deck[idx % deck.length] ?? BUILTIN_TRAPS[0];
  const curWorld = SUBJECT_WORLD_BY_ID.get(cur.subjectId);

  const stamp = (guessIsTrap: boolean) => {
    const ok = guessIsTrap === cur.isTrap;
    AudioManager.playSfx(ok ? 'stamp' : 'wrong');
    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((s) => s + (nextStreak >= 5 ? 2 : 1));
    } else {
      setStreak(0);
    }
    setLastMsg((ok ? '✅ DOĞRU DAMGA! ' : '❌ YANLIŞ! ') + cur.explanation);
    setIdx((i) => i + 1);
  };

  return (
    <main className="main-container">
      <section className="comic-panel" style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
        <span className="ep-code"><ShieldAlert size={13} /> 60 SANİYE ÖSYM TUZAK AVCISI • HAVUZ: {allTraps.length} KART • REKOR: {save.trapHunterBestScore}</span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.45rem' }}>🚨 Doğru mu, ÖSYM Tuzağı mı?!</h1>

        {!playing ? (
          <div style={{ marginTop: '1rem' }}>
            <p style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>
              60 saniyede 15 dersten klasik YKS tuzaklarını koklayıp <strong>✅ DOĞRU</strong> veya{' '}
              <strong>🚨 TUZAK!</strong> damgasını bas! 5+ kombo = <strong>2× puan!</strong>
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.85rem' }}>
              {(
                [
                  ['ALL', `Tümü (${allTraps.length})`],
                  ['TYT_MAT', 'TYT Mat-Geo'],
                  ['TYT_FEN', 'TYT Fen'],
                  ['TYT_SOZ', 'TYT Türkçe-Sosyal'],
                  ['AYT_SAY', 'AYT Sayısal & Kaos'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`btn btn-sm ${filter === id ? 'btn-amber' : 'btn-paper'}`}
                  onClick={() => setFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            {timeLeft === 0 && (
              <div className="ep-code" style={{ marginTop: '0.85rem', fontSize: '1rem' }}>
                🏆 Son Skorun: {score} Puan!
              </div>
            )}
            <div style={{ marginTop: '1rem' }}>
              <button
                type="button"
                className="btn btn-crimson btn-lg"
                onClick={() => {
                  const shuffled = [...filteredPool].sort(() => Math.random() - 0.5);
                  setDeck(shuffled);
                  setScore(0);
                  setStreak(0);
                  setTimeLeft(60);
                  setIdx(0);
                  setLastMsg(null);
                  setPlaying(true);
                  AudioManager.playSfx('gong');
                }}
              >
                <Play size={18} /> 60 sn Avı Başlat ({filteredPool.length} Kart)
              </button>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontWeight: 800, marginBottom: '0.7rem' }}>
              <span>⏱️ {timeLeft} sn</span>
              <span>{curWorld ? `${curWorld.emoji} ${curWorld.name}` : cur.subjectId}</span>
              <span>🔥 Skor: {score} {streak >= 5 ? '(2× KOMBO!)' : streak >= 2 ? `(×${streak})` : ''}</span>
            </div>
            <div style={{ background: '#0E2A33', color: '#FDF8EC', border: '3px solid var(--ink)', borderRadius: 14, padding: '1.35rem', fontSize: '1.12rem', fontWeight: 700, marginBottom: '1rem' }}>
              “{cur.statement}”
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => stamp(false)}>
                ✅ DOĞRU BİLGİ
              </button>
              <button type="button" className="btn btn-crimson btn-lg" onClick={() => stamp(true)}>
                🚨 ÖSYM TUZAĞI!
              </button>
            </div>
            {lastMsg && (
              <div style={{ marginTop: '0.85rem', padding: '0.65rem', background: 'var(--paper-warm)', border: '2px solid var(--ink)', borderRadius: 10, fontWeight: 700, fontSize: '0.86rem' }}>
                {lastMsg}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
};

/* ==================== 4. CODEX & CHEATSHEET SCREEN ==================== */
export const CodexNotebookScreen: React.FC = () => {
  const [episodes, setEpisodes] = useState<EpisodeData[]>([]);
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'ALL'>('ALL');
  const [tab, setTab] = useState<'rules' | 'traps' | 'terms' | 'catalog'>('rules');

  useEffect(() => {
    loadAllPlayableEpisodes().then(setEpisodes).catch(() => {});
  }, []);

  const totalTrapsCount = useMemo(
    () => episodes.reduce((acc, e) => acc + e.codex.osymTraps.length, 0),
    [episodes],
  );
  const totalTermsCount = useMemo(
    () => episodes.reduce((acc, e) => acc + e.codex.keyTerms.length, 0),
    [episodes],
  );

  const qLower = query.trim().toLowerCase();
  const filteredEps = useMemo(
    () =>
      episodes.filter((e) => {
        if (subjectFilter !== 'ALL' && e.subjectId !== subjectFilter) return false;
        if (!qLower) return true;
        return (
          e.curriculumTitle.toLowerCase().includes(qLower) ||
          e.absurdTitle.toLowerCase().includes(qLower) ||
          e.code.toLowerCase().includes(qLower) ||
          e.codex.goldenRules.some((r) => r.toLowerCase().includes(qLower)) ||
          e.codex.osymTraps.some((t) => t.toLowerCase().includes(qLower)) ||
          e.codex.keyTerms.some((k) => k.term.toLowerCase().includes(qLower) || k.def.toLowerCase().includes(qLower))
        );
      }),
    [episodes, subjectFilter, qLower],
  );

  const filteredCatalog = useMemo(
    () =>
      OSYM_TOPICS.filter((t) => {
        if (subjectFilter !== 'ALL' && t.subjectId !== subjectFilter) return false;
        if (!qLower) return true;
        return t.title.toLowerCase().includes(qLower) || t.subjectLabel.toLowerCase().includes(qLower);
      }),
    [subjectFilter, qLower],
  );

  return (
    <main className="main-container codex-print-root" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section className="comic-panel no-print">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div>
            <span className="ep-code"><BookOpen size={13} /> BÜYÜK KODEKS &amp; CEP ÖZETİ</span>
            <h1 style={{ fontSize: '1.55rem', marginTop: '0.35rem' }}>📓 Altın Kurallar, {totalTrapsCount} ÖSYM Tuzağı &amp; 510 Konu</h1>
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button type="button" className={`btn btn-sm ${tab === 'rules' ? 'btn-amber' : 'btn-paper'}`} onClick={() => setTab('rules')}>
              🔑 Altın Kurallar ({filteredEps.length})
            </button>
            <button type="button" className={`btn btn-sm ${tab === 'traps' ? 'btn-crimson' : 'btn-paper'}`} onClick={() => setTab('traps')}>
              ⚠️ Tuzaklar ({totalTrapsCount})
            </button>
            <button type="button" className={`btn btn-sm ${tab === 'terms' ? 'btn-primary' : 'btn-paper'}`} onClick={() => setTab('terms')}>
              📖 Kavramlar ({totalTermsCount})
            </button>
            <button type="button" className={`btn btn-sm ${tab === 'catalog' ? 'btn-aqua' : 'btn-paper'}`} onClick={() => setTab('catalog')}>
              📚 510 Konu
            </button>
            <button type="button" className="btn btn-sm btn-paper" onClick={() => window.print()}>
              <Printer size={14} /> Yazdır / PDF
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 240px) 1fr', gap: '0.6rem', marginTop: '0.8rem' }} className="codex-filter-row">
          <select
            aria-label="Ders Filtresi"
            className="comic-input"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as SubjectId | 'ALL')}
          >
            <option value="ALL">🌐 Tüm 17 Dünya (181 Epizot)</option>
            {SUBJECT_WORLDS.map((w) => (
              <option key={w.id} value={w.id}>
                {w.emoji} {w.name} ({w.plannedEpisodes} Ep)
              </option>
            ))}
          </select>
          <input
            type="search"
            className="comic-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Konu, formül, kavram veya ÖSYM tuzağı ara (ör. türev, pH, enzim, kesir, paragraf)..."
          />
        </div>
      </section>

      {tab === 'catalog' ? (
        <section className="comic-panel">
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginBottom: '0.7rem' }}>
            Toplam <strong>{filteredCatalog.length} / {OSYM_TOPICS.length}</strong> kanonik TYT &amp; AYT Sayısal alt konusu listeleniyor (tamamı %100 oynanabilir).
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))', gap: '0.45rem', maxHeight: 560, overflowY: 'auto' }}>
            {filteredCatalog.map((t) => (
              <div key={t.id} style={{ padding: '0.45rem 0.65rem', border: '1.5px solid var(--ink)', borderRadius: 8, background: 'var(--paper-warm)', fontSize: '0.82rem' }}>
                <strong style={{ color: 'var(--aqua)' }}>{t.subjectLabel}:</strong> {t.title}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="episodes-grid">
          {filteredEps.slice(0, subjectFilter === 'ALL' && !qLower ? 48 : filteredEps.length).map((ep) => (
            <article key={ep.id} className="comic-panel codex-card" style={{ padding: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                <span className="ep-code">{ep.code}</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--ink-muted)' }}>{ep.unitTitle}</span>
              </div>
              <h3 style={{ fontSize: '1.02rem', marginTop: '0.35rem' }}>{ep.curriculumTitle}</h3>
              {tab === 'rules' && (
                <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem', fontSize: '0.84rem', fontWeight: 600 }}>
                  {ep.codex.goldenRules.map((r) => <li key={r} style={{ marginBottom: 3 }}>{r}</li>)}
                </ul>
              )}
              {tab === 'traps' && (
                <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem', fontSize: '0.84rem', fontWeight: 700, color: 'var(--crimson)' }}>
                  {ep.codex.osymTraps.map((t) => <li key={t} style={{ marginBottom: 3 }}>⚠️ {t}</li>)}
                </ul>
              )}
              {tab === 'terms' && (
                <dl style={{ margin: '0.5rem 0 0', fontSize: '0.82rem' }}>
                  {ep.codex.keyTerms.map((k) => (
                    <div key={k.term} style={{ marginBottom: 5 }}>
                      <dt style={{ fontWeight: 800, color: 'var(--aqua)' }}>{k.term}</dt>
                      <dd style={{ margin: 0, color: 'var(--ink-soft)' }}>{k.def}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </article>
          ))}
        </div>
      )}
      {tab !== 'catalog' && subjectFilter === 'ALL' && !qLower && filteredEps.length > 48 && (
        <p className="no-print" style={{ textAlign: 'center', fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
          İlk 48 epizot gösteriliyor — tüm {filteredEps.length} epizodu incelemek veya PDF yazdırmak için yukarıdan bir ders seç ya da arama yap!
        </p>
      )}
    </main>
  );
};

/* ==================== METALLIC SVG TROPHY MEDALLION ==================== */
const TIER_PALETTE = {
  bronze: { rim: '#B45309', fill: '#F59E0B', shine: '#FDE68A', ribbon: '#DC2626', label: 'BRONZ' },
  silver: { rim: '#475569', fill: '#CBD5E1', shine: '#F8FAFC', ribbon: '#0284C7', label: 'GÜMÜŞ' },
  gold: { rim: '#A16207', fill: '#FACC15', shine: '#FEF9C3', ribbon: '#16A34A', label: 'ALTIN' },
  platinum: { rim: '#0E7490', fill: '#67E8F9', shine: '#ECFEFF', ribbon: '#E11D48', label: 'PLATİN' },
} as const;

const TrophyMedalSvg: React.FC<{ tier: 'bronze' | 'silver' | 'gold' | 'platinum'; icon: string; unlocked: boolean }> = ({
  tier,
  icon,
  unlocked,
}) => {
  const p = TIER_PALETTE[tier];
  return (
    <svg width="48" height="54" viewBox="0 0 48 54" aria-hidden="true" style={{ flexShrink: 0, filter: unlocked ? 'none' : 'grayscale(1) opacity(0.55)' }}>
      <polygon points="15,34 9,52 19,47 22,52 24,36" fill={p.ribbon} stroke="#0F172A" strokeWidth="2" />
      <polygon points="33,34 39,52 29,47 26,52 24,36" fill={p.ribbon} stroke="#0F172A" strokeWidth="2" />
      <circle cx="24" cy="22" r="19" fill={p.rim} stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="24" cy="22" r="14.5" fill={p.fill} stroke="#0F172A" strokeWidth="1.5" />
      <path d="M13 15 Q24 6 35 15" fill="none" stroke={p.shine} strokeWidth="2.5" strokeLinecap="round" />
      <text x="24" y="27" textAnchor="middle" fontSize="15">{icon}</text>
    </svg>
  );
};

const COLLECTIBLE_ALLY_IDS = [
  'aylin_atp',
  'pisi_0',
  'moli',
  'pi_nokyo',
  'virgul_ninja',
  'meridyen',
  'kaptan_lokosit',
  'bezelye_abi',
  'ribo_zom',
  'kloro_cicek',
  'sokrat_baykus',
  'ferman_kurye',
] as const;

/* ==================== 5. TROPHIES, COSTUMES, EASTER EGGS & SETTINGS ==================== */
export const TrophiesSettingsScreen: React.FC = () => {
  const {
    save,
    setTheme,
    setFontMode,
    setDifficulty,
    setReducedMotion,
    setActiveCostume,
    exportSaveJson,
    importSaveJson,
    resetProgress,
  } = useGame();
  const [importText, setImportText] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const rank = getRankForXp(save.xp);

  const handleDownload = () => {
    const blob = new Blob([exportSaveJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `osym-mania-absurd-yedek-${toLocalDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="main-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Settings */}
      <section className="comic-panel">
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>⚙️ Görünüm, Zorluk &amp; Yedekleme Ayarları</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.85rem' }}>
          <div>
            <strong style={{ fontSize: '0.82rem', display: 'block', marginBottom: 4 }}>🎨 TEMA:</strong>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {(['comic', 'dark', 'matrix'] as const).map((t) => (
                <button key={t} type="button" className={`btn btn-sm ${save.theme === t ? 'btn-amber' : 'btn-paper'}`} onClick={() => setTheme(t)}>
                  {t === 'comic' ? 'Neo-Comic' : t === 'dark' ? 'ÖSYM Gece' : 'Matrix'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <strong style={{ fontSize: '0.82rem', display: 'block', marginBottom: 4 }}>⚔️ BOSS ZORLUK MODU:</strong>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button type="button" className={`btn btn-sm ${save.difficulty === 'story' ? 'btn-primary' : 'btn-paper'}`} onClick={() => setDifficulty('story')}>
                Hikâye &amp; Öğrenme
              </button>
              <button type="button" className={`btn btn-sm ${save.difficulty === 'hardcore' ? 'btn-crimson' : 'btn-paper'}`} onClick={() => setDifficulty('hardcore')}>
                <Flame size={13} /> YKS Hardcore
              </button>
            </div>
          </div>

          <div>
            <strong style={{ fontSize: '0.82rem', display: 'block', marginBottom: 4 }}>🔤 OKUNABİLİRLİK &amp; HAREKET:</strong>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button type="button" className={`btn btn-sm ${save.fontMode === 'lexend' ? 'btn-aqua' : 'btn-paper'}`} onClick={() => setFontMode(save.fontMode === 'lexend' ? 'default' : 'lexend')}>
                Lexend: {save.fontMode === 'lexend' ? 'AÇIK' : 'KAPALI'}
              </button>
              <button type="button" className={`btn btn-sm ${save.reducedMotion ? 'btn-aqua' : 'btn-paper'}`} onClick={() => setReducedMotion(!save.reducedMotion)}>
                Azaltılmış Hareket: {save.reducedMotion ? 'AÇIK' : 'KAPALI'}
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.9rem', alignItems: 'center' }}>
          <button type="button" className="btn btn-sm btn-primary" onClick={handleDownload}>
            <Download size={14} /> JSON Yedek İndir
          </button>
          <input
            type="text"
            className="comic-input"
            style={{ maxWidth: 280 }}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Yedek JSON metnini yapıştır..."
          />
          <button
            type="button"
            className="btn btn-sm btn-aqua"
            onClick={() => {
              const ok = importSaveJson(importText);
              setMsg(ok ? '✅ Yedek başarıyla geri yüklendi!' : '❌ Geçersiz JSON verisi!');
            }}
          >
            <Upload size={14} /> Geri Yükle
          </button>
          {!confirmReset ? (
            <button type="button" className="btn btn-sm btn-crimson" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={14} /> İlerlemeyi Sıfırla
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-sm btn-crimson"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
                setMsg('♻️ İlerleme sıfırlandı (tema/ses ayarların korundu).');
              }}
            >
              <AlertTriangle size={14} /> Emin misin? Onayla!
            </button>
          )}
        </div>
        {msg && <p style={{ marginTop: '0.5rem', fontWeight: 700, fontSize: '0.86rem' }}>{msg}</p>}
      </section>

      {/* 12 Costumes */}
      <section className="comic-panel">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>
          🧥 12 Rütbe &amp; Kostüm Gardırobu (Mevcut: {rank.emoji} {rank.title})
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '0.55rem' }}>
          {RANKS_AND_COSTUMES.map((c) => {
            const unlocked = save.xp >= c.minXp;
            return (
              <button
                key={c.id}
                type="button"
                disabled={!unlocked}
                onClick={() => setActiveCostume(c.id)}
                className={`btn btn-sm ${save.activeCostumeId === c.id ? 'btn-amber' : 'btn-paper'}`}
                style={{ flexDirection: 'column', padding: '0.6rem', opacity: unlocked ? 1 : 0.45 }}
              >
                <span style={{ fontSize: '1.3rem' }}>{c.emoji}</span>
                <span>{c.title}</span>
                <small style={{ fontSize: '0.7rem' }}>{c.costumeName} ({c.minXp} XP)</small>
              </button>
            );
          })}
        </div>
      </section>

      {/* Full 12/12 Ally Roster */}
      <section className="comic-panel warm">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>
          🤝 12 Yol Arkadaşı &amp; Aktif Boss Güçleri ({save.unlockedAllies.length}/12)
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 1fr))', gap: '0.55rem' }}>
          {COLLECTIBLE_ALLY_IDS.map((aid) => {
            const m = CAST[aid];
            const unlocked = save.unlockedAllies.includes(aid);
            return (
              <div
                key={aid}
                style={{
                  padding: '0.65rem',
                  borderRadius: 12,
                  border: '2px solid var(--ink)',
                  background: unlocked ? 'var(--paper-card)' : 'var(--paper-warm)',
                  opacity: unlocked ? 1 : 0.6,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                  {unlocked ? m.emoji : '🔒'} {m.name}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>{m.role}</div>
                {m.allyPower ? (
                  <div style={{ fontSize: '0.74rem', marginTop: 4, fontWeight: 700, color: 'var(--aqua)' }}>
                    ⚡ {m.allyPower.name}: {m.allyPower.desc}
                  </div>
                ) : (
                  <div style={{ fontSize: '0.74rem', marginTop: 4, fontStyle: 'italic', color: 'var(--ink-soft)' }}>
                    “{m.tagline}”
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 36 Metallic SVG Trophies */}
      <section className="comic-panel">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>
          <Award size={18} style={{ verticalAlign: 'middle' }} /> 36 Metalik Kupa Vitrini ({save.unlockedTrophies.length}/{TROPHIES.length})
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(245px, 1fr))', gap: '0.6rem' }}>
          {TROPHIES.map((t) => {
            const has = save.unlockedTrophies.includes(t.id);
            const pal = TIER_PALETTE[t.tier];
            return (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.55rem 0.65rem',
                  borderRadius: 12,
                  border: '2px solid var(--ink)',
                  background: has ? 'var(--amber-pale)' : 'var(--paper-warm)',
                  opacity: has ? 1 : 0.62,
                  color: has ? '#102931' : 'var(--ink)',
                }}
              >
                <TrophyMedalSvg tier={t.tier} icon={t.icon} unlocked={has} />
                <div>
                  <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: has ? pal.rim : 'var(--ink-muted)' }}>
                    {pal.label} {has ? '• KAZANILDI ✓' : '• KİLİTLİ'}
                  </span>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>{t.title}</div>
                  <div style={{ fontSize: '0.75rem' }}>{t.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 17/17 Secret Easter Egg Gallery */}
      <section className="comic-panel warm">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>
          🥚 17 Gizli Branş Easter Egg Koleksiyonu ({save.unlockedEasterEggs.length}/{SUBJECT_WORLDS.length})
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))', gap: '0.5rem' }}>
          {SUBJECT_WORLDS.map((w) => {
            const found = save.unlockedEasterEggs.includes(w.easterEggId);
            return (
              <div
                key={w.easterEggId}
                style={{
                  padding: '0.55rem 0.7rem',
                  borderRadius: 10,
                  border: '2px solid var(--ink)',
                  background: found ? 'var(--emerald-pale)' : 'var(--paper-card)',
                  color: found ? '#102931' : 'var(--ink)',
                  opacity: found ? 1 : 0.68,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.86rem' }}>
                  {found ? '🥚' : '❓'} {found ? w.easterEggTitle : 'Gizli Şaka Kilitli'}
                </div>
                <div style={{ fontSize: '0.74rem', marginTop: 2 }}>
                  {w.emoji} {w.name} {found ? '— Keşfedildi!' : 'sahnesindeki parlak nesneyi tıkla!'}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
