import React, { useEffect, useState } from 'react';
import { BookOpen, Calendar, Map as MapIcon, Play, ShieldAlert, Target } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { APP_CODENAME, APP_VERSION, RELEASE_NOTES } from '../config/version';
import { CAST } from '../data/cast';
import { getAllPlayableMetas } from '../data/episodeRegistry';
import { OSYM_TOPICS } from '../data/osymCatalog';
import { useGame } from '../state/useGame';
import type { CharacterId, EpisodeMeta, ScreenRoute } from '../types/game';
import { SpriteActor } from '../visuals/SpriteActor';

interface TitleScreenProps {
  onNavigate: (route: ScreenRoute) => void;
}

const SHOWCASE_CAST: CharacterId[] = [
  'aion',
  'sensei_bio',
  'sensei_phys',
  'sensei_chem',
  'sensei_math',
  'sensei_turk',
  'sensei_soc',
  'boss_bossik',
  'boss_omega',
];

export const TitleScreen: React.FC<TitleScreenProps> = ({ onNavigate }) => {
  const { save, setPlayerName } = useGame();
  const [nameInput, setNameInput] = useState(save.playerName);
  const [metas, setMetas] = useState<EpisodeMeta[]>([]);

  useEffect(() => {
    AudioManager.playMusic('title');
    getAllPlayableMetas().then(setMetas).catch(() => {});
  }, []);

  const completedCount = Object.keys(save.completedEpisodes).length;
  const nextEp = metas.find((m) => !save.completedEpisodes[m.id]) ?? metas[0];

  const handleStart = () => {
    setPlayerName(nameInput);
    AudioManager.playSfx('gong');
    if (nextEp) onNavigate({ name: 'episode', episodeId: nextEp.id });
    else onNavigate({ name: 'map' });
  };

  return (
    <main className="main-container">
      <section className="title-hero">
        <div className="hero-art-frame">
          <img
            src="./art/hero_cover.webp"
            alt="ÖSYM Mania: Absürd Akademi — Öğrenci, Aion, 6 Branş Sensei, 10 TYT Adası ve AYT Sayısal Kulesi"
          />
          <div className="hero-art-caption">
            <span>
              <strong>v{APP_VERSION}:</strong> {APP_CODENAME}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', color: '#FBBF24', fontWeight: 700, whiteSpace: 'nowrap' }}>
              {metas.length} Epizot • {OSYM_TOPICS.length} ÖSYM Konusu
            </span>
          </div>
        </div>

        <div className="comic-panel title-card">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <div>
                <h1 className="game-h1">ÖSYM MANIA: ABSÜRD AKADEMİ</h1>
                <div className="game-subtitle">
                  Tüm TYT (10 Ders) &amp; AYT Sayısal (5 Ders) • Sprite-Sheet 2D YKS RPG
                </div>
              </div>
              <SpriteActor character="aion" emotion="happy" height={86} reducedMotion={save.reducedMotion} />
            </div>

            <p className="hero-pitch">
              Sabah 08:15 denemesine yetişirken kantin tostundaki neon sos fotokopi makinesine damladı —
              bütün 15 dersin yasaları <strong>ÖSYM Çoklu-Evreni</strong>’ne saçıldı!{' '}
              <strong>Animasyonlu 6 Branş Sensei</strong>, <strong>12 interaktif mini-oyun</strong>,{' '}
              <strong>60 FPS RPG Boss savaşları</strong> ve <strong>gerçek ÖSYM denemeleri</strong> ile
              hem kahkaha at hem YKS’de net fırlat!
            </p>
          </div>

          <div>
            <label
              htmlFor="player-name-input"
              style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-soft)', display: 'block', marginBottom: 4 }}
            >
              ÖĞRENCİ KAHRAMANIN ADI:
            </label>
            <input
              id="player-name-input"
              type="text"
              className="comic-input"
              value={nameInput}
              maxLength={22}
              onChange={(e) => setNameInput(e.target.value)}
              onBlur={() => setPlayerName(nameInput)}
              placeholder="Adını yaz..."
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.85rem' }}>
              <button
                id="btn-start-adventure"
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleStart}
              >
                <Play size={20} fill="currentColor" />
                {completedCount > 0 && nextEp
                  ? `Maceraya Devam Et (${nextEp.code})`
                  : 'Maceraya Başla! (08:15 Krizi)'}
              </button>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button
                  id="btn-open-map"
                  type="button"
                  className="btn btn-amber"
                  onClick={() => {
                    setPlayerName(nameInput);
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'map' });
                  }}
                >
                  <MapIcon size={16} /> Çoklu-Evren Haritası
                </button>
                <button
                  id="btn-open-today"
                  type="button"
                  className="btn btn-aqua"
                  onClick={() => {
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'today' });
                  }}
                >
                  <Calendar size={16} /> Bugün &amp; Tekrar
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.45rem' }}>
                <button
                  type="button"
                  className="btn btn-paper btn-sm"
                  onClick={() => {
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'exam' });
                  }}
                >
                  <Target size={14} /> Deneme
                </button>
                <button
                  type="button"
                  className="btn btn-paper btn-sm"
                  onClick={() => {
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'traps' });
                  }}
                >
                  <ShieldAlert size={14} /> Tuzak Avı
                </button>
                <button
                  type="button"
                  className="btn btn-paper btn-sm"
                  onClick={() => {
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'codex' });
                  }}
                >
                  <BookOpen size={14} /> Kodeks
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Animated Sprite Sheet Cast Showcase */}
      <section aria-label="Sensei Konseyi ve Ana Kadro" style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.38rem', marginBottom: '0.75rem' }}>
          🎭 Canlı Sprite-Sheet Kadrosu (Sensei Konseyi, AION &amp; Baş Belan!)
        </h2>
        <div className="cast-strip">
          {SHOWCASE_CAST.map((cid) => {
            const member = CAST[cid];
            return (
              <div key={cid} className="cast-card">
                <SpriteActor
                  character={cid}
                  emotion={member.isVillain ? 'smug' : 'happy'}
                  height={88}
                  reducedMotion={save.reducedMotion}
                />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.96rem' }}>
                    {member.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--aqua)' }}>
                    {member.role}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-soft)', marginTop: 3 }}>
                    “{member.tagline}”
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Release Notes */}
      <section className="comic-panel warm" style={{ marginTop: '1.5rem' }} aria-label="Sürüm Günlüğü">
        <h2 style={{ fontSize: '1.18rem', marginBottom: '0.45rem' }}>
          🚀 Sürüm Günlüğü — {RELEASE_NOTES[0].title}
        </h2>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.88rem', fontWeight: 600, color: 'var(--ink-soft)' }}>
          {RELEASE_NOTES[0].highlights.map((h) => (
            <li key={h} style={{ marginBottom: 4 }}>{h}</li>
          ))}
        </ul>
      </section>
    </main>
  );
};
