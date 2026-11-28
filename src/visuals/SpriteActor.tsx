import React, { useEffect, useState } from 'react';
import { CAST } from '../data/cast';
import spriteAtlasRaw from '../data/spriteAtlas.json';
import type { CharacterId, Emotion, SpriteAnimState, SpriteId } from '../types/game';

interface SpriteSheetMeta {
  cols: number;
  rows: number;
  cellWidth: number;
  cellHeight: number;
  sheetWidth: number;
  sheetHeight: number;
  footBaselinePct: number;
  src: string;
}

const SPRITE_ATLAS = spriteAtlasRaw as Record<SpriteId, SpriteSheetMeta>;

const EMOTION_BADGE: Record<Emotion, { text: string; bg: string; color: string }> = {
  normal: { text: '', bg: '', color: '' },
  happy: { text: '★', bg: '#DCFCE7', color: '#14532D' },
  shocked: { text: '?!', bg: '#FFE4E6', color: '#9F1239' },
  angry: { text: '!!', bg: '#E11D48', color: '#FFFFFF' },
  smug: { text: '⚡', bg: '#FEF3C7', color: '#92400E' },
  sweat: { text: '💧', bg: '#CFFAFE', color: '#0E7490' },
  victory: { text: '✦', bg: '#FBBF24', color: '#102931' },
  think: { text: '?', bg: '#DBEAFE', color: '#1E3A8A' },
  attack: { text: '💥', bg: '#FB923C', color: '#102931' },
};

/**
 * 4x2 Sprite Sheet kare haritası:
 * - Genel karakterler: [0] idle, [1] blink, [2] talk, [3] think, [4] attack, [5] shock, [6] victory, [7] approve
 * - Aion (ART_BIBLE uyumlu): [0] idle, [1] half-blink, [2] blink, [3] open, [4] chest, [5] gesture/talk, [6] cheer, [7] smile
 */
function getClipFrames(spriteId: SpriteId, anim: SpriteAnimState): { frames: number[]; ms: number } {
  if (spriteId === 'aion') {
    switch (anim) {
      case 'talk':
        return { frames: [4, 5, 6, 5], ms: 165 };
      case 'think':
        return { frames: [1, 4, 1, 0], ms: 260 };
      case 'attack':
        return { frames: [4, 5, 6, 7], ms: 120 };
      case 'shock':
        return { frames: [3, 4, 3, 1], ms: 140 };
      case 'victory':
        return { frames: [5, 6, 6, 7, 6, 7], ms: 150 };
      case 'approve':
        return { frames: [6, 7, 7, 0], ms: 220 };
      case 'idle':
      default:
        return { frames: [0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 3], ms: 150 };
    }
  }

  switch (anim) {
    case 'talk':
      return { frames: [2, 0, 2, 3, 2, 0], ms: 170 };
    case 'think':
      return { frames: [3, 3, 1, 3], ms: 280 };
    case 'attack':
      return { frames: [4, 4, 4, 2, 0], ms: 125 };
    case 'shock':
      return { frames: [5, 5, 5, 3], ms: 160 };
    case 'victory':
      return { frames: [6, 6, 7, 7], ms: 210 };
    case 'approve':
      return { frames: [7, 7, 0], ms: 240 };
    case 'idle':
    default:
      return { frames: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1], ms: 175 };
  }
}

export function emotionToAnim(emotion: Emotion | undefined, talking: boolean): SpriteAnimState {
  if (talking) {
    if (emotion === 'shocked' || emotion === 'sweat') return 'shock';
    if (emotion === 'attack' || emotion === 'angry') return 'attack';
    if (emotion === 'victory') return 'victory';
    return 'talk';
  }
  switch (emotion) {
    case 'shocked':
    case 'sweat':
      return 'shock';
    case 'attack':
    case 'angry':
      return 'attack';
    case 'victory':
      return 'victory';
    case 'happy':
      return 'approve';
    case 'think':
      return 'think';
    default:
      return 'idle';
  }
}

interface SpriteActorProps {
  character: CharacterId;
  spriteOverride?: SpriteId;
  emotion?: Emotion;
  animOverride?: SpriteAnimState;
  height?: number;
  talking?: boolean;
  shaking?: boolean;
  reducedMotion?: boolean;
  onClick?: () => void;
  title?: string;
}

export const SpriteActor: React.FC<SpriteActorProps> = ({
  character,
  spriteOverride,
  emotion = 'normal',
  animOverride,
  height = 176,
  talking = false,
  shaking = false,
  reducedMotion = false,
  onClick,
  title,
}) => {
  const member = CAST[character];
  const spriteId = spriteOverride ?? member?.spriteId;
  const animState = animOverride ?? emotionToAnim(emotion, talking);
  const [tick, setTick] = useState(0);

  const clip = spriteId ? getClipFrames(spriteId, animState) : { frames: [0], ms: 200 };

  useEffect(() => {
    setTick(0);
    if (!spriteId || reducedMotion) return;
    const id = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setTick((t) => t + 1);
    }, clip.ms);
    return () => window.clearInterval(id);
  }, [spriteId, animState, clip.ms, reducedMotion]);

  const badge = EMOTION_BADGE[emotion];

  if (spriteId && SPRITE_ATLAS[spriteId]) {
    const meta = SPRITE_ATLAS[spriteId];
    const frameIdx = reducedMotion ? 0 : clip.frames[tick % clip.frames.length];
    const col = frameIdx % meta.cols;
    const row = Math.floor(frameIdx / meta.cols);
    const width = Math.round((height * meta.cellWidth) / meta.cellHeight);
    const bgW = width * meta.cols;
    const bgH = height * meta.rows;

    return (
      <div
        onClick={onClick}
        title={title ?? member?.name}
        style={{
          position: 'relative',
          width,
          height,
          flexShrink: 0,
          cursor: onClick ? 'pointer' : 'default',
          animation: shaking && !reducedMotion ? 'stage-shake 420ms ease' : undefined,
          filter: 'drop-shadow(0 6px 6px rgba(16, 41, 49, 0.35))',
        }}
      >
        <div
          role="img"
          aria-label={member?.name ?? spriteId}
          style={{
            width: '100%',
            height: '100%',
            backgroundImage: `url(${meta.src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${bgW}px ${bgH}px`,
            backgroundPosition: `${-col * width}px ${-row * height}px`,
          }}
        />
        {badge.text && (
          <span
            style={{
              position: 'absolute',
              top: 4,
              right: 6,
              background: badge.bg,
              color: badge.color,
              border: '2px solid #102931',
              borderRadius: 999,
              padding: '0.05rem 0.42rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: Math.max(11, Math.round(height * 0.085)),
              boxShadow: '2px 2px 0 #102931',
            }}
          >
            {badge.text}
          </span>
        )}
      </div>
    );
  }

  // Crisp Comic Emblem Avatar for secondary allies & mini-bosses
  const size = Math.round(height * 0.78);
  return (
    <div
      onClick={onClick}
      title={title ?? member?.name}
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: '22%',
        border: '3.5px solid #102931',
        background: `radial-gradient(circle at 30% 25%, #ffffff, ${member?.badgeColor ?? '#F59E0B'})`,
        boxShadow: '4px 4px 0 #102931',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        animation: shaking && !reducedMotion ? 'stage-shake 420ms ease' : !reducedMotion ? 'float-slow 2.8s ease-in-out infinite' : undefined,
      }}
    >
      <span style={{ fontSize: Math.round(size * 0.48), lineHeight: 1 }}>{member?.emoji ?? '⭐'}</span>
      <span
        style={{
          marginTop: 4,
          background: '#102931',
          color: '#FDF8EC',
          fontSize: 10,
          fontWeight: 800,
          padding: '1px 6px',
          borderRadius: 6,
          maxWidth: '90%',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {(member?.name ?? 'Karakter').split(' ')[0]}
      </span>
      {badge.text && (
        <span
          style={{
            position: 'absolute',
            top: -8,
            right: -8,
            background: badge.bg,
            color: badge.color,
            border: '2px solid #102931',
            borderRadius: 999,
            padding: '0.05rem 0.4rem',
            fontWeight: 800,
            fontSize: 12,
          }}
        >
          {badge.text}
        </span>
      )}
    </div>
  );
};
