import type { SaveState } from '../types/game';
import { toLocalDateKey } from './scheduler';

export const STORAGE_KEY = 'osym_mania_absurd_save_v1';
export const CURRENT_SCHEMA_VERSION = 1;

export function createDefaultSave(): SaveState {
  const today = toLocalDateKey();
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    playerName: 'YKS Kahramanı',
    targetGoal: 'İlk 10.000 — Hayalimdeki Bölüm',
    examDateIso: '2027-06-19',
    xp: 0,
    streakDays: 1,
    lastActiveDate: today,
    activeCostumeId: 'c01',
    difficulty: 'story',
    theme: 'comic',
    fontMode: 'default',
    reducedMotion: false,
    zenMode: false,
    freeExploreMode: true,
    soundEnabled: true,
    musicVolume: 0.2,
    sfxVolume: 0.45,
    completedEpisodes: {},
    weakTopics: {},
    unlockedAllies: ['pisi_0'],
    unlockedTrophies: [],
    unlockedEasterEggs: [],
    examHistory: [],
    trapHunterBestScore: 0,
    dailyQuests: {
      dateKey: today,
      episodesDone: 0,
      weakCleared: 0,
      trapRunsDone: 0,
      claimedIds: [],
    },
  };
}

export function normalizeSave(raw: unknown): SaveState {
  const base = createDefaultSave();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Partial<SaveState>;
  const today = toLocalDateKey();
  const dq =
    obj.dailyQuests && obj.dailyQuests.dateKey === today
      ? obj.dailyQuests
      : { dateKey: today, episodesDone: 0, weakCleared: 0, trapRunsDone: 0, claimedIds: [] };

  return {
    ...base,
    ...obj,
    schemaVersion: CURRENT_SCHEMA_VERSION,
    playerName:
      typeof obj.playerName === 'string' && obj.playerName.trim().length > 0
        ? obj.playerName.trim().slice(0, 22)
        : base.playerName,
    completedEpisodes: obj.completedEpisodes && typeof obj.completedEpisodes === 'object' ? obj.completedEpisodes : {},
    weakTopics: obj.weakTopics && typeof obj.weakTopics === 'object' ? obj.weakTopics : {},
    unlockedAllies: Array.isArray(obj.unlockedAllies) ? obj.unlockedAllies : base.unlockedAllies,
    unlockedTrophies: Array.isArray(obj.unlockedTrophies) ? obj.unlockedTrophies : [],
    unlockedEasterEggs: Array.isArray(obj.unlockedEasterEggs) ? obj.unlockedEasterEggs : [],
    examHistory: Array.isArray(obj.examHistory) ? obj.examHistory : [],
    dailyQuests: dq,
  };
}

export function loadSaveState(): SaveState {
  if (typeof window === 'undefined') return createDefaultSave();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSave();
    return normalizeSave(JSON.parse(raw));
  } catch {
    return createDefaultSave();
  }
}

export function persistSaveState(save: SaveState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function resetProgressPreservingPrefs(current: SaveState): SaveState {
  const fresh = createDefaultSave();
  return {
    ...fresh,
    playerName: current.playerName,
    targetGoal: current.targetGoal,
    examDateIso: current.examDateIso,
    theme: current.theme,
    fontMode: current.fontMode,
    reducedMotion: current.reducedMotion,
    soundEnabled: current.soundEnabled,
    musicVolume: current.musicVolume,
    sfxVolume: current.sfxVolume,
    freeExploreMode: current.freeExploreMode,
  };
}
