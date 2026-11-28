import React from 'react';
import type { MiniGameConfig } from '../types/game';
import {
  BalanceMixerGame,
  ChronoTimelineGame,
  DetectiveScannerGame,
  LaneSorterGame,
  RecipeBuilderGame,
  RhythmPulseGame,
} from './CoreMiniGamesA';
import {
  AtlasCompassGame,
  EquationScaleGame,
  GeometryForgeGame,
  NetworkArchitectGame,
  ParagraphSurgeonGame,
  SandboxSimulatorGame,
} from './CoreMiniGamesB';

interface MiniGameDispatcherProps {
  config: MiniGameConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

export const MiniGameDispatcher: React.FC<MiniGameDispatcherProps> = ({
  config,
  onMiss,
  onComplete,
}) => {
  switch (config.engine) {
    case 'detective_scanner':
      return <DetectiveScannerGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'recipe_builder':
      return <RecipeBuilderGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'balance_mixer':
      return <BalanceMixerGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'lane_sorter':
      return <LaneSorterGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'chrono_timeline':
      return <ChronoTimelineGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'rhythm_pulse':
      return <RhythmPulseGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'network_architect':
      return <NetworkArchitectGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'sandbox_simulator':
      return <SandboxSimulatorGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'geometry_forge':
      return <GeometryForgeGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'equation_scale':
      return <EquationScaleGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'paragraph_surgeon':
      return <ParagraphSurgeonGame config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'atlas_compass':
      return <AtlasCompassGame config={config} onMiss={onMiss} onComplete={onComplete} />;
  }
};
