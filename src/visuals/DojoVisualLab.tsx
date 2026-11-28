import React, { useState } from 'react';
import { AudioManager } from '../audio/AudioManager';
import type { DojoVisualSpec } from '../types/game';

interface DojoVisualLabProps {
  spec: DojoVisualSpec;
  onInteract: () => void;
}

export const DojoVisualLab: React.FC<DojoVisualLabProps> = ({ spec, onInteract }) => {
  const items = spec.items ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sliderVal, setSliderVal] = useState(spec.slider?.initial ?? 50);

  const touch = () => {
    AudioManager.playSfx('click');
    onInteract();
  };

  if (spec.slider) {
    const sl = spec.slider;
    const pct = Math.max(0, Math.min(100, ((sliderVal - sl.min) / Math.max(0.001, sl.max - sl.min)) * 100));
    const activeZone =
      sl.zones.find((z) => sliderVal <= z.max) ?? sl.zones[sl.zones.length - 1];

    // Live SVG reactive curve/gauge
    const angleDeg = -60 + (pct / 100) * 120;
    const peakY = 120 - Math.sin((pct / 100) * Math.PI) * 85;
    const linearY = 122 - (pct / 100) * 90;

    return (
      <div className="dojo-visual-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.98rem' }}>{spec.title}</strong>
          <span className="ep-code">
            {sliderVal} {sl.unit}
          </span>
        </div>

        <svg
          viewBox="0 0 360 155"
          width="100%"
          style={{
            background: '#0E2A33',
            borderRadius: 12,
            border: '2.5px solid var(--ink)',
            display: 'block',
          }}
        >
          {/* Grid lines */}
          <line x1="36" y1="22" x2="36" y2="132" stroke="#64748B" strokeWidth="2" />
          <line x1="36" y1="132" x2="338" y2="132" stroke="#64748B" strokeWidth="2" />

          {spec.kind === 'geometry_triangle' ? (
            <g>
              <polygon
                points={`80,126 280,126 ${120 + pct * 1.4},${28 + (100 - pct) * 0.45}`}
                fill="rgba(251, 191, 36, 0.28)"
                stroke="#FBBF24"
                strokeWidth="3.5"
              />
              <circle cx={120 + pct * 1.4} cy={28 + (100 - pct) * 0.45} r="6" fill="#22D3EE" />
              <text x="180" y="146" textAnchor="middle" fill="#FDF8EC" fontSize="12" fontWeight="800">
                {sl.formulaHint}
              </text>
            </g>
          ) : spec.kind === 'formula_balance' ? (
            <g>
              <polygon points="180,126 160,145 200,145" fill="#FBBF24" />
              <g transform={`rotate(${(pct - 50) * 0.35}, 180, 120)`}>
                <line x1="70" y1="120" x2="290" y2="120" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
                <rect x="64" y="84" width="52" height="32" rx="6" fill="#22C55E" stroke="#102931" strokeWidth="2" />
                <rect x="244" y="84" width="52" height="32" rx="6" fill="#F59E0B" stroke="#102931" strokeWidth="2" />
                <text x="90" y="105" textAnchor="middle" fill="#102931" fontSize="12" fontWeight="900">SOL</text>
                <text x="270" y="105" textAnchor="middle" fill="#102931" fontSize="12" fontWeight="900">SAĞ</text>
              </g>
              <text x="180" y="34" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="800">
                {sl.formulaHint}
              </text>
            </g>
          ) : spec.kind === 'coordinate_plot' ? (
            <g>
              <path d="M46 122 Q185 18 328 122" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
              <circle cx={46 + pct * 2.8} cy={peakY} r="7.5" fill={activeZone.color} stroke="#FFF" strokeWidth="2" />
              <line x1={46 + pct * 2.8} y1={peakY} x2={46 + pct * 2.8} y2="132" stroke="#FBBF24" strokeDasharray="4 4" strokeWidth="2" />
              <text x="188" y="24" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="800">
                {sl.formulaHint}
              </text>
            </g>
          ) : (
            <g>
              <path
                d={`M46 126 Q186 ${Math.max(20, 128 - pct * 1.1)} 326 ${linearY}`}
                fill="none"
                stroke={activeZone.color}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx={46 + pct * 2.8} cy={linearY} r="8" fill="#FBBF24" stroke="#102931" strokeWidth="2.5" />
              {/* Mini gauge dial */}
              <circle cx="305" cy="46" r="24" fill="rgba(255,255,255,0.08)" stroke="#94A3B8" strokeWidth="2" />
              <line
                x1="305"
                y1="46"
                x2={305 + Math.sin((angleDeg * Math.PI) / 180) * 18}
                y2={46 - Math.cos((angleDeg * Math.PI) / 180) * 18}
                stroke={activeZone.color}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x="52" y="26" fill="#E2E8F0" fontSize="12" fontWeight="800">
                {sl.formulaHint}
              </text>
            </g>
          )}
        </svg>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.84rem', fontWeight: 700 }}>
          <span>{sl.label}: <strong>{sliderVal} {sl.unit}</strong></span>
          <input
            type="range"
            min={sl.min}
            max={sl.max}
            step={sl.step}
            value={sliderVal}
            onChange={(e) => {
              setSliderVal(Number(e.target.value));
              touch();
            }}
            style={{ accentColor: 'var(--amber)', cursor: 'pointer' }}
          />
        </label>

        <div
          style={{
            background: 'var(--paper-card)',
            border: `2.5px solid ${activeZone.color}`,
            borderRadius: 10,
            padding: '0.55rem 0.75rem',
            fontWeight: 700,
            fontSize: '0.88rem',
          }}
        >
          🔬 Canlı Sonuç: {activeZone.verdict}
        </div>
      </div>
    );
  }

  // Interactive selectable explorer cards / diagram nodes
  const active = items[selectedIdx] ?? items[0];
  return (
    <div className="dojo-visual-box">
      <div>
        <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.98rem' }}>{spec.title}</strong>
        {spec.subtitle && (
          <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{spec.subtitle}</div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {items.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            className={`btn btn-sm ${selectedIdx === idx ? 'btn-amber' : 'btn-paper'}`}
            onClick={() => {
              setSelectedIdx(idx);
              touch();
            }}
          >
            {item.badge} {item.label}
          </button>
        ))}
      </div>

      {active && (
        <div
          style={{
            background: '#0E2A33',
            color: '#FDF8EC',
            border: '2.5px solid var(--ink)',
            borderRadius: 12,
            padding: '0.9rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: '#FBBF24' }}>
              {active.badge} {active.label}
            </span>
            {active.value !== undefined && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  background: '#1E5261',
                  padding: '0.15rem 0.5rem',
                  borderRadius: 7,
                }}
              >
                Değer: {active.value}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{active.detail}</p>

          {/* Visual bar comparison when items carry numeric values */}
          {items.some((x) => x.value !== undefined) && (
            <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-end', height: 64, marginTop: '0.7rem' }}>
              {items.map((x, idx) => {
                const maxV = Math.max(...items.map((o) => Math.abs(o.value ?? 1)), 1);
                const hPct = Math.max(18, Math.round((Math.abs(x.value ?? 0) / maxV) * 100));
                return (
                  <div key={x.label} style={{ flex: 1, textAlign: 'center' }}>
                    <div
                      style={{
                        height: `${hPct}%`,
                        minHeight: 14,
                        background: idx === selectedIdx ? '#FBBF24' : '#38BDF8',
                        borderRadius: '6px 6px 2px 2px',
                        border: '1.5px solid #091318',
                        transition: 'height 220ms ease',
                      }}
                    />
                    <div style={{ fontSize: '0.68rem', marginTop: 2, opacity: 0.9 }}>{x.badge}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
