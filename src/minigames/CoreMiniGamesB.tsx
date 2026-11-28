import React, { useState } from 'react';
import { Compass, Scissors, Sparkles } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type {
  AtlasCompassConfig,
  EquationScaleConfig,
  GeometryForgeConfig,
  NetworkArchitectConfig,
  ParagraphSurgeonConfig,
  SandboxSimulatorConfig,
} from '../types/game';

interface CommonMiniProps {
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

/* 7. NETWORK ARCHITECT */
export const NetworkArchitectGame: React.FC<{ config: NetworkArchitectConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const task = config.tasks[idx];

  return (
    <section className="comic-panel">
      <span className="ep-code">🕸️ AĞ &amp; SİSTEM MİMARI • DÜĞÜM {idx + 1}/{config.tasks.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginBottom: '0.85rem' }}>{config.instruction}</p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', background: '#0E2A33', border: '3px solid var(--ink)', borderRadius: 14, padding: '1rem', marginBottom: '0.9rem' }}>
        {config.tasks.map((t, i) => (
          <React.Fragment key={t.id}>
            <div
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: 10,
                border: '2.5px solid #FBBF24',
                background: i < idx ? '#16A34A' : i === idx ? '#F59E0B' : '#1E5261',
                color: i === idx ? '#102931' : '#FDF8EC',
                fontWeight: 800,
                fontSize: '0.82rem',
              }}
            >
              {i < idx ? '✅ ' : i === idx ? '📍 ' : '🔒 '}
              {t.slotLabel}
            </div>
            {i + 1 < config.tasks.length && <span style={{ color: '#38BDF8', fontWeight: 900 }}>→</span>}
          </React.Fragment>
        ))}
      </div>

      <p style={{ fontWeight: 800, marginBottom: '0.55rem' }}>📍 {task.slotLabel}: {task.clue}</p>
      <div className="options-grid">
        {task.options.map((opt, i) => {
          let cls = 'option-btn';
          if (picked !== null) {
            if (i === task.correctIndex) cls += ' correct';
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
                if (i === task.correctIndex) AudioManager.playSfx('correct');
                else {
                  AudioManager.playSfx('wrong');
                  onMiss(task.conceptTag, task.slotLabel);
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
        <div style={{ marginTop: '0.8rem', padding: '0.75rem', borderRadius: 12, border: '2px solid var(--ink)', background: picked === task.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <strong style={{ flex: 1, fontSize: '0.88rem' }}>{task.explanation}</strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              setPicked(null);
              if (idx + 1 < config.tasks.length) setIdx((n) => n + 1);
              else onComplete();
            }}
          >
            {idx + 1 < config.tasks.length ? 'Sonraki Düğüm →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};

/* 8. SANDBOX SIMULATOR */
export const SandboxSimulatorGame: React.FC<{ config: SandboxSimulatorConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [simulated, setSimulated] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const sc = config.scenarios[idx];

  return (
    <section className="comic-panel">
      <span className="ep-code">🔬 CANLI SİMÜLASYON LABI • DENEY {idx + 1}/{config.scenarios.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{sc.title}</h2>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginBottom: '0.8rem' }}>{sc.environmentDesc}</p>

      <div style={{ background: '#0E2A33', color: '#FDF8EC', border: '3px solid var(--ink)', borderRadius: 14, padding: '1rem', marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-end', height: 110 }}>
          {sc.initialBars.map((b) => {
            const val = simulated ? b.afterValue : b.value;
            return (
              <div key={b.label} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', marginBottom: 4 }}>{val}</div>
                <div
                  style={{
                    height: `${Math.max(12, Math.min(82, val * 0.85))}px`,
                    background: b.color,
                    borderRadius: '8px 8px 2px 2px',
                    border: '2px solid #091318',
                    transition: 'height 450ms ease',
                  }}
                />
                <div style={{ fontSize: '0.76rem', marginTop: 4, fontWeight: 700 }}>{b.label}</div>
              </div>
            );
          })}
        </div>
        {!simulated && (
          <button
            type="button"
            className="btn btn-amber btn-sm"
            style={{ marginTop: '0.8rem' }}
            onClick={() => {
              AudioManager.playSfx('whoosh');
              setSimulated(true);
            }}
          >
            <Sparkles size={14} /> {sc.actionPrompt}
          </button>
        )}
      </div>

      {simulated && (
        <div>
          <p style={{ fontWeight: 800, marginBottom: '0.5rem' }}>{sc.question}</p>
          <div className="options-grid">
            {sc.options.map((opt, i) => {
              let cls = 'option-btn';
              if (picked !== null) {
                if (i === sc.correctIndex) cls += ' correct';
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
                    if (i === sc.correctIndex) AudioManager.playSfx('correct');
                    else {
                      AudioManager.playSfx('wrong');
                      onMiss(sc.conceptTag, sc.title);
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
            <div style={{ marginTop: '0.75rem', padding: '0.75rem', borderRadius: 12, border: '2px solid var(--ink)', background: picked === sc.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <strong style={{ flex: 1, fontSize: '0.88rem' }}>{sc.explanation}</strong>
              <button
                type="button"
                className="btn btn-amber"
                onClick={() => {
                  setSimulated(false);
                  setPicked(null);
                  if (idx + 1 < config.scenarios.length) setIdx((n) => n + 1);
                  else onComplete();
                }}
              >
                {idx + 1 < config.scenarios.length ? 'Sonraki Simülasyon →' : '⚔️ Boss Savaşına Geç!'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

/* 9. GEOMETRY FORGE */
export const GeometryForgeGame: React.FC<{ config: GeometryForgeConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const ch = config.challenges[idx];
  const [val, setVal] = useState(ch.initial);
  const [solved, setSolved] = useState(false);
  const [err, setErr] = useState(false);

  const ratio = (val - ch.min) / Math.max(0.01, ch.max - ch.min);

  const check = () => {
    if (Math.abs(val - ch.targetValue) <= ch.tolerance) {
      setSolved(true);
      setErr(false);
      AudioManager.playSfx('victory');
    } else {
      setErr(true);
      AudioManager.playSfx('wrong');
      onMiss(ch.conceptTag, ch.prompt);
    }
  };

  return (
    <section className="comic-panel">
      <span className="ep-code">📐 GEOMETRİ ÇİZİM ATÖLYESİ • GÖREV {idx + 1}/{config.challenges.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ fontWeight: 700, marginBottom: '0.8rem' }}>{ch.prompt}</p>

      <svg viewBox="0 0 380 155" width="100%" style={{ background: '#0E2A33', border: '3px solid var(--ink)', borderRadius: 14, marginBottom: '0.8rem' }}>
        {ch.shape === 'circle' ? (
          <g>
            <circle cx="190" cy="80" r={30 + ratio * 38} fill="rgba(56, 189, 248, 0.2)" stroke="#38BDF8" strokeWidth="3.5" />
            <line x1="190" y1="80" x2={190 + 30 + ratio * 38} y2="80" stroke="#FBBF24" strokeWidth="3" />
          </g>
        ) : ch.shape === 'parallel' ? (
          <g>
            <line x1="40" y1="44" x2="340" y2="44" stroke="#38BDF8" strokeWidth="3.5" />
            <line x1="40" y1="116" x2="340" y2="116" stroke="#38BDF8" strokeWidth="3.5" />
            <line x1={120 + ratio * 90} y1="20" x2={250 - ratio * 90} y2="140" stroke="#FBBF24" strokeWidth="4" />
          </g>
        ) : (
          <g>
            <polygon
              points={`80,130 300,130 ${100 + ratio * 180},${32 + (1 - ratio) * 40}`}
              fill="rgba(251, 191, 36, 0.24)"
              stroke="#FBBF24"
              strokeWidth="4"
            />
            <circle cx={100 + ratio * 180} cy={32 + (1 - ratio) * 40} r="6" fill="#22D3EE" />
          </g>
        )}
        <text x="190" y="148" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="800">
          {ch.paramLabel} = {val} {ch.unit} • {ch.formulaHint}
        </text>
      </svg>

      <input
        type="range"
        min={ch.min}
        max={ch.max}
        step={ch.step}
        disabled={solved}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--amber)', marginBottom: '0.75rem' }}
      />

      {err && !solved && (
        <div style={{ background: 'var(--crimson-pale)', border: '2px solid var(--crimson)', borderRadius: 10, padding: '0.6rem', marginBottom: '0.7rem', fontWeight: 700, fontSize: '0.86rem' }}>
          📐 Yaklaştın! Formülü hatırla: {ch.formulaHint}
        </div>
      )}

      {solved ? (
        <div style={{ background: 'var(--emerald-pale)', border: '2.5px solid var(--emerald)', borderRadius: 12, padding: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <strong>✅ Kusursuz Çizim! {ch.explanation}</strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              if (idx + 1 < config.challenges.length) {
                const next = config.challenges[idx + 1];
                setIdx(idx + 1);
                setVal(next.initial);
                setSolved(false);
                setErr(false);
              } else onComplete();
            }}
          >
            {idx + 1 < config.challenges.length ? 'Sonraki Çizim →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary" onClick={check}>
          📐 Şekli Onayla!
        </button>
      )}
    </section>
  );
};

/* 10. EQUATION SCALE */
export const EquationScaleGame: React.FC<{ config: EquationScaleConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const rd = config.rounds[idx];
  const [xVal, setXVal] = useState(rd.initial);
  const [solved, setSolved] = useState(false);
  const [err, setErr] = useState(false);

  const tilt = Math.max(-18, Math.min(18, (xVal - rd.targetX) * 3.5));

  const check = () => {
    if (Math.abs(xVal - rd.targetX) < 0.001) {
      setSolved(true);
      setErr(false);
      AudioManager.playSfx('victory');
    } else {
      setErr(true);
      AudioManager.playSfx('wrong');
      onMiss(rd.conceptTag, rd.prompt);
    }
  };

  return (
    <section className="comic-panel">
      <span className="ep-code">⚖️ DENKLEM &amp; TERAZİ ATÖLYESİ • TUR {idx + 1}/{config.rounds.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ fontWeight: 700, marginBottom: '0.8rem' }}>{rd.prompt}</p>

      <svg viewBox="0 0 380 150" width="100%" style={{ background: '#0E2A33', border: '3px solid var(--ink)', borderRadius: 14, marginBottom: '0.8rem' }}>
        <polygon points="190,115 166,142 214,142" fill="#FBBF24" />
        <g transform={`rotate(${tilt}, 190, 112)`} style={{ transition: 'transform 180ms ease' }}>
          <line x1="65" y1="112" x2="315" y2="112" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
          <rect x="46" y="68" width="96" height="38" rx="8" fill="#22C55E" stroke="#102931" strokeWidth="2.5" />
          <rect x="238" y="68" width="96" height="38" rx="8" fill="#F59E0B" stroke="#102931" strokeWidth="2.5" />
          <text x="94" y="92" textAnchor="middle" fill="#102931" fontSize="13" fontWeight="900">{rd.leftExpr}</text>
          <text x="286" y="92" textAnchor="middle" fill="#102931" fontSize="13" fontWeight="900">{rd.rightExpr}</text>
        </g>
        <text x="190" y="28" textAnchor="middle" fill={tilt === 0 ? '#4ADE80' : '#FDE68A'} fontSize="14" fontWeight="800">
          {rd.variableLabel} = {xVal} {tilt === 0 ? '• ⚖️ TAM DENGE!' : '• Terazi eğik!'}
        </text>
      </svg>

      <input
        type="range"
        min={rd.min}
        max={rd.max}
        step={rd.step}
        disabled={solved}
        value={xVal}
        onChange={(e) => setXVal(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--amber)', marginBottom: '0.75rem' }}
      />

      {err && !solved && (
        <div style={{ background: 'var(--crimson-pale)', border: '2px solid var(--crimson)', borderRadius: 10, padding: '0.6rem', marginBottom: '0.7rem', fontWeight: 700, fontSize: '0.86rem' }}>
          ⚖️ Terazi hâlâ eğik! {rd.variableLabel} değerini değiştirip iki kefeyi düzle!
        </div>
      )}

      {solved ? (
        <div style={{ background: 'var(--emerald-pale)', border: '2.5px solid var(--emerald)', borderRadius: 12, padding: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <strong>✅ Eşitlik Sağlandı! {rd.explanation}</strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              if (idx + 1 < config.rounds.length) {
                const next = config.rounds[idx + 1];
                setIdx(idx + 1);
                setXVal(next.initial);
                setSolved(false);
                setErr(false);
              } else onComplete();
            }}
          >
            {idx + 1 < config.rounds.length ? 'Sonraki Denklem →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary" onClick={check}>
          ⚖️ Dengeyi Kilitle!
        </button>
      )}
    </section>
  );
};

/* 11. PARAGRAPH SURGEON */
export const ParagraphSurgeonGame: React.FC<{ config: ParagraphSurgeonConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const c = config.cases[idx];

  const pickedSeg = c.segments.find((s) => s.id === pickedId);

  return (
    <section className="comic-panel">
      <span className="ep-code">✂️ PARAGRAF &amp; METİN CERRAHI • VAKA {idx + 1}/{config.cases.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ fontWeight: 700, marginBottom: '0.8rem' }}>{c.prompt}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.85rem' }}>
        {c.segments.map((seg, i) => {
          let cls = 'option-btn';
          if (pickedId) {
            if (seg.isTarget) cls += ' correct';
            else if (seg.id === pickedId) cls += ' wrong';
          }
          return (
            <button
              key={seg.id}
              type="button"
              className={cls}
              disabled={pickedId !== null}
              onClick={() => {
                setPickedId(seg.id);
                if (seg.isTarget) AudioManager.playSfx('laser');
                else {
                  AudioManager.playSfx('wrong');
                  onMiss(c.conceptTag, c.prompt);
                }
              }}
            >
              <span className="option-letter"><Scissors size={14} /></span>
              <span><strong>({i + 1})</strong> {seg.text}</span>
            </button>
          );
        })}
      </div>

      {pickedSeg && (
        <div style={{ padding: '0.8rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: pickedSeg.isTarget ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <strong style={{ flex: 1, fontSize: '0.88rem' }}>
            {pickedSeg.isTarget ? '✂️ Kusursuz Cerrahi Kesim! ' : '⚠️ Hedefi kaçırdın! '}
            {c.explanation}
          </strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              setPickedId(null);
              if (idx + 1 < config.cases.length) setIdx((n) => n + 1);
              else onComplete();
            }}
          >
            {idx + 1 < config.cases.length ? 'Sonraki Metin →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};

/* 12. ATLAS COMPASS */
export const AtlasCompassGame: React.FC<{ config: AtlasCompassConfig } & CommonMiniProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [pickedPin, setPickedPin] = useState<string | null>(null);
  const q = config.quests[idx];

  const isRight = pickedPin === q.correctPinId;

  return (
    <section className="comic-panel">
      <span className="ep-code">🧭 ZAMAN &amp; HARİTA PUSULASI • ROTA {idx + 1}/{config.quests.length}</span>
      <h2 style={{ fontSize: '1.38rem', marginTop: '0.35rem' }}>{config.title}</h2>
      <p style={{ fontWeight: 700, marginBottom: '0.35rem' }}>{q.prompt}</p>
      <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginBottom: '0.8rem' }}>
        <Compass size={14} style={{ verticalAlign: 'middle' }} /> İpucu: {q.clue}
      </p>

      <div style={{ position: 'relative', background: '#0E2A33', border: '3px solid var(--ink)', borderRadius: 14, overflow: 'hidden', marginBottom: '0.85rem' }}>
        <svg viewBox="0 0 600 260" width="100%" style={{ display: 'block' }}>
          {/* Stylized map landmass */}
          <rect width="600" height="260" fill="#0C3547" />
          <path
            d="M40 120 Q140 50 280 78 T540 105 L560 190 Q420 220 260 205 T45 185 Z"
            fill="#15803D"
            stroke="#86EFAC"
            strokeWidth="3"
            opacity="0.72"
          />
          {/* Grid latitude/longitude lines */}
          {[65, 130, 195].map((y) => (
            <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.14)" strokeDasharray="5 5" />
          ))}
          {[150, 300, 450].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="260" stroke="rgba(255,255,255,0.14)" strokeDasharray="5 5" />
          ))}

          {config.pins.map((pin) => {
            const isCorrectPin = pickedPin !== null && pin.id === q.correctPinId;
            const isWrongPin = pickedPin === pin.id && pin.id !== q.correctPinId;
            const fill = isCorrectPin ? '#22C55E' : isWrongPin ? '#E11D48' : '#FBBF24';
            return (
              <g
                key={pin.id}
                onClick={() => {
                  if (pickedPin !== null) return;
                  setPickedPin(pin.id);
                  if (pin.id === q.correctPinId) AudioManager.playSfx('correct');
                  else {
                    AudioManager.playSfx('wrong');
                    onMiss(q.conceptTag, q.prompt);
                  }
                }}
                style={{ cursor: pickedPin ? 'default' : 'pointer' }}
              >
                <circle cx={pin.x * 6} cy={pin.y * 2.6} r="15" fill={fill} stroke="#102931" strokeWidth="3" />
                <text x={pin.x * 6} y={pin.y * 2.6 + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill="#102931">
                  📍
                </text>
                <rect x={pin.x * 6 - 58} y={pin.y * 2.6 + 18} width="116" height="20" rx="6" fill="rgba(16,41,49,0.88)" />
                <text x={pin.x * 6} y={pin.y * 2.6 + 32} textAnchor="middle" fontSize="11" fontWeight="800" fill="#FDF8EC">
                  {pin.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {pickedPin && (
        <div style={{ padding: '0.8rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: isRight ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <strong style={{ flex: 1, fontSize: '0.88rem' }}>
            {isRight ? '🧭 Tam Koordinat! ' : '🧭 Pusula saptı! '}
            {q.explanation}
          </strong>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              setPickedPin(null);
              if (idx + 1 < config.quests.length) setIdx((n) => n + 1);
              else onComplete();
            }}
          >
            {idx + 1 < config.quests.length ? 'Sonraki Koordinat →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};
