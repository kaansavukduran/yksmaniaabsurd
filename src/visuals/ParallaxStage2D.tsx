import React, { useState } from 'react';
import { AudioManager } from '../audio/AudioManager';
import type { SceneBgId } from '../types/game';

interface ParallaxStage2DProps {
  bg: SceneBgId;
  easterEggId?: string;
  reducedMotion?: boolean;
  onUnlockEasterEgg?: (eggId: string, toastMessage: string) => void;
}

const SCENE_PALETTES: Record<
  SceneBgId,
  { skyTop: string; skyBottom: string; floor: string; accent: string; sign: string; eggEmoji: string; eggToast: string }
> = {
  canteen_0815: {
    skyTop: '#163547',
    skyBottom: '#26586e',
    floor: '#92400e',
    accent: '#fbbf24',
    sign: '08:15 KANTİN • FOTOKOPİ KRİZİ',
    eggEmoji: '🥪',
    eggToast: '🥚 Öksüren Kantin Tostu! Neon sos yüzünden 10 ATP saçıldı!',
  },
  dojo_hall: {
    skyTop: '#17382e',
    skyBottom: '#235947',
    floor: '#b45309',
    accent: '#4ade80',
    sign: 'ABSÜRD AKADEMİ DOJO SALONU',
    eggEmoji: '🥋',
    eggToast: '🥚 Gizli Sensei Gongu çaldı! Odak +100!',
  },
  bio_forest: {
    skyTop: '#0f3b2e',
    skyBottom: '#166534',
    floor: '#14532d',
    accent: '#4ade80',
    sign: 'BİYO-KAOS ORMANI • DNA DİYARI',
    eggEmoji: '🧬',
    eggToast: '🥚 Mitokondri dans etmeye başladı — Hücrenin enerji santrali!',
  },
  phys_lab: {
    skyTop: '#0f1f3d',
    skyBottom: '#1d4ed8',
    floor: '#334155',
    accent: '#38bdf8',
    sign: 'SÜRTÜNMESİZ FİZİK LABI • g=9,8',
    eggEmoji: '🍎',
    eggToast: '🥚 Newton’un Elması düştü! F = m · a!',
  },
  chem_kitchen: {
    skyTop: '#3b1c0c',
    skyBottom: '#9a3412',
    floor: '#451a03',
    accent: '#fb923c',
    sign: 'SİMYACI MOL MUTFAĞI • 6,02×10²³',
    eggEmoji: '⚗️',
    eggToast: '🥚 Avogadro Konfetisi patladı: 6,02 × 10²³!',
  },
  math_carnival: {
    skyTop: '#2e1d0b',
    skyBottom: '#b45309',
    floor: '#1e293b',
    accent: '#fde047',
    sign: 'SAYILAR KARNAVALI • π = 3,14159...',
    eggEmoji: '➗',
    eggToast: '🥚 1 / 0 ALARMI! Payda sıfır olunca evren 2 saniye sallandı!',
  },
  geo_labyrinth: {
    skyTop: '#1c2b36',
    skyBottom: '#0f766e',
    floor: '#334155',
    accent: '#fbbf24',
    sign: 'ÜÇGENLER LABİRENTİ • a²+b²=c²',
    eggEmoji: '📐',
    eggToast: '🥚 Üçgen 181° oldu! Pisagor gözlüklerini düşürdü!',
  },
  turk_harbor: {
    skyTop: '#2b1e16',
    skyBottom: '#78350f',
    floor: '#475569',
    accent: '#f59e0b',
    sign: 'KELİME DEDEKTİFLERİ LİMANI',
    eggEmoji: '✒️',
    eggToast: '🥚 "Herkez" tabelası kırmızı kalemle "HERKES!" diye düzeltildi!',
  },
  history_theater: {
    skyTop: '#2c1810',
    skyBottom: '#7c2d12',
    floor: '#57534e',
    accent: '#fcd34d',
    sign: 'ZAMAN MAKİNESİ TİYATROSU • 1071→1923',
    eggEmoji: '⏳',
    eggToast: '🥚 Zaman çarkı döndü: Malazgirt’ten Cumhuriyet’e ekspres geçiş!',
  },
  geo_atlas: {
    skyTop: '#0c3547',
    skyBottom: '#0284c7',
    floor: '#15803d',
    accent: '#7dd3fc',
    sign: 'PUSULA & İKLİM TAKIMADASI',
    eggEmoji: '🌍',
    eggToast: '🥚 Coriolis rüzgârı esti — Kuzey yarımkürede sağa saptın!',
  },
  philo_cafe: {
    skyTop: '#261e1b',
    skyBottom: '#57534e',
    floor: '#44403c',
    accent: '#fbbf24',
    sign: 'SOKRAT’IN ŞÜPHELİ KAFE’Sİ',
    eggEmoji: '☕',
    eggToast: '🥚 Sokrat: "Bildiğim tek şey kahvemin soğuduğu!"',
  },
  religion_library: {
    skyTop: '#0d312d',
    skyBottom: '#115e59',
    floor: '#3f3f46',
    accent: '#fde68a',
    sign: 'BİLGELİK & KAVRAMLAR KÜTÜPHANESİ',
    eggEmoji: '🏮',
    eggToast: '🥚 1001 Bilgelik Feneri parladı!',
  },
  ayt_tower: {
    skyTop: '#0f172a',
    skyBottom: '#1e3a5f',
    floor: '#334155',
    accent: '#fbbf24',
    sign: 'AYT SAYISAL KULESİ • TÜREV & İNTEGRAL',
    eggEmoji: '∫',
    eggToast: '🥚 Sonsuz İntegral Kedisi "+C" sabitini unutmanı engelledi!',
  },
  quantum_observatory: {
    skyTop: '#091426',
    skyBottom: '#1d4ed8',
    floor: '#1e293b',
    accent: '#22d3ee',
    sign: 'KUANTUM & YÖRÜNGE GÖZLEMEVİ',
    eggEmoji: '🔭',
    eggToast: '🥚 Schrödinger’in çayı hem sıcak hem soğuk!',
  },
  omega_core: {
    skyTop: '#1f0b14',
    skyBottom: '#881337',
    floor: '#0f172a',
    accent: '#fbbf24',
    sign: 'OMEGA ÇEKİRDEĞİ • SON HESAPLAŞMA',
    eggEmoji: '👑',
    eggToast: '🥚 AION gizli zafer dansını açtı!',
  },
};

export const ParallaxStage2D: React.FC<ParallaxStage2DProps> = ({
  bg,
  easterEggId,
  reducedMotion = false,
  onUnlockEasterEgg,
}) => {
  const pal = SCENE_PALETTES[bg] ?? SCENE_PALETTES.dojo_hall;
  const [popped, setPopped] = useState(false);

  const handleEggClick = () => {
    setPopped(true);
    AudioManager.playSfx('easter_egg');
    if (easterEggId && onUnlockEasterEgg) {
      onUnlockEasterEgg(easterEggId, pal.eggToast);
    }
    window.setTimeout(() => setPopped(false), 1600);
  };

  return (
    <svg
      viewBox="0 0 960 320"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${bg}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect width="960" height="245" fill={`url(#sky-${bg})`} />

      {/* Parallax Floating Stars / Symbols */}
      <g
        style={{
          animation: reducedMotion ? undefined : 'drift-x 9s ease-in-out infinite',
          opacity: 0.45,
        }}
      >
        <circle cx="95" cy="52" r="4" fill={pal.accent} />
        <circle cx="240" cy="36" r="3" fill="#ffffff" />
        <circle cx="420" cy="64" r="3.5" fill={pal.accent} />
        <circle cx="670" cy="44" r="4" fill="#ffffff" />
        <circle cx="850" cy="70" r="3" fill={pal.accent} />
        <text x="155" y="92" fill={pal.accent} fontSize="22" fontWeight="900" opacity="0.35">
          ∑ π ∆
        </text>
        <text x="720" y="102" fill="#ffffff" fontSize="20" fontWeight="900" opacity="0.3">
          F=ma • H₂O • ATP
        </text>
      </g>

      {/* Midground Comic Architecture / Chalkboard */}
      <rect
        x="265"
        y="46"
        width="430"
        height="136"
        rx="12"
        fill="rgba(14, 42, 51, 0.78)"
        stroke="#102931"
        strokeWidth="5"
      />
      <rect
        x="275"
        y="56"
        width="410"
        height="116"
        rx="8"
        fill="none"
        stroke={pal.accent}
        strokeWidth="2"
        strokeDasharray="6 6"
        opacity="0.7"
      />
      <text
        x="480"
        y="94"
        textAnchor="middle"
        fill={pal.accent}
        fontSize="16"
        fontWeight="800"
        fontFamily="JetBrains Mono, monospace"
      >
        {pal.sign}
      </text>
      <text
        x="480"
        y="128"
        textAnchor="middle"
        fill="#E2E8F0"
        fontSize="13"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ÖSYM MANIA: ABSÜRD AKADEMİ • 2D SAHNE
      </text>

      {/* Side Floating Comic Windows / Props */}
      <rect x="44" y="68" width="150" height="118" rx="10" fill="rgba(255,255,255,0.08)" stroke="#102931" strokeWidth="4" />
      <circle cx="119" cy="126" r="34" fill={pal.accent} opacity="0.22" />
      <rect x="766" y="68" width="150" height="118" rx="10" fill="rgba(255,255,255,0.08)" stroke="#102931" strokeWidth="4" />

      {/* Ground Floor */}
      <rect x="0" y="242" width="960" height="78" fill={pal.floor} stroke="#102931" strokeWidth="5" />
      <line x1="0" y1="268" x2="960" y2="268" stroke="rgba(255,255,255,0.14)" strokeWidth="3" />

      {/* Clickable Secret Easter Egg Prop in Background */}
      <g
        onClick={handleEggClick}
        style={{
          cursor: 'pointer',
          pointerEvents: 'auto',
          transformOrigin: '840px 126px',
          transform: popped ? 'scale(1.25) rotate(-8deg)' : 'scale(1)',
          transition: 'transform 160ms ease',
        }}
      >
        <circle cx="841" cy="126" r="34" fill="rgba(251, 191, 36, 0.22)" stroke={pal.accent} strokeWidth="2.5" />
        <text x="841" y="138" textAnchor="middle" fontSize="34">
          {pal.eggEmoji}
        </text>
        <text x="841" y="176" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FDF8EC">
          {popped ? 'BULUNDUN!' : 'GİZLİ ŞAKA?'}
        </text>
      </g>
    </svg>
  );
};
