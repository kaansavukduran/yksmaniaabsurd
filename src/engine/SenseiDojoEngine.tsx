import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Lightbulb, Sparkles } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { CAST } from '../data/cast';
import type { DojoCard } from '../types/game';
import { DojoVisualLab } from '../visuals/DojoVisualLab';
import { SpriteActor } from '../visuals/SpriteActor';

interface SenseiDojoEngineProps {
  cards: DojoCard[];
  episodeTitle: string;
  reducedMotion?: boolean;
  onComplete: () => void;
}

export const SenseiDojoEngine: React.FC<SenseiDojoEngineProps> = ({
  cards,
  episodeTitle,
  reducedMotion = false,
  onComplete,
}) => {
  const [cardIdx, setCardIdx] = useState(0);
  const [interactedIds, setInteractedIds] = useState<Record<string, boolean>>({});
  const [microChoice, setMicroChoice] = useState<Record<string, number>>({});
  const [showWorked, setShowWorked] = useState<Record<string, boolean>>({});

  const card = cards[cardIdx];
  const sensei = CAST[card.senseiId];
  const chosen = microChoice[card.id];
  const isMicroRight = chosen === card.microCheck.correctIndex;

  return (
    <section className="comic-panel" aria-label="Branş Sensei Dojo">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '1rem',
        }}
      >
        <div>
          <span className="ep-code">
            🥋 SENSEİ DOJO • KART {cardIdx + 1}/{cards.length}
          </span>
          <h2 style={{ fontSize: '1.42rem', marginTop: '0.35rem' }}>{card.title}</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{episodeTitle}</p>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {cards.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`btn btn-sm ${
                i === cardIdx ? 'btn-amber' : microChoice[c.id] === c.microCheck.correctIndex ? 'btn-primary' : 'btn-paper'
              }`}
              onClick={() => {
                AudioManager.playSfx('click');
                setCardIdx(i);
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="dojo-grid">
        {/* Left: Live Interactive Visual + Worked Example */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.83rem', fontWeight: 800, color: 'var(--aqua)' }}>
            <Sparkles size={15} /> Etkileşimli Laboratuvar — Dokun &amp; Dene!
            {interactedIds[card.id] && (
              <span style={{ color: 'var(--emerald)', display: 'inline-flex', alignItems: 'center', gap: 3, marginLeft: 'auto' }}>
                <CheckCircle2 size={15} /> Denendi!
              </span>
            )}
          </div>

          <DojoVisualLab
            key={card.id}
            spec={card.visual}
            onInteract={() => setInteractedIds((p) => ({ ...p, [card.id]: true }))}
          />

          {/* Worked Example Card */}
          <div style={{ background: 'var(--paper-warm)', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '0.8rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <strong style={{ fontSize: '0.84rem', color: 'var(--aqua)' }}>📝 ÇÖZÜMLÜ ÖSYM ÖRNEĞİ</strong>
              <button
                type="button"
                className="btn btn-sm btn-paper"
                onClick={() => {
                  AudioManager.playSfx('click');
                  setShowWorked((p) => ({ ...p, [card.id]: !p[card.id] }));
                }}
              >
                {showWorked[card.id] ? 'Adımları Gizle' : 'Çözüm Adımlarını Aç'}
              </button>
            </div>
            <p style={{ marginTop: '0.45rem', fontWeight: 700, fontSize: '0.9rem' }}>
              {card.workedExample.question}
            </p>
            {showWorked[card.id] && (
              <div style={{ marginTop: '0.55rem', paddingTop: '0.5rem', borderTop: '2px dashed var(--ink-muted)' }}>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.86rem', fontWeight: 600 }}>
                  {card.workedExample.steps.map((st) => (
                    <li key={st} style={{ marginBottom: 3 }}>{st}</li>
                  ))}
                </ol>
                <div style={{ marginTop: '0.45rem', fontWeight: 800, color: 'var(--emerald)', fontSize: '0.88rem' }}>
                  ✅ Sonuç: {card.workedExample.answer}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Sensei Analogy + Golden Formula + ÖSYM Trap + 10s Micro-Check */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="sensei-quote-box">
            <SpriteActor
              character={card.senseiId}
              emotion={isMicroRight ? 'victory' : 'happy'}
              height={96}
              reducedMotion={reducedMotion}
            />
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 800, opacity: 0.85, marginBottom: 2 }}>
                {sensei?.name.toUpperCase()} DER Kİ:
              </div>
              <div>“{card.senseiQuote}”</div>
              <div style={{ fontSize: '0.82rem', marginTop: 4, fontWeight: 600 }}>
                <Lightbulb size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> <strong>Sezgi Analojisi:</strong>{' '}
                {card.analogyHook}
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--paper-warm)', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '0.85rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--ink-muted)', marginBottom: 4 }}>
              ALTIN MANTIK &amp; FORMÜL
            </div>
            <p style={{ fontSize: '0.92rem', fontWeight: 600 }}>{card.conceptSummary}</p>
            <div
              style={{
                marginTop: '0.55rem',
                padding: '0.45rem 0.7rem',
                background: 'var(--amber-pale)',
                color: '#102931',
                border: '2px solid var(--ink)',
                borderRadius: 9,
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                fontSize: '0.84rem',
              }}
            >
              🔑 {card.goldenFormula}
            </div>
          </div>

          <div className="osym-trap-box">
            <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div style={{ fontSize: '0.74rem', letterSpacing: '0.03em' }}>⚠️ ÖSYM TUZAĞI ALARMI!</div>
              <div>{card.osymTrap}</div>
            </div>
          </div>

          {/* 10-Second Active Recall Micro-Check */}
          <div style={{ background: 'var(--aqua-pale)', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '0.8rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 800, marginBottom: 4 }}>
              ⚡ SENSEİ’YE KANITLA! (10 sn Mikro-Kontrol)
            </div>
            <p style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              {card.microCheck.question}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {card.microCheck.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (chosen !== undefined) {
                  if (idx === card.microCheck.correctIndex) cls += ' correct';
                  else if (idx === chosen) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    style={{ padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
                    onClick={() => {
                      setMicroChoice((p) => ({ ...p, [card.id]: idx }));
                      AudioManager.playSfx(idx === card.microCheck.correctIndex ? 'correct' : 'wrong');
                    }}
                  >
                    <span className="option-letter">{['A', 'B', 'C', 'D'][idx]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            {chosen !== undefined && (
              <div style={{ marginTop: '0.45rem', fontSize: '0.83rem', fontWeight: 700 }}>
                {isMicroRight ? '🎉 Süper! Mantığı kaptın!' : `💡 İpucu: ${card.microCheck.hint}`}
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '1.15rem',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          className="btn btn-paper"
          disabled={cardIdx === 0}
          onClick={() => {
            AudioManager.playSfx('click');
            setCardIdx((i) => Math.max(0, i - 1));
          }}
        >
          <ChevronLeft size={18} /> Önceki Kart
        </button>

        {cardIdx + 1 < cards.length ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              AudioManager.playSfx('gong');
              setCardIdx((i) => i + 1);
            }}
          >
            Sonraki Dojo Kartı <ChevronRight size={18} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-amber btn-lg"
            onClick={() => {
              AudioManager.playSfx('unlock');
              onComplete();
            }}
          >
            🧪 Absürd Laboratuvar’a Geç! <ChevronRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
};
