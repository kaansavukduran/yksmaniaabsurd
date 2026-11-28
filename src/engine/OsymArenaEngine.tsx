import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, PenTool, Star } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { OsymQuestion } from '../types/game';
import { ScratchpadOverlay } from './ScratchpadOverlay';

interface OsymArenaEngineProps {
  episodeCode: string;
  questions: OsymQuestion[];
  onRecordMiss: (conceptTag: string, label: string) => void;
  onRecordMaster: (conceptTag: string) => void;
  onComplete: (stars: number, scorePct: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const OsymArenaEngine: React.FC<OsymArenaEngineProps> = ({
  episodeCode,
  questions,
  onRecordMiss,
  onRecordMaster,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [helpLevel, setHelpLevel] = useState(0); // 0..4 kademeli yardım
  const [scratchOpen, setScratchOpen] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isRight = optIdx === q.correctIndex;
    if (isRight) {
      setCorrectCount((c) => c + 1);
      AudioManager.playSfx('correct');
      onRecordMaster(q.conceptTag);
    } else {
      AudioManager.playSfx('wrong');
      onRecordMiss(q.conceptTag, q.topicLabel);
      setHelpLevel(3); // Yanlışta otomatik adım adım çözümü aç
    }
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelected(null);
      setHelpLevel(0);
    } else {
      setFinished(true);
      AudioManager.playSfx('victory');
    }
  };

  if (finished) {
    const pct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
    return (
      <section className="comic-panel" style={{ textAlign: 'center', padding: '1.8rem' }}>
        <Award size={44} color="#F59E0B" />
        <h2 style={{ fontSize: '1.7rem', marginTop: '0.5rem' }}>
          🎯 {episodeCode} ÖSYM Kapsül Arenası Tamamlandı!
        </h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.45rem', margin: '0.9rem 0' }}>
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              size={38}
              fill={s <= stars ? '#FBBF24' : 'transparent'}
              color={s <= stars ? '#D97706' : '#94A3B8'}
            />
          ))}
        </div>
        <p style={{ fontSize: '1.05rem', fontWeight: 700 }}>
          Gerçek Doğruluk: <strong>{correctCount} / {questions.length}</strong> (%{pct})
        </p>
        <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: '0.3rem' }}>
          Bu bölüm bilimsel <strong>1 / 3 / 7 / 21. gün</strong> tekrar takvimine işlendi!
        </p>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          style={{ marginTop: '1.1rem' }}
          onClick={() => onComplete(stars, pct)}
        >
          📰 ÖSYM Gazetesi &amp; Kapanışa Geç!
        </button>
      </section>
    );
  }

  return (
    <section className="comic-panel" aria-label="ÖSYM Kapsül Arenası">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.6rem',
          flexWrap: 'wrap',
          marginBottom: '0.9rem',
        }}
      >
        <div>
          <span className="ep-code">
            🎯 ÖSYM ARENASI • SORU {idx + 1}/{questions.length} • {q.difficulty.toUpperCase()}
          </span>
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink-muted)', marginTop: 4 }}>
            Konu: {q.topicLabel}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sm btn-paper"
            onClick={() => {
              AudioManager.playSfx('click');
              setScratchOpen(true);
            }}
          >
            <PenTool size={14} /> Karalama Kâğıdı
          </button>
          <button
            type="button"
            className="btn btn-sm btn-aqua"
            disabled={helpLevel >= 4}
            onClick={() => {
              AudioManager.playSfx('click');
              setHelpLevel((h) => Math.min(4, h + 1));
            }}
          >
            <HelpCircle size={14} /> Kademeli Yardım ({helpLevel}/4)
          </button>
        </div>
      </div>

      {/* Question Stem & I-II-III Statements */}
      <div style={{ background: 'var(--paper-warm)', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '1rem', marginBottom: '0.9rem' }}>
        <p style={{ fontWeight: 700, fontSize: '1rem' }}>{q.stem}</p>
        {q.statements && q.statements.length > 0 && (
          <div style={{ margin: '0.65rem 0', paddingLeft: '0.65rem', borderLeft: '4px solid var(--amber)' }}>
            {q.statements.map((st) => (
              <p key={st} style={{ fontWeight: 600, fontSize: '0.94rem', marginBottom: 4 }}>
                {st}
              </p>
            ))}
          </div>
        )}
        {q.questionEnd && <p style={{ fontWeight: 800, marginTop: '0.5rem' }}>{q.questionEnd}</p>}
      </div>

      {/* 5 Options (A-E) */}
      <div className="options-grid">
        {q.options.map((opt, oIdx) => {
          let cls = 'option-btn';
          if (selected !== null) {
            if (oIdx === q.correctIndex) cls += ' correct';
            else if (oIdx === selected) cls += ' wrong';
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={selected !== null}
              onClick={() => handleSelect(oIdx)}
            >
              <span className="option-letter">{LETTERS[oIdx]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {/* 4-Level Graduated Help Panel */}
      {helpLevel > 0 && (
        <div
          style={{
            marginTop: '0.95rem',
            background: 'var(--paper-warm)',
            border: '2.5px solid var(--aqua)',
            borderRadius: 12,
            padding: '0.85rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.55rem',
            fontSize: '0.88rem',
          }}
        >
          <div>
            <strong>1️⃣ Pisi-0 İpucu:</strong> {q.hint}
          </div>
          {helpLevel >= 2 && (
            <div>
              <strong>2️⃣ Yöntem Haritası:</strong> {q.methodMap}
            </div>
          )}
          {helpLevel >= 3 && (
            <div>
              <strong>3️⃣ Adım Adım Çözüm:</strong>
              <ol style={{ margin: '0.25rem 0 0', paddingLeft: '1.2rem' }}>
                {q.solutionSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          )}
          {helpLevel >= 4 && (
            <div>
              <strong>4️⃣ Çeldirici / Tuzak Analizi:</strong> {q.distractorAnalysis}
            </div>
          )}
        </div>
      )}

      {selected !== null && (
        <div
          style={{
            marginTop: '0.95rem',
            padding: '0.8rem 1rem',
            borderRadius: 12,
            border: '2.5px solid var(--ink)',
            background: selected === q.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <CheckCircle2 size={18} />
            {selected === q.correctIndex
              ? 'Tam isabet! ÖSYM mantığını çözdün!'
              : `Doğru cevap ${LETTERS[q.correctIndex]} şıkkı. Yukarıdaki adım adım çözümü inceleyip devam et!`}
          </div>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            {helpLevel < 4 && (
              <button type="button" className="btn btn-sm btn-paper" onClick={() => setHelpLevel(4)}>
                Tüm Çözümü Gör
              </button>
            )}
            <button type="button" className="btn btn-amber" onClick={handleNext}>
              {idx + 1 < questions.length ? 'Sonraki Soru →' : 'Sonucu Gör →'}
            </button>
          </div>
        </div>
      )}

      <ScratchpadOverlay
        open={scratchOpen}
        onClose={() => setScratchOpen(false)}
        title={`${episodeCode} — Soru ${idx + 1} Karalama Kâğıdı`}
      />
    </section>
  );
};
