import React, { useEffect, useState } from 'react';
import { GameProvider } from './state/GameContext';
import { useGame } from './state/useGame';
import type { ScreenRoute } from './types/game';
import { EpisodeRunner } from './screens/EpisodeRunner';
import { HudBar } from './screens/HudBar';
import { MultiverseMapScreen } from './screens/MultiverseMapScreen';
import { TitleScreen } from './screens/TitleScreen';
import {
  CodexNotebookScreen,
  ExamArenaScreen,
  TodayHubScreen,
  TrapHunterScreen,
  TrophiesSettingsScreen,
} from './screens/UtilityScreens';

const AppContent: React.FC = () => {
  const { save, toggleZenMode } = useGame();
  const [route, setRoute] = useState<ScreenRoute>({ name: 'title' });

  // Global keyboard shortcut: F toggles Zen Focus Mode (ignoring inputs)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'f' || e.key === 'F') {
        toggleZenMode();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleZenMode]);

  return (
    <div className="app-shell">
      {!save.zenMode && <HudBar route={route} onNavigate={setRoute} />}
      {save.zenMode && (
        <div style={{ background: 'var(--stage-deep)', color: '#FDE68A', padding: '0.35rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', fontWeight: 700 }}>
          <span>🧘 ZEN ODAK MODU AKTİF (Çıkmak için F tuşuna bas)</span>
          <button type="button" className="btn btn-sm btn-amber" onClick={toggleZenMode}>
            Zen’den Çık
          </button>
        </div>
      )}

      {route.name === 'title' && <TitleScreen onNavigate={setRoute} />}
      {route.name === 'today' && <TodayHubScreen onNavigate={setRoute} />}
      {route.name === 'map' && (
        <MultiverseMapScreen
          initialTrack={route.track}
          initialSubjectId={route.subjectId}
          onNavigate={setRoute}
        />
      )}
      {route.name === 'episode' && (
        <EpisodeRunner episodeId={route.episodeId} onNavigate={setRoute} />
      )}
      {route.name === 'exam' && (
        <ExamArenaScreen
          initialMode={route.mode}
          initialSubjectId={route.subjectId}
          initialSmartMinutes={route.smartMinutes}
          onNavigate={setRoute}
        />
      )}
      {route.name === 'traps' && <TrapHunterScreen />}
      {route.name === 'codex' && <CodexNotebookScreen />}
      {route.name === 'trophies' && <TrophiesSettingsScreen />}
    </div>
  );
};

export const App: React.FC = () => (
  <GameProvider>
    <AppContent />
  </GameProvider>
);

export default App;
