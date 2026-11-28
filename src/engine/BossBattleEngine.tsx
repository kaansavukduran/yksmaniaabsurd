import React, { useEffect, useRef, useState } from 'react';
import { Flame, Heart, Shield, ShieldAlert, Sparkles, Timer, Zap } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { CAST } from '../data/cast';
import type { BossAttack, BossConfig, CharacterId, DifficultyMode } from '../types/game';
import { SpriteActor } from '../visuals/SpriteActor';

interface BossBattleEngineProps {
  boss: BossConfig;
  playerName: string;
  difficulty: DifficultyMode;
  unlockedAllies: CharacterId[];
  adaptiveAttacks?: BossAttack[];
  reducedMotion?: boolean;
  onRecordMiss: (conceptTag: string, label: string) => void;
  onRecordMaster: (conceptTag: string) => void;
  onVictory: (hpRemaining: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const BossBattleEngine: React.FC<BossBattleEngineProps> = ({
  boss,
  playerName,
  difficulty,
  unlockedAllies,
  adaptiveAttacks,
  reducedMotion = false,
  onRecordMiss,
  onRecordMaster,
  onVictory,
}) => {
  const allAttacks =
    adaptiveAttacks && adaptiveAttacks.length > 0 ? [...boss.attacks, ...adaptiveAttacks] : boss.attacks;

  const isHardcore = difficulty === 'hardcore';
  const [playerHp, setPlayerHp] = useState(100);
  const [bossHp, setBossHp] = useState(boss.maxHp);
  const [combo, setCombo] = useState(0);
  const [turnIdx, setTurnIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [shakeTarget, setShakeTarget] = useState<'none' | 'player' | 'boss'>('none');
  const [hitStop, setHitStop] = useState(false);
  const [dmgPopup, setDmgPopup] = useState<{ text: string; side: 'left' | 'right'; color: string } | null>(null);
  const [defeated, setDefeated] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25);
  const [shieldActive, setShieldActive] = useState(false);
  const [eliminatedIdxs, setEliminatedIdxs] = useState<number[]>([]);
  const [allyHint, setAllyHint] = useState<string | null>(null);
  const [usedAllies, setUsedAllies] = useState<CharacterId[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentAttack = allAttacks[turnIdx % allAttacks.length];

  const spawnBurst = (color: string, side: 'left' | 'right') => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const ox = side === 'left' ? w * 0.25 : w * 0.75;
    const oy = h * 0.5;
    const parts = Array.from({ length: 28 }, () => {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 6;
      return { x: ox, y: oy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 4 + Math.random() * 6, life: 1 };
    });

    let raf = 0;
    const step = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.life -= 0.036;
        if (p.life > 0) {
          alive = true;
          ctx.globalAlpha = p.life;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (alive) raf = requestAnimationFrame(step);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(step);
    window.setTimeout(() => cancelAnimationFrame(raf), 1200);
  };

  useEffect(() => {
    AudioManager.playMusic(boss.isAdaptiveFinal ? 'final_boss' : 'boss');
  }, [boss.isAdaptiveFinal]);

  // Hardcore 25s turn countdown
  useEffect(() => {
    if (!isHardcore || selectedIdx !== null || defeated) return;
    setTimeLeft(25);
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        if (prev <= 6) AudioManager.playSfx('tick');
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isHardcore, turnIdx, selectedIdx, defeated]);

  const handleAnswer = (idx: number) => {
    if (selectedIdx !== null || defeated) return;
    setSelectedIdx(idx);
    const isCorrect = idx === currentAttack.correctIndex;

    if (isCorrect) {
      const nextCombo = combo + 1;
      const isOverdrive = nextCombo >= 3;
      const dmg = Math.ceil(boss.maxHp / allAttacks.length) + (isOverdrive ? 24 : 0);
      const nextBossHp = Math.max(0, bossHp - dmg);

      setCombo(isOverdrive ? 0 : nextCombo);
      setBossHp(nextBossHp);
      setShakeTarget('boss');
      setHitStop(true);
      window.setTimeout(() => setHitStop(false), 90);
      setDmgPopup({
        text: isOverdrive ? `⚡ OVERDRIVE -${dmg}!` : `💥 -${dmg} HP`,
        side: 'right',
        color: isOverdrive ? '#FDE047' : '#4ADE80',
      });
      if (isOverdrive) AudioManager.playSfx('overdrive');
      else {
        AudioManager.playComboCorrect(nextCombo);
        AudioManager.playSfx('hit_boss');
      }
      spawnBurst(isOverdrive ? '#FBBF24' : '#22C55E', 'right');
      onRecordMaster(currentAttack.conceptTag);

      setFeedback({
        correct: true,
        message: isOverdrive
          ? `⚡ MANIA OVERDRIVE! ${currentAttack.counterLine} (-${dmg} HP!)`
          : `💥 KARŞI SALDIRI! ${currentAttack.counterLine} (-${dmg} HP)`,
      });

      if (nextBossHp <= 0) {
        setDefeated(true);
        AudioManager.playSfx('victory');
      }
    } else {
      const hitDmg = shieldActive ? 0 : isHardcore ? 28 : 18;
      setShieldActive(false);
      const nextPlayerHp = Math.max(isHardcore ? 5 : 20, playerHp - hitDmg);
      setPlayerHp(nextPlayerHp);
      setCombo(0);
      setShakeTarget('player');
      setDmgPopup({
        text: hitDmg === 0 ? '🛡️ KALKAN SOĞURDU!' : `-${hitDmg} HP`,
        side: 'left',
        color: hitDmg === 0 ? '#38BDF8' : '#FB7185',
      });
      AudioManager.playSfx(hitDmg === 0 ? 'shield' : 'hit_player');
      spawnBurst(hitDmg === 0 ? '#38BDF8' : '#E11D48', 'left');
      onRecordMiss(currentAttack.conceptTag, currentAttack.attackName);

      setFeedback({
        correct: false,
        message: currentAttack.senseiCorrection,
      });
    }

    window.setTimeout(() => {
      setShakeTarget('none');
      setDmgPopup(null);
    }, 900);
  };

  const triggerAllyPower = (allyId: CharacterId) => {
    if (usedAllies.includes(allyId) || selectedIdx !== null || defeated) return;
    const member = CAST[allyId];
    if (!member?.allyPower) return;
    setUsedAllies((p) => [...p, allyId]);
    AudioManager.playSfx('unlock');

    switch (member.allyPower.effect) {
      case 'fill_combo':
        setCombo((c) => Math.min(2, c + 2));
        setAllyHint('⚡ Aylin ATP kombo barını ateşledi! Bir doğruyla OVERDRIVE patlayacak!');
        break;
      case 'eliminate_two': {
        const wrongs = currentAttack.options
          .map((_, i) => i)
          .filter((i) => i !== currentAttack.correctIndex)
          .slice(0, 2);
        setEliminatedIdxs(wrongs);
        setAllyHint('🥷 Noktalı Virgül Ninjası 2 yanlış şıkkı kesti!');
        break;
      }
      case 'shield_hit':
        setShieldActive(true);
        setAllyHint('🛡️ Moli Tampon Kalkanı aktif — yanlış yapsan da HP kaybetmezsin!');
        break;
      case 'heal_hp':
        setPlayerHp((hp) => Math.min(100, hp + 30));
        setAllyHint('❤️ Kaptan Lökosit +30 HP homeostazi desteği bastı!');
        break;
      case 'highlight_trap':
      case 'hint_formula':
      default:
        setAllyHint(`💡 ${member.name} fısıldıyor: ${currentAttack.senseiCorrection}`);
        break;
    }
  };

  const handleNextTurn = () => {
    AudioManager.playSfx('click');
    if (defeated) {
      onVictory(playerHp);
      return;
    }
    setSelectedIdx(null);
    setFeedback(null);
    setEliminatedIdxs([]);
    setAllyHint(null);
    setTurnIdx((t) => t + 1);
  };

  const activePowerAllies = unlockedAllies.filter((id) => Boolean(CAST[id]?.allyPower)).slice(0, 4);
  const bossHpPct = Math.round((bossHp / boss.maxHp) * 100);

  return (
    <section className="battle-stage" aria-label={`Boss Savaşı: ${boss.name}`}>
      <canvas
        ref={canvasRef}
        width={900}
        height={250}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 250,
          pointerEvents: 'none',
          zIndex: 6,
        }}
      />

      {dmgPopup && (
        <div
          className="dmg-popup"
          style={{
            left: dmgPopup.side === 'left' ? '22%' : '68%',
            color: dmgPopup.color,
          }}
        >
          {dmgPopup.text}
        </div>
      )}

      <div className={`battle-arena-top ${hitStop ? 'hitstop' : ''}`}>
        {/* Player Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <SpriteActor
            character="student"
            emotion={
              defeated
                ? 'victory'
                : shakeTarget === 'player'
                  ? 'shocked'
                  : shakeTarget === 'boss'
                    ? 'attack'
                    : 'normal'
            }
            height={140}
            shaking={shakeTarget === 'player'}
            reducedMotion={reducedMotion}
          />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              <span>{playerName}</span>
              <span style={{ color: '#86EFAC', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Heart size={15} fill="#22C55E" /> {playerHp} / 100
              </span>
            </div>
            <div className="hp-bar-outer">
              <div className="hp-bar-fill player" style={{ width: `${playerHp}%` }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginTop: '0.5rem', color: '#FBBF24', fontWeight: 700 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <Zap size={13} fill="#FBBF24" /> MANIA OVERDRIVE
              </span>
              <span>{combo} / 3 Kombo</span>
            </div>
            <div className="hp-bar-outer" style={{ height: 11 }}>
              <div className="hp-bar-fill atp" style={{ width: `${(combo / 3) * 100}%` }} />
            </div>

            <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.45rem', flexWrap: 'wrap' }}>
              {shieldActive && (
                <span className="hud-stat-chip" style={{ color: '#7DD3FC' }}>
                  <Shield size={12} /> Tampon Kalkan Aktif
                </span>
              )}
              {isHardcore && !defeated && (
                <span className="hud-stat-chip" style={{ color: timeLeft <= 7 ? '#FDA4AF' : '#FDE68A' }}>
                  <Timer size={12} /> Hardcore: {timeLeft}s
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Boss Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexDirection: 'row-reverse', textAlign: 'right' }}>
          <SpriteActor
            character={boss.spriteId ?? 'boss'}
            spriteOverride={boss.spriteId}
            emotion={defeated ? 'shocked' : shakeTarget === 'boss' ? 'shocked' : 'attack'}
            height={146}
            talking={!defeated && selectedIdx === null}
            shaking={shakeTarget === 'boss'}
            reducedMotion={reducedMotion}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#FDA4AF', fontWeight: 700 }}>
              {boss.isAdaptiveFinal ? '👑 ADAPTİF FİNAL BOSS' : boss.isWorldBoss ? '💀 DÜNYA BOSS’U' : '⚔️ BÖLÜM BOSS’U'}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.16rem' }}>
              {boss.name}
            </div>
            <div style={{ fontSize: '0.79rem', color: '#CBD5E1' }}>{boss.title}</div>
            <div className="hp-bar-outer">
              <div className="hp-bar-fill boss" style={{ width: `${bossHpPct}%` }} />
            </div>
            <div style={{ fontSize: '0.76rem', marginTop: 3, fontFamily: 'var(--font-mono)', color: '#FDA4AF' }}>
              {bossHp} / {boss.maxHp} HP
            </div>
          </div>
        </div>
      </div>

      <div className="battle-card-bottom">
        {/* Active Ally Powers Strip */}
        {!defeated && activePowerAllies.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <Sparkles size={14} /> YOLDAŞ GÜÇLERİ:
            </span>
            {activePowerAllies.map((aid) => {
              const m = CAST[aid];
              const used = usedAllies.includes(aid);
              return (
                <button
                  key={aid}
                  type="button"
                  disabled={used || selectedIdx !== null}
                  className="btn btn-sm btn-amber"
                  title={m.allyPower?.desc}
                  onClick={() => triggerAllyPower(aid)}
                >
                  {m.emoji} {m.allyPower?.name}
                </button>
              );
            })}
          </div>
        )}

        {allyHint && (
          <div style={{ background: 'var(--amber-pale)', color: '#102931', border: '2px solid var(--ink)', borderRadius: 10, padding: '0.5rem 0.75rem', fontWeight: 700, fontSize: '0.86rem' }}>
            {allyHint}
          </div>
        )}

        {defeated ? (
          <div style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
            <h3 style={{ fontSize: '1.65rem', color: 'var(--emerald)' }}>🎉 {boss.name} MAĞLUP EDİLDİ!</h3>
            <p style={{ marginTop: '0.45rem', fontWeight: 700, fontStyle: 'italic', color: 'var(--ink-soft)' }}>
              “{boss.defeatQuote}”
            </p>
            <button type="button" className="btn btn-amber btn-lg" style={{ marginTop: '1rem' }} onClick={handleNextTurn}>
              🎯 ÖSYM Kapsül Arenası’na Geç!
            </button>
          </div>
        ) : (
          <>
            <div className="attack-banner">
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--crimson)', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 5 }}>
                <ShieldAlert size={16} /> BOSS SALDIRISI: {currentAttack.attackName}
                {isHardcore && (
                  <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Flame size={14} /> YKS Hardcore (1.5× XP)
                  </span>
                )}
              </div>
              <div style={{ fontStyle: 'italic', fontSize: '0.92rem', marginTop: 3 }}>
                “{currentAttack.bossLine}”
              </div>
            </div>

            <div style={{ fontWeight: 800, fontSize: '1.02rem' }}>{currentAttack.question}</div>

            <div className="options-grid">
              {currentAttack.options.map((opt, idx) => {
                const isElim = eliminatedIdxs.includes(idx);
                let cls = 'option-btn';
                if (isElim) cls += ' eliminated';
                if (selectedIdx !== null) {
                  if (idx === currentAttack.correctIndex) cls += ' correct';
                  else if (idx === selectedIdx) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={selectedIdx !== null || isElim}
                    onClick={() => handleAnswer(idx)}
                  >
                    <span className="option-letter">{LETTERS[idx]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {feedback && (
              <div
                style={{
                  marginTop: '0.4rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 12,
                  border: '2.5px solid var(--ink)',
                  background: feedback.correct ? 'var(--emerald-pale)' : 'var(--crimson-pale)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, fontWeight: 700, fontSize: '0.91rem' }}>
                  {!feedback.correct && (
                    <div style={{ fontSize: '0.76rem', color: 'var(--crimson)', marginBottom: 3 }}>
                      🥋 SENSEİ MÜDAHALESİ (Hata Merkezi’ne Kaydedildi!):
                    </div>
                  )}
                  {feedback.message}
                </div>
                <button type="button" className="btn btn-amber" onClick={handleNextTurn}>
                  Sonraki Hamle →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
