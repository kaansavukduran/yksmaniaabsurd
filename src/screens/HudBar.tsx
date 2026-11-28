import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  Flame,
  Map as MapIcon,
  ShieldAlert,
  Sparkles,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { APP_VERSION } from '../config/version';
import { getRankForXp } from '../data/cast';
import { useGame } from '../state/useGame';
import type { ScreenRoute } from '../types/game';

interface HudBarProps {
  route: ScreenRoute;
  onNavigate: (r: ScreenRoute) => void;
}

export const HudBar: React.FC<HudBarProps> = ({ route, onNavigate }) => {
  const { save, setAudioSettings, toggleZenMode } = useGame();
  const [mixerOpen, setMixerOpen] = useState(false);
  const rank = getRankForXp(save.xp);

  const navClick = (next: ScreenRoute) => {
    AudioManager.playSfx('click');
    setMixerOpen(false);
    onNavigate(next);
  };

  return (
    <header className="hud-bar">
      <div className="hud-inner">
        <button type="button" className="hud-brand" onClick={() => navClick({ name: 'title' })}>
          <img src="./favicon.svg" alt="" width={34} height={34} style={{ borderRadius: 8 }} />
          <div>
            <div className="hud-brand-title">ÖSYM MANIA: ABSÜRD AKADEMİ</div>
            <div className="hud-brand-sub">
              v{APP_VERSION} • {rank.emoji} {rank.title}
            </div>
          </div>
        </button>

        <nav className="hud-nav" aria-label="Ana Menü">
          <button
            type="button"
            className={`hud-pill ${route.name === 'today' ? 'active' : ''}`}
            onClick={() => navClick({ name: 'today' })}
          >
            <Calendar size={14} /> Bugün
          </button>
          <button
            type="button"
            className={`hud-pill ${route.name === 'map' || route.name === 'episode' ? 'active' : ''}`}
            onClick={() => navClick({ name: 'map' })}
          >
            <MapIcon size={14} /> Harita
          </button>
          <button
            type="button"
            className={`hud-pill ${route.name === 'exam' ? 'active' : ''}`}
            onClick={() => navClick({ name: 'exam' })}
          >
            <Target size={14} /> Deneme
          </button>
          <button
            type="button"
            className={`hud-pill ${route.name === 'traps' ? 'active' : ''}`}
            onClick={() => navClick({ name: 'traps' })}
          >
            <ShieldAlert size={14} /> Tuzak Avı
          </button>
          <button
            type="button"
            className={`hud-pill ${route.name === 'codex' ? 'active' : ''}`}
            onClick={() => navClick({ name: 'codex' })}
          >
            <BookOpen size={14} /> Kodeks
          </button>
          <button
            type="button"
            className={`hud-pill ${route.name === 'trophies' ? 'active' : ''}`}
            onClick={() => navClick({ name: 'trophies' })}
          >
            <Award size={14} /> Kupalar &amp; Ayar
          </button>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', position: 'relative' }}>
          <span className="hud-stat-chip" title="Toplam XP">
            <Sparkles size={13} /> {save.xp} XP
          </span>
          <span className="hud-stat-chip" title="Günlük Seri">
            <Flame size={13} /> {save.streakDays}g
          </span>
          <button
            type="button"
            className={`hud-pill ${save.zenMode ? 'active' : ''}`}
            title="Zen Odak Modu (Kısayol: F)"
            onClick={() => {
              AudioManager.playSfx('click');
              toggleZenMode();
            }}
          >
            Zen
          </button>
          <button
            type="button"
            className="hud-pill"
            aria-label="Ses Mikseri"
            onClick={() => setMixerOpen((v) => !v)}
          >
            {save.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {mixerOpen && (
            <div
              style={{
                position: 'absolute',
                top: '115%',
                right: 0,
                width: 240,
                background: 'var(--paper-card)',
                color: 'var(--ink)',
                border: '3px solid var(--ink)',
                borderRadius: 14,
                boxShadow: 'var(--shadow-ink)',
                padding: '0.8rem',
                zIndex: 60,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                fontSize: '0.82rem',
                fontWeight: 700,
              }}
            >
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>🔊 Ses Motoru</span>
                <input
                  type="checkbox"
                  checked={save.soundEnabled}
                  onChange={(e) => setAudioSettings(e.target.checked, save.musicVolume, save.sfxVolume)}
                />
              </label>
              <label>
                🎵 Müzik: %{Math.round(save.musicVolume * 100)}
                <input
                  type="range"
                  min={0}
                  max={0.6}
                  step={0.05}
                  value={save.musicVolume}
                  onChange={(e) => setAudioSettings(save.soundEnabled, Number(e.target.value), save.sfxVolume)}
                  style={{ width: '100%' }}
                />
              </label>
              <label>
                💥 Efekt (SFX): %{Math.round(save.sfxVolume * 100)}
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={save.sfxVolume}
                  onChange={(e) => setAudioSettings(save.soundEnabled, save.musicVolume, Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
