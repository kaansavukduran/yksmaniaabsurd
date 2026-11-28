import React, { useEffect, useState } from 'react';
import { ChevronRight, FastForward, Sparkles } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { CAST } from '../data/cast';
import type { CharacterId, DialogueLine, SceneBgId } from '../types/game';
import { ParallaxStage2D } from '../visuals/ParallaxStage2D';
import { SpriteActor } from '../visuals/SpriteActor';

interface AnimatedStageEngineProps {
  lines: DialogueLine[];
  defaultSceneBg: SceneBgId;
  playerName: string;
  badgeText?: string;
  easterEggId?: string;
  reducedMotion?: boolean;
  onUnlockEasterEgg?: (eggId: string) => boolean;
  onComplete: () => void;
}

export const AnimatedStageEngine: React.FC<AnimatedStageEngineProps> = ({
  lines,
  defaultSceneBg,
  playerName,
  badgeText = 'HİKÂYE SAHNESİ',
  easterEggId,
  reducedMotion = false,
  onUnlockEasterEgg,
  onComplete,
}) => {
  const [index, setIndex] = useState(0);
  const [shownChars, setShownChars] = useState(0);
  const [eggToast, setEggToast] = useState<string | null>(null);

  const current = lines[index];
  const resolvedText = (current?.text ?? '').replaceAll('{player}', playerName);

  useEffect(() => {
    if (!current) return;
    if (current.sfx) {
      AudioManager.playSfx(current.sfx);
    } else if (current.isPlotTwistBeat) {
      AudioManager.playSfx('plot_twist');
      AudioManager.playMusic('twist');
    } else {
      AudioManager.playSfx('talk');
    }
  }, [index, current]);

  useEffect(() => {
    if (shownChars >= resolvedText.length) return;
    if (reducedMotion) {
      setShownChars(resolvedText.length);
      return;
    }
    const t = window.setTimeout(() => {
      setShownChars((c) => Math.min(resolvedText.length, c + 3));
    }, 18);
    return () => window.clearTimeout(t);
  }, [shownChars, resolvedText, reducedMotion]);

  if (!current) return null;

  const isTyping = shownChars < resolvedText.length;
  const member = CAST[current.speaker];
  const speakerLabel =
    current.speakerName || (current.speaker === 'student' ? playerName : member?.name || 'Karakter');

  // Determine left (hero) and right (partner/sensei/villain) actors on stage
  const isStudentSpeaking = current.speaker === 'student';
  const partnerId: CharacterId = isStudentSpeaking ? 'aion' : current.speaker;
  const sceneBg = current.sceneBg ?? defaultSceneBg;

  const handleNext = () => {
    if (isTyping) {
      setShownChars(resolvedText.length);
      return;
    }
    AudioManager.playSfx('click');
    if (index + 1 < lines.length) {
      setShownChars(0);
      setIndex((i) => i + 1);
    } else {
      onComplete();
    }
  };

  const handleEgg = (id: string, msg: string) => {
    onUnlockEasterEgg?.(id);
    setEggToast(msg);
    window.setTimeout(() => setEggToast(null), 3200);
  };

  return (
    <section className="cutscene-stage" aria-label="Animasyonlu Hikâye Sahnesi">
      <div
        className={`stage-viewport ${current.isPlotTwistBeat ? 'twist' : ''} ${
          current.emotion === 'shocked' ? 'shake' : ''
        }`}
      >
        <ParallaxStage2D
          bg={sceneBg}
          easterEggId={easterEggId}
          reducedMotion={reducedMotion}
          onUnlockEasterEgg={handleEgg}
        />

        {/* Top Scene Badges */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 14,
            zIndex: 8,
            background: current.isPlotTwistBeat ? '#E11D48' : '#FBBF24',
            color: current.isPlotTwistBeat ? '#FFFFFF' : '#102931',
            border: '2.5px solid #102931',
            borderRadius: 10,
            padding: '0.22rem 0.7rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.82rem',
            boxShadow: '2px 2px 0 #102931',
          }}
        >
          {current.isPlotTwistBeat
            ? `⚡ BÜYÜK PLOT TWIST ${current.twistNumber ?? ''}!`
            : badgeText}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 12,
            right: 14,
            zIndex: 8,
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: '#FDF8EC',
              background: 'rgba(16,41,49,0.82)',
              padding: '0.22rem 0.55rem',
              borderRadius: 8,
              border: '1.5px solid rgba(255,255,255,0.2)',
            }}
          >
            {index + 1} / {lines.length}
          </span>
          <button
            type="button"
            className="btn btn-dark btn-sm"
            onClick={() => {
              AudioManager.playSfx('click');
              onComplete();
            }}
          >
            <FastForward size={14} /> Geç
          </button>
        </div>

        {/* Easter Egg Notification Toast */}
        {eggToast && (
          <div
            style={{
              position: 'absolute',
              top: 52,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 12,
              background: '#FEF3C7',
              color: '#102931',
              border: '2.5px solid #102931',
              borderRadius: 12,
              padding: '0.4rem 0.85rem',
              fontWeight: 800,
              fontSize: '0.84rem',
              boxShadow: '3px 3px 0 #102931',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              whiteSpace: 'nowrap',
            }}
          >
            <Sparkles size={15} /> {eggToast}
          </div>
        )}

        {/* Dual Animated Sprite Sheet Actors */}
        <div className="stage-actors-layer">
          <div className={`stage-actor-slot ${isStudentSpeaking ? 'active-speaker' : 'dimmed'}`}>
            <SpriteActor
              character="student"
              emotion={isStudentSpeaking ? current.emotion : 'normal'}
              height={190}
              talking={isStudentSpeaking && isTyping}
              shaking={isStudentSpeaking && current.emotion === 'shocked'}
              reducedMotion={reducedMotion}
            />
          </div>

          <div className={`stage-actor-slot ${!isStudentSpeaking ? 'active-speaker' : 'dimmed'}`}>
            <SpriteActor
              character={partnerId}
              emotion={!isStudentSpeaking ? current.emotion : 'happy'}
              height={partnerId === 'aion' ? 168 : 194}
              talking={!isStudentSpeaking && isTyping}
              shaking={!isStudentSpeaking && (current.emotion === 'shocked' || Boolean(current.isPlotTwistBeat))}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>

      {/* Dialogue Box */}
      <div
        className="dialogue-box"
        onClick={handleNext}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleNext();
          }
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            className={`dialogue-speaker ${
              member?.isVillain ? 'villain' : member?.isSensei ? 'sensei' : ''
            }`}
          >
            {speakerLabel}
          </div>
          <p className="dialogue-text">{resolvedText.slice(0, shownChars)}</p>
        </div>

        <button
          type="button"
          className="btn btn-amber"
          style={{ alignSelf: 'flex-end', flexShrink: 0 }}
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
        >
          {isTyping ? 'Tamamla' : index + 1 < lines.length ? 'Devam' : 'Dojo’ya Geç!'}{' '}
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
};
