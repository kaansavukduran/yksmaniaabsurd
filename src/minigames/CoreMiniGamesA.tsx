import React, { useEffect, useState } from 'react';
import { CheckCircle2, Flame, RotateCcw, Sparkles } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type {
  BalanceMixerConfig,
  ChronoTimelineConfig,
  DetectiveScannerConfig,
  LaneSorterConfig,
  RecipeBuilderConfig,
  RhythmPulseConfig,
} from '../types/game';

interface CommonMiniProps {
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

/* 1. DETECTIVE SCANNER */
export const DetectiveScannerGame: React.FC<{ config: DetectiveScannerConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [scanned, setScanned] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const cur = config.cases[idx];

  const handlePick = (oIdx: number) => {
    if (picked !== null) return;
    setPicked(oIdx);
    if (oIdx === cur.correctIndex) AudioManager.playSfx('correct');
    else {
      AudioManager.playSfx('wrong');
      onMiss(cur.conceptTag, cur.subjectName);
    }
  };

  return (
    <section className="comic-panel">
      <span className="ep-code">🔍 DEDEKTİF TARAYICI • VAKA {idx + 1}/{config.cases.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginBottom: '0.9rem' }}>{config.instruction}</p>

      <div style={{ background: '#0E2A33', color: '#FDF8EC', border: '3px solid var(--ink)', borderRadius: 14, padding: '1rem', marginBottom: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '3rem', background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: '0.4rem 0.75rem' }}>
            {cur.visualEmoji}
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ color: '#FBBF24', fontSize: '1.2rem' }}>{cur.subjectName}</h3>
            <p style={{ fontSize: '0.9rem', marginTop: 3 }}>{cur.clueText}</p>
          </div>
          <button
            type="button"
            className="btn btn-aqua btn-sm"
            onClick={() => {
              AudioManager.playSfx('laser');
              setScanned(true);
            }}
          >
            {scanned ? '✅ X-Ray Tamam' : '🔬 X-Ray Tara!'}
          </button>
        </div>

        {scanned && (
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
            {cur.clues.map((c) => (
              <span key={c} style={{ background: '#1E5261', border: '1.5px solid #38BDF8', borderRadius: 8, padding: '0.22rem 0.6rem', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                ⚡ {c}
              </span>
            ))}
          </div>
        )}
      </div>

      <p style={{ fontWeight: 800, marginBottom: '0.55rem' }}>{cur.question}</p>
      <div className="options-grid">
        {cur.options.map((opt, i) => {
          let cls = 'option-btn';
          if (picked !== null) {
            if (i === cur.correctIndex) cls += ' correct';
            else if (i === picked) cls += ' wrong';
          }
          return (
            <button key={opt} type="button" className={cls} disabled={picked !== null} onClick={() => handlePick(i)}>
              <span className="option-letter">{LETTERS[i]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div style={{ marginTop: '0.85rem', padding: '0.75rem 0.95rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: picked === cur.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <strong style={{ flex: 1, fontSize: '0.9rem' }}>
            {picked === cur.correctIndex ? cur.feedbackCorrect : cur.feedbackWrong}
          </strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              AudioManager.playSfx('click');
              if (idx + 1 < config.cases.length) {
                setIdx((n) => n + 1);
                setScanned(false);
                setPicked(null);
              } else {
                onComplete();
              }
            }}
          >
            {idx + 1 < config.cases.length ? 'Sonraki Vaka →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};

/* 2. RECIPE BUILDER */
export const RecipeBuilderGame: React.FC<{ config: RecipeBuilderConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [pot, setPot] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'ok' | 'bad'>('idle');
  const order = config.orders[idx];

  const checkPot = () => {
    const reqSorted = [...order.requiredIds].sort().join('|');
    const potSorted = [...pot].sort().join('|');
    if (reqSorted === potSorted) {
      setStatus('ok');
      AudioManager.playSfx('victory');
    } else {
      setStatus('bad');
      AudioManager.playSfx('wrong');
      onMiss(order.conceptTag, order.targetName);
    }
  };

  return (
    <section className="comic-panel">
      <span className="ep-code">🧪 MOLEKÜL &amp; FORMÜL ŞEFİ • SİPARİŞ {idx + 1}/{config.orders.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginBottom: '0.8rem' }}>{config.instruction}</p>

      <div style={{ background: 'var(--amber-pale)', color: '#102931', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '0.8rem', marginBottom: '0.85rem' }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 800 }}>📣 SİPARİŞ: {order.targetName}</div>
        <p style={{ fontWeight: 700, marginTop: 2 }}>“{order.customerLine}”</p>
      </div>

      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        {config.pantry.map((item) => (
          <button
            key={item.id}
            type="button"
            className="btn btn-sm btn-paper"
            disabled={status === 'ok'}
            onClick={() => {
              AudioManager.playSfx('click');
              setStatus('idle');
              setPot((p) => (p.length < 4 ? [...p, item.id] : p));
            }}
          >
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: item.color, display: 'inline-block' }} />
            {item.label} <small style={{ opacity: 0.7 }}>({item.tag})</small>
          </button>
        ))}
      </div>

      <div style={{ background: '#0E2A33', color: '#FDF8EC', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '0.85rem', marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <strong style={{ color: '#FBBF24' }}>🫕 Kazandaki Bileşenler ({pot.length}/{order.requiredIds.length})</strong>
          <button type="button" className="btn btn-sm btn-dark" onClick={() => { setPot([]); setStatus('idle'); }}>
            <RotateCcw size={13} /> Boşalt
          </button>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', minHeight: 34 }}>
          {pot.length === 0 ? (
            <span style={{ opacity: 0.65, fontSize: '0.85rem' }}>Yukarıdan malzeme seçip kazana ekle...</span>
          ) : (
            pot.map((pid, i) => {
              const found = config.pantry.find((x) => x.id === pid);
              return (
                <span key={`${pid}-${i}`} style={{ background: found?.color ?? '#38BDF8', color: '#102931', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: 8 }}>
                  {found?.label ?? pid}
                </span>
              );
            })
          )}
        </div>
      </div>

      {status === 'bad' && (
        <div style={{ background: 'var(--crimson-pale)', border: '2px solid var(--crimson)', borderRadius: 10, padding: '0.6rem 0.8rem', marginBottom: '0.7rem', fontWeight: 700, fontSize: '0.86rem' }}>
          💥 Karışım patladı! İpucu: {order.explanation}
        </div>
      )}

      {status === 'ok' ? (
        <div style={{ background: 'var(--emerald-pale)', border: '2.5px solid var(--emerald)', borderRadius: 12, padding: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <div>
            <strong>✨ Kusursuz Sentez! {order.byproductText}</strong>
            <p style={{ fontSize: '0.85rem', marginTop: 2 }}>{order.explanation}</p>
          </div>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              AudioManager.playSfx('click');
              if (idx + 1 < config.orders.length) {
                setIdx((n) => n + 1);
                setPot([]);
                setStatus('idle');
              } else onComplete();
            }}
          >
            {idx + 1 < config.orders.length ? 'Sonraki Sipariş →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary" disabled={pot.length === 0} onClick={checkPot}>
          <Sparkles size={16} /> Sentezi Başlat!
        </button>
      )}
    </section>
  );
};

/* 3. BALANCE MIXER */
export const BalanceMixerGame: React.FC<{ config: BalanceMixerConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const stage = config.stages[idx];
  const [vals, setVals] = useState<Record<string, number>>(() =>
    Object.fromEntries(stage.sliders.map((s) => [s.id, s.initial])),
  );
  const [solved, setSolved] = useState(false);
  const [triedWrong, setTriedWrong] = useState(false);

  const resetFor = (nextIdx: number) => {
    const st = config.stages[nextIdx];
    setIdx(nextIdx);
    setVals(Object.fromEntries(st.sliders.map((s) => [s.id, s.initial])));
    setSolved(false);
    setTriedWrong(false);
  };

  const inTarget = stage.sliders.every((s) => {
    const v = vals[s.id] ?? s.initial;
    return v >= s.targetMin && v <= s.targetMax;
  });

  const handleLock = () => {
    if (inTarget) {
      setSolved(true);
      setTriedWrong(false);
      AudioManager.playSfx('victory');
    } else {
      setTriedWrong(true);
      AudioManager.playSfx('wrong');
      onMiss(stage.conceptTag, stage.title);
    }
  };

  const firstS = stage.sliders[0];
  const pct = ((vals[firstS.id] ?? firstS.initial) - firstS.min) / Math.max(0.01, firstS.max - firstS.min);

  return (
    <section className="comic-panel">
      <span className="ep-code">🎛️ DENGE &amp; GRAFİK MİKSERİ • DENEY {idx + 1}/{config.stages.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{stage.title}</h2>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginBottom: '0.85rem' }}>{stage.scenario}</p>

      <svg viewBox="0 0 420 135" width="100%" style={{ background: '#0E2A33', border: '2.5px solid var(--ink)', borderRadius: 12, marginBottom: '0.85rem' }}>
        <line x1="30" y1="115" x2="395" y2="115" stroke="#64748B" strokeWidth="2" />
        <line x1="30" y1="18" x2="30" y2="115" stroke="#64748B" strokeWidth="2" />
        <rect
          x={30 + ((firstS.targetMin - firstS.min) / Math.max(0.01, firstS.max - firstS.min)) * 355}
          y="20"
          width={Math.max(24, ((firstS.targetMax - firstS.targetMin) / Math.max(0.01, firstS.max - firstS.min)) * 355)}
          height="95"
          fill="rgba(34, 197, 94, 0.22)"
          stroke="#22C55E"
          strokeDasharray="4 4"
        />
        <path
          d={`M35 108 Q210 ${Math.max(16, 112 - Math.sin(pct * Math.PI) * 90)} 388 ${110 - pct * 82}`}
          fill="none"
          stroke={inTarget ? '#4ADE80' : '#FBBF24'}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx={35 + pct * 353} cy={110 - pct * 82} r="8" fill={inTarget ? '#22C55E' : '#F43F5E'} stroke="#FFF" strokeWidth="2" />
        <text x="210" y="24" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="800">
          {inTarget ? '✅ OPTİMUM DENGE BÖLGESİ!' : '🎯 Yeşil hedef aralığı yakala!'}
        </text>
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '0.85rem' }}>
        {stage.sliders.map((s) => (
          <label key={s.id} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 700, fontSize: '0.88rem' }}>
            <span>
              {s.label}: <strong style={{ fontFamily: 'var(--font-mono)' }}>{vals[s.id] ?? s.initial} {s.unit}</strong>
            </span>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              disabled={solved}
              value={vals[s.id] ?? s.initial}
              onChange={(e) => setVals((p) => ({ ...p, [s.id]: Number(e.target.value) }))}
              style={{ accentColor: 'var(--amber)' }}
            />
          </label>
        ))}
      </div>

      {triedWrong && !solved && (
        <div style={{ background: 'var(--crimson-pale)', border: '2px solid var(--crimson)', borderRadius: 10, padding: '0.6rem 0.8rem', marginBottom: '0.7rem', fontWeight: 700, fontSize: '0.86rem' }}>
          💡 İpucu: {stage.hintText}
        </div>
      )}

      {solved ? (
        <div style={{ background: 'var(--emerald-pale)', border: '2.5px solid var(--emerald)', borderRadius: 12, padding: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <strong><CheckCircle2 size={16} style={{ verticalAlign: 'middle' }} /> {stage.successText}</strong>
          <button type="button" className="btn btn-amber" onClick={() => (idx + 1 < config.stages.length ? resetFor(idx + 1) : onComplete())}>
            {idx + 1 < config.stages.length ? 'Sonraki Deney →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary" onClick={handleLock}>
          🔬 Dengeyi Kilitle!
        </button>
      )}
    </section>
  );
};

/* 4. LANE SORTER */
export const LaneSorterGame: React.FC<{ config: LaneSorterConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const item = config.items[idx];

  const pickLane = (laneId: string) => {
    if (feedback) return;
    const ok = laneId === item.correctLaneId;
    if (ok) AudioManager.playSfx('correct');
    else {
      AudioManager.playSfx('wrong');
      onMiss(item.conceptTag, item.label);
    }
    setFeedback({ ok, msg: item.explanation });
  };

  return (
    <section className="comic-panel">
      <span className="ep-code">⚡ HIZLI ŞERİT SINIFLANDIRICI • {idx + 1}/{config.items.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginBottom: '0.85rem' }}>{config.instruction}</p>

      <div style={{ textAlign: 'center', background: '#0E2A33', color: '#FDF8EC', border: '3px solid var(--ink)', borderRadius: 14, padding: '1.15rem', marginBottom: '0.9rem' }}>
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#7DD3FC' }}>{config.themeLabel}</div>
        <div style={{ fontSize: '1.35rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FBBF24', marginTop: 4 }}>
          {item.badge} {item.label}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(3, config.lanes.length)}, 1fr)`, gap: '0.65rem' }}>
        {config.lanes.map((lane) => (
          <button
            key={lane.id}
            type="button"
            className="btn btn-paper"
            disabled={feedback !== null}
            onClick={() => pickLane(lane.id)}
            style={{ flexDirection: 'column', padding: '0.85rem', borderColor: lane.color, borderWidth: 3 }}
          >
            <strong style={{ fontSize: '0.98rem' }}>{lane.label}</strong>
            <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{lane.sublabel}</span>
          </button>
        ))}
      </div>

      {feedback && (
        <div style={{ marginTop: '0.85rem', padding: '0.8rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: feedback.ok ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <strong style={{ flex: 1, fontSize: '0.88rem' }}>{feedback.ok ? '✅ Harika! ' : '⚠️ Dikkat! '}{feedback.msg}</strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              AudioManager.playSfx('click');
              setFeedback(null);
              if (idx + 1 < config.items.length) setIdx((n) => n + 1);
              else onComplete();
            }}
          >
            {idx + 1 < config.items.length ? 'Sıradaki Kart →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};

/* 5. CHRONO TIMELINE */
export const ChronoTimelineGame: React.FC<{ config: ChronoTimelineConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const round = config.rounds[roundIdx];
  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'ok' | 'bad'>('idle');

  // Deterministic reversed/shuffled display order
  const scrambled = [...round.steps].sort((a, b) => a.label.localeCompare(b.label, 'tr'));

  const handleStepPick = (id: string) => {
    if (chosenIds.includes(id) || status === 'ok') return;
    const next = [...chosenIds, id];
    setChosenIds(next);
    AudioManager.playSfx('click');
    if (next.length === round.steps.length) {
      const correct = next.every((val, i) => val === round.steps[i].id);
      if (correct) {
        setStatus('ok');
        AudioManager.playSfx('victory');
      } else {
        setStatus('bad');
        AudioManager.playSfx('wrong');
        onMiss(round.conceptTag, round.prompt);
      }
    }
  };

  return (
    <section className="comic-panel">
      <span className="ep-code">⏳ ZAMAN &amp; SÜREÇ ŞERİDİ • TUR {roundIdx + 1}/{config.rounds.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ fontWeight: 700, marginBottom: '0.8rem' }}>{round.prompt}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '0.85rem' }}>
        {scrambled.map((st) => {
          const orderNum = chosenIds.indexOf(st.id);
          return (
            <button
              key={st.id}
              type="button"
              className={`option-btn ${orderNum !== -1 ? 'selected' : ''}`}
              disabled={orderNum !== -1 || status === 'ok'}
              onClick={() => handleStepPick(st.id)}
            >
              <span className="option-letter">{orderNum !== -1 ? orderNum + 1 : st.badge}</span>
              <div>
                <div>{st.label}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{st.detail}</div>
              </div>
            </button>
          );
        })}
      </div>

      {status === 'bad' && (
        <div style={{ background: 'var(--crimson-pale)', border: '2px solid var(--crimson)', borderRadius: 10, padding: '0.7rem', marginBottom: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: '0.86rem' }}>⏳ Sıra karıştı! İpucu: {round.explanation}</strong>
          <button type="button" className="btn btn-sm btn-paper" onClick={() => { setChosenIds([]); setStatus('idle'); }}>
            <RotateCcw size={13} /> Tekrar Diz
          </button>
        </div>
      )}

      {status === 'ok' && (
        <div style={{ background: 'var(--emerald-pale)', border: '2.5px solid var(--emerald)', borderRadius: 12, padding: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <strong>✅ Doğru Sıra! {round.explanation}</strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              if (roundIdx + 1 < config.rounds.length) {
                setRoundIdx((n) => n + 1);
                setChosenIds([]);
                setStatus('idle');
              } else onComplete();
            }}
          >
            {roundIdx + 1 < config.rounds.length ? 'Sonraki Şerit →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};

/* 6. RHYTHM PULSE */
export const RhythmPulseGame: React.FC<{ config: RhythmPulseConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(10);
  const [caught, setCaught] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const round = config.rounds[idx];

  useEffect(() => {
    if (caught) return;
    let dir = 1;
    let x = 12;
    const id = window.setInterval(() => {
      x += dir * (round.speed || 2.8);
      if (x >= 92) dir = -1;
      if (x <= 8) dir = 1;
      setPos(x);
    }, 30);
    return () => window.clearInterval(id);
  }, [caught, round.speed]);

  const handleCatch = () => {
    if (pos >= 36 && pos <= 64) {
      setCaught(true);
      AudioManager.playSfx('overdrive');
    } else {
      AudioManager.playSfx('wrong');
    }
  };

  return (
    <section className="comic-panel">
      <span className="ep-code">⚡ RİTİM &amp; REFLEKS ARENASI • TUR {idx + 1}/{config.rounds.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginBottom: '0.85rem' }}>{round.prompt}</p>

      <div style={{ background: '#0E2A33', border: '3px solid var(--ink)', borderRadius: 14, padding: '1rem', marginBottom: '0.9rem' }}>
        <div style={{ position: 'relative', height: 42, background: '#1E293B', borderRadius: 999, border: '2px solid #475569', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: '36%', width: '28%', top: 0, bottom: 0, background: 'rgba(34, 197, 94, 0.35)', borderLeft: '2px solid #4ADE80', borderRight: '2px solid #4ADE80' }} />
          <div style={{ position: 'absolute', left: `${pos}%`, top: 5, width: 28, height: 28, marginLeft: -14, borderRadius: '50%', background: '#FBBF24', border: '3px solid #102931' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.65rem' }}>
          <span style={{ color: '#86EFAC', fontSize: '0.82rem', fontWeight: 700 }}>Hedef Bölge: {round.targetZoneLabel}</span>
          {!caught && (
            <button type="button" className="btn btn-amber btn-sm" onClick={handleCatch}>
              <Flame size={15} /> YEŞİL BÖLGEDE YAKALA!
            </button>
          )}
        </div>
      </div>

      {caught && (
        <div>
          <p style={{ fontWeight: 800, marginBottom: '0.5rem' }}>🎯 {round.questionOnHit}</p>
          <div className="options-grid">
            {round.options.map((opt, i) => {
              let cls = 'option-btn';
              if (picked !== null) {
                if (i === round.correctIndex) cls += ' correct';
                else if (i === picked) cls += ' wrong';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i);
                    if (i === round.correctIndex) AudioManager.playSfx('correct');
                    else {
                      AudioManager.playSfx('wrong');
                      onMiss(round.conceptTag, round.targetZoneLabel);
                    }
                  }}
                >
                  <span className="option-letter">{LETTERS[i]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', background: 'var(--paper-warm)', border: '2px solid var(--ink)', borderRadius: 10, padding: '0.7rem', flexWrap: 'wrap' }}>
              <strong style={{ flex: 1, fontSize: '0.88rem' }}>{round.explanation}</strong>
              <button
                type="button"
                className="btn btn-amber"
                onClick={() => {
                  if (idx + 1 < config.rounds.length) {
                    setIdx((n) => n + 1);
                    setCaught(false);
                    setPicked(null);
                  } else onComplete();
                }}
              >
                {idx + 1 < config.rounds.length ? 'Sonraki Ritim →' : '⚔️ Boss Savaşına Geç!'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
