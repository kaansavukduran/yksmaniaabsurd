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
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { CAST, getRankForXp, RANKS_AND_COSTUMES, SUBJECT_WORLDS, TROPHIES } from '../data/cast';
import { loadAllPlayableEpisodes } from '../data/episodeRegistry';
import { OSYM_TOPICS } from '../data/osymCatalog';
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
  OsymQuestion,
  ScreenRoute,
  SubjectId,
  TrapStatement,
} from '../types/game';
import { SpriteActor } from '../visuals/SpriteActor';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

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
              🎯 Hedef: <strong>{save.targetGoal}</strong> • Kalan Gün: <strong>{daysToExam} gün</strong>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate({ name: 'exam', mode: 'SMART' })}>
            <Sparkles size={16} /> Akıllı Oturum (15 dk)
          </button>
          <button type="button" className="btn btn-amber" onClick={() => onNavigate({ name: 'exam', mode: 'RESCUE' })}>
            🩹 5 dk Kurtarma
          </button>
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

          <div style={{ marginTop: '0.85rem', paddingTop: '0.7rem', borderTop: '2px dashed var(--ink-muted)' }}>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, display: 'block', marginBottom: 4 }}>
              HEDEF BÖLÜMÜN / SIRALAMAN:
            </label>
            <input
              type="text"
              className="comic-input"
              value={save.targetGoal}
              onChange={(e) => setTargetGoal(e.target.value)}
            />
          </div>
        </section>
      </div>
    </main>
  );
};

/* ==================== 2. EXAM ARENA SCREEN (OPTICAL SHEET + NET) ==================== */
export const ExamArenaScreen: React.FC<{
  initialMode?: ExamRecord['mode'];
  initialSubjectId?: SubjectId;
  onNavigate: (r: ScreenRoute) => void;
}> = ({ initialMode, initialSubjectId }) => {
  const { save, recordExamResult, recordWeakTopic, masterWeakTopic } = useGame();
  const [episodes, setEpisodes] = useState<EpisodeData[]>([]);
  const [activeMode, setActiveMode] = useState<ExamRecord['mode'] | null>(initialMode ?? null);
  const [activeSubject, setActiveSubject] = useState<SubjectId | undefined>(initialSubjectId);
  const [questions, setQuestions] = useState<OsymQuestion[]>([]);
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

  const startExam = (mode: ExamRecord['mode'], subj?: SubjectId) => {
    let pool = allQuestions;
    if (mode === 'BRANCH' && subj) {
      pool = allQuestions.filter((q) => q.subjectId === subj);
    } else if (mode === 'WEAK') {
      const tags = new Set(getPendingWeakTopics(save.weakTopics).map((w) => w.tag));
      const matched = allQuestions.filter((q) => tags.has(q.conceptTag));
      pool = matched.length > 0 ? matched : allQuestions;
    } else if (mode === 'TYT_FULL') {
      const tyt = allQuestions.filter((q) => q.subjectId.startsWith('tyt-'));
      pool = tyt.length > 0 ? tyt : allQuestions;
    } else if (mode === 'AYT_SAY_FULL') {
      const ayt = allQuestions.filter((q) => q.subjectId.startsWith('ayt-'));
      pool = ayt.length > 0 ? ayt : allQuestions;
    }

    const limit =
      mode === 'RESCUE' ? 5 : mode === 'SMART' ? 10 : mode === 'TYT_FULL' ? 120 : mode === 'AYT_SAY_FULL' ? 80 : 15;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(limit, pool.length));
    setActiveMode(mode);
    setActiveSubject(subj);
    setQuestions(shuffled);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setElapsedSec(0);
    setSubmitted(false);
    AudioManager.playMusic('exam_zen');
    AudioManager.playSfx('gong');
  };

  useEffect(() => {
    if (!activeMode || submitted || questions.length === 0) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [activeMode, submitted, questions.length]);

  useEffect(() => {
    if (initialMode && episodes.length > 0 && questions.length === 0) {
      startExam(initialMode, initialSubjectId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, episodes.length]);

  const finishExam = () => {
    let correct = 0;
    let wrong = 0;
    let empty = 0;
    questions.forEach((q, i) => {
      const ans = answers[i];
      if (ans === undefined) empty += 1;
      else if (ans === q.correctIndex) {
        correct += 1;
        masterWeakTopic(q.conceptTag);
      } else {
        wrong += 1;
        recordWeakTopic(q.conceptTag, q.topicLabel, q.subjectId, episodes.find((e) => e.osymQuestions.some((x) => x.id === q.id))?.id ?? 'fnd-01');
      }
    });
    const net = calculateNet(correct, wrong);
    recordExamResult({
      mode: activeMode ?? 'SMART',
      subjectId: activeSubject,
      correct,
      wrong,
      empty,
      net,
      durationSec: elapsedSec,
      totalQuestions: questions.length,
    });
    setSubmitted(true);
    AudioManager.playSfx('victory');
  };

  if (!activeMode || questions.length === 0) {
    return (
      <main className="main-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <section className="comic-panel">
          <span className="ep-code"><Target size={13} /> GERÇEK ÖSYM DENEME ARENASI • NET = D − Y/4</span>
          <h1 style={{ fontSize: '1.6rem', marginTop: '0.35rem' }}>📝 Optik Formlu YKS Deneme Simülatörü</h1>
          <p style={{ color: 'var(--ink-soft)', marginTop: '0.35rem' }}>
            Şu an havuzda <strong>{allQuestions.length} özgün 5 şıklı ÖSYM sorusu</strong> hazır (sürüm yükseldikçe 181 epizodun tüm soruları otomatik eklenir!).
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.7rem', marginTop: '1rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => startExam('TYT_FULL')}>
              🏝️ TYT Karma Deneme
            </button>
            <button type="button" className="btn btn-amber" onClick={() => startExam('AYT_SAY_FULL')}>
              🗼 AYT Sayısal Deneme
            </button>
            <button type="button" className="btn btn-aqua" onClick={() => startExam('SMART')}>
              ⚡ Akıllı Karma (10 Soru)
            </button>
            <button type="button" className="btn btn-crimson" onClick={() => startExam('WEAK')}>
              🧹 Zayıf Konu Temizliği
            </button>
            <button type="button" className="btn btn-paper" onClick={() => startExam('RESCUE')}>
              🩹 5 dk Kurtarma (5 Soru)
            </button>
          </div>
        </section>

        {save.examHistory.length > 0 && (
          <section className="comic-panel warm">
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>📊 Son Deneme Karnelerin</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {save.examHistory.slice(0, 6).map((h) => (
                <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 700, padding: '0.4rem 0.65rem', background: 'var(--paper-card)', borderRadius: 8, border: '2px solid var(--ink)' }}>
                  <span>{h.date} • {h.mode}</span>
                  <span>✅ {h.correct} • ❌ {h.wrong} • ⬜ {h.empty}</span>
                  <span style={{ color: 'var(--emerald)' }}>NET: {h.net}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  if (submitted) {
    const correct = questions.filter((q, i) => answers[i] === q.correctIndex).length;
    const wrong = questions.filter((q, i) => answers[i] !== undefined && answers[i] !== q.correctIndex).length;
    const empty = questions.length - correct - wrong;
    const net = calculateNet(correct, wrong);
    return (
      <main className="main-container">
        <section className="comic-panel">
          <h1 style={{ fontSize: '1.65rem' }}>🏁 Deneme Sonuç Karnesi</h1>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', margin: '0.85rem 0', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>
            <span className="ep-code">✅ Doğru: {correct}</span>
            <span className="ep-code">❌ Yanlış: {wrong}</span>
            <span className="ep-code">⬜ Boş: {empty}</span>
            <span className="ep-code" style={{ background: 'var(--emerald-pale)' }}>🏆 NET: {net}</span>
            <span className="ep-code">⏱️ {Math.floor(elapsedSec / 60)} dk {elapsedSec % 60} sn</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '1rem' }}>
            {questions.map((q, i) => {
              const userAns = answers[i];
              const ok = userAns === q.correctIndex;
              return (
                <div key={q.id} style={{ padding: '0.75rem', borderRadius: 12, border: '2px solid var(--ink)', background: ok ? 'var(--emerald-pale)' : 'var(--paper-warm)' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                    Soru {i + 1} ({q.topicLabel}) — {userAns === undefined ? '⬜ Boş' : ok ? '✅ Doğru' : `❌ Senin: ${LETTERS[userAns]} | Doğru: ${LETTERS[q.correctIndex]}`}
                  </div>
                  <p style={{ fontSize: '0.84rem', marginTop: 4 }}>{q.solutionSteps.join(' → ')}</p>
                </div>
              );
            })}
          </div>

          <button type="button" className="btn btn-amber" style={{ marginTop: '1rem' }} onClick={() => setActiveMode(null)}>
            Yeni Deneme Seç
          </button>
        </section>
      </main>
    );
  }

  const q = questions[currentIdx];

  return (
    <main className="main-container">
      <div className="dojo-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <section className="comic-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
            <span className="ep-code">
              SORU {currentIdx + 1}/{questions.length} • ⏱️ {Math.floor(elapsedSec / 60)}:{String(elapsedSec % 60).padStart(2, '0')}
            </span>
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
            <button type="button" className="btn btn-amber btn-sm" disabled={currentIdx + 1 >= questions.length} onClick={() => setCurrentIdx((i) => i + 1)}>
              Sonraki →
            </button>
          </div>
        </section>

        {/* Optical Form Sidebar */}
        <aside className="comic-panel warm">
          <h3 style={{ fontSize: '1rem', marginBottom: '0.55rem' }}>📋 Optik Form Paneli</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem', marginBottom: '0.9rem' }}>
            {questions.map((_, i) => {
              const ans = answers[i];
              const isFl = flagged[i];
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentIdx(i)}
                  style={{
                    padding: '0.35rem 0',
                    borderRadius: 8,
                    border: i === currentIdx ? '3px solid var(--crimson)' : '2px solid var(--ink)',
                    background: ans !== undefined ? 'var(--emerald-pale)' : isFl ? 'var(--amber-pale)' : 'var(--paper-card)',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    color: 'var(--ink)',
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

export const TrapHunterScreen: React.FC = () => {
  const { save, recordTrapHunterScore } = useGame();
  const [pool, setPool] = useState<TrapStatement[]>(BUILTIN_TRAPS);
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [idx, setIdx] = useState(0);
  const [lastMsg, setLastMsg] = useState<string | null>(null);

  useEffect(() => {
    loadAllPlayableEpisodes().then((eps) => {
      const fromEps = eps.flatMap((e) => e.traps ?? []);
      if (fromEps.length > 0) setPool([...BUILTIN_TRAPS, ...fromEps]);
    });
  }, []);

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

  const cur = pool[idx % pool.length];

  const stamp = (guessIsTrap: boolean) => {
    const ok = guessIsTrap === cur.isTrap;
    AudioManager.playSfx(ok ? 'stamp' : 'wrong');
    if (ok) setScore((s) => s + 1);
    setLastMsg((ok ? '✅ DOĞRU DAMGA! ' : '❌ YANLIŞ! ') + cur.explanation);
    setIdx((i) => i + 1);
  };

  return (
    <main className="main-container">
      <section className="comic-panel" style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <span className="ep-code"><ShieldAlert size={13} /> 60 SANİYE ÖSYM TUZAK AVCISI • REKOR: {save.trapHunterBestScore}</span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.45rem' }}>🚨 Doğru mu, ÖSYM Tuzağı mı?!</h1>

        {!playing ? (
          <div style={{ marginTop: '1rem' }}>
            <p style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>
              60 saniyede karşına çıkan klasik YKS tuzaklarını koklayıp <strong>✅ DOĞRU</strong> veya{' '}
              <strong>🚨 TUZAK!</strong> damgasını bas!
            </p>
            {timeLeft === 0 && (
              <div className="ep-code" style={{ marginTop: '0.8rem', fontSize: '1rem' }}>
                🏆 Son Skorun: {score} Puan!
              </div>
            )}
            <div style={{ marginTop: '1rem' }}>
              <button
                type="button"
                className="btn btn-crimson btn-lg"
                onClick={() => {
                  setScore(0);
                  setTimeLeft(60);
                  setIdx(Math.floor(Math.random() * pool.length));
                  setLastMsg(null);
                  setPlaying(true);
                  AudioManager.playSfx('gong');
                }}
              >
                <Play size={18} /> 60 sn Avı Başlat!
              </button>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontWeight: 800, marginBottom: '0.8rem' }}>
              <span>⏱️ {timeLeft} sn</span>
              <span>🔥 Skor: {score}</span>
            </div>
            <div style={{ background: '#0E2A33', color: '#FDF8EC', border: '3px solid var(--ink)', borderRadius: 14, padding: '1.35rem', fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>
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
  const [tab, setTab] = useState<'rules' | 'traps' | 'catalog'>('rules');

  useEffect(() => {
    loadAllPlayableEpisodes().then(setEpisodes).catch(() => {});
  }, []);

  const qLower = query.trim().toLowerCase();
  const filteredEps = episodes.filter(
    (e) =>
      !qLower ||
      e.curriculumTitle.toLowerCase().includes(qLower) ||
      e.absurdTitle.toLowerCase().includes(qLower) ||
      e.codex.goldenRules.some((r) => r.toLowerCase().includes(qLower)),
  );

  const filteredCatalog = OSYM_TOPICS.filter(
    (t) =>
      !qLower ||
      t.title.toLowerCase().includes(qLower) ||
      t.subjectLabel.toLowerCase().includes(qLower),
  );

  return (
    <main className="main-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section className="comic-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div>
            <span className="ep-code"><BookOpen size={13} /> BÜYÜK KODEKS &amp; KOPYA KAĞIDI</span>
            <h1 style={{ fontSize: '1.55rem', marginTop: '0.35rem' }}>📓 Altın Kurallar, ÖSYM Tuzakları &amp; 510 Konu Kataloğu</h1>
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button type="button" className={`btn btn-sm ${tab === 'rules' ? 'btn-amber' : 'btn-paper'}`} onClick={() => setTab('rules')}>
              🔑 Altın Kurallar ({episodes.length})
            </button>
            <button type="button" className={`btn btn-sm ${tab === 'traps' ? 'btn-crimson' : 'btn-paper'}`} onClick={() => setTab('traps')}>
              ⚠️ ÖSYM Tuzakları
            </button>
            <button type="button" className={`btn btn-sm ${tab === 'catalog' ? 'btn-aqua' : 'btn-paper'}`} onClick={() => setTab('catalog')}>
              📚 510 ÖSYM Konusu
            </button>
          </div>
        </div>
        <input
          type="search"
          className="comic-input"
          style={{ marginTop: '0.8rem' }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Konu, formül veya tuzak ara (ör. kesir, SI, türev, enzim, paragraf)..."
        />
      </section>

      {tab === 'catalog' ? (
        <section className="comic-panel">
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginBottom: '0.7rem' }}>
            Toplam <strong>{filteredCatalog.length} / {OSYM_TOPICS.length}</strong> kanonik TYT &amp; AYT Sayısal alt konusu listeleniyor (`yksmania` ile %100 uyumlu).
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.45rem', maxHeight: 520, overflowY: 'auto' }}>
            {filteredCatalog.slice(0, 150).map((t) => (
              <div key={t.id} style={{ padding: '0.45rem 0.65rem', border: '1.5px solid var(--ink)', borderRadius: 8, background: 'var(--paper-warm)', fontSize: '0.82rem' }}>
                <strong style={{ color: 'var(--aqua)' }}>{t.subjectLabel}:</strong> {t.title}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="episodes-grid">
          {filteredEps.map((ep) => (
            <article key={ep.id} className="comic-panel" style={{ padding: '0.9rem' }}>
              <span className="ep-code">{ep.code}</span>
              <h3 style={{ fontSize: '1.05rem', marginTop: '0.35rem' }}>{ep.curriculumTitle}</h3>
              {tab === 'rules' ? (
                <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem', fontSize: '0.84rem', fontWeight: 600 }}>
                  {ep.codex.goldenRules.map((r) => <li key={r} style={{ marginBottom: 3 }}>{r}</li>)}
                </ul>
              ) : (
                <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem', fontSize: '0.84rem', fontWeight: 700, color: 'var(--crimson)' }}>
                  {ep.codex.osymTraps.map((t) => <li key={t} style={{ marginBottom: 3 }}>⚠️ {t}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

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

      {/* Costumes & Allies */}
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

        <h3 style={{ fontSize: '1.1rem', marginTop: '1rem', marginBottom: '0.5rem' }}>
          🤝 Yol Arkadaşların ({save.unlockedAllies.length}/12)
        </h3>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {save.unlockedAllies.map((aid) => {
            const m = CAST[aid];
            return (
              <span key={aid} className="ep-code">
                {m.emoji} {m.name}
              </span>
            );
          })}
        </div>
      </section>

      {/* 36 Trophies & 17 Easter Eggs */}
      <section className="comic-panel">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>
          <Award size={18} style={{ verticalAlign: 'middle' }} /> Kupalar ({save.unlockedTrophies.length}/{TROPHIES.length}) &amp; 🥚 Gizli Easter Egg’ler ({save.unlockedEasterEggs.length}/{SUBJECT_WORLDS.length})
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.55rem' }}>
          {TROPHIES.map((t) => {
            const has = save.unlockedTrophies.includes(t.id);
            return (
              <div
                key={t.id}
                style={{
                  padding: '0.6rem',
                  borderRadius: 12,
                  border: '2px solid var(--ink)',
                  background: has ? 'var(--amber-pale)' : 'var(--paper-warm)',
                  opacity: has ? 1 : 0.55,
                  color: has ? '#102931' : 'var(--ink)',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>
                  {t.icon} {t.title}
                </div>
                <div style={{ fontSize: '0.76rem' }}>{t.desc}</div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
