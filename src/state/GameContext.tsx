import React, { createContext, useCallback, useEffect, useState } from 'react';
import { AudioManager } from '../audio/AudioManager';
import { SUBJECT_WORLDS } from '../data/cast';
import { computeNextReviewDue, daysBetween, toLocalDateKey } from '../domain/scheduler';
import {
  loadSaveState,
  normalizeSave,
  persistSaveState,
  resetProgressPreservingPrefs,
} from '../domain/storage';
import type {
  CharacterId,
  DifficultyMode,
  ExamRecord,
  FontMode,
  SaveState,
  SubjectId,
  ThemeId,
} from '../types/game';

export interface GameContextValue {
  save: SaveState;
  setPlayerName: (name: string) => void;
  setTargetGoal: (goal: string, examDateIso?: string) => void;
  setTheme: (theme: ThemeId) => void;
  setFontMode: (font: FontMode) => void;
  setDifficulty: (diff: DifficultyMode) => void;
  setReducedMotion: (val: boolean) => void;
  toggleZenMode: () => void;
  toggleFreeExplore: () => void;
  setActiveCostume: (costumeId: string) => void;
  setAudioSettings: (enabled: boolean, musicVolume: number, sfxVolume: number) => void;
  recordWeakTopic: (tag: string, label: string, subjectId: SubjectId, episodeId: string) => void;
  masterWeakTopic: (tag: string) => void;
  completeEpisode: (params: {
    episodeId: string;
    subjectId: SubjectId;
    stars: number;
    scorePct: number;
    allyUnlocked?: CharacterId;
    hardcore?: boolean;
    completedReviewMilestone?: number;
  }) => void;
  recordExamResult: (record: Omit<ExamRecord, 'id' | 'date'>) => void;
  recordTrapHunterScore: (score: number) => void;
  unlockEasterEgg: (eggId: string) => boolean;
  claimDailyQuest: (questId: string, rewardXp: number) => void;
  importSaveJson: (jsonText: string) => boolean;
  exportSaveJson: () => string;
  resetProgress: () => void;
}

export const GameContext = createContext<GameContextValue | null>(null);

function addUnique<T>(arr: T[], item?: T): T[] {
  if (!item || arr.includes(item)) return arr;
  return [...arr, item];
}

function evaluateTrophies(s: SaveState): string[] {
  const t = new Set(s.unlockedTrophies);
  const completedKeys = Object.keys(s.completedEpisodes);
  if (completedKeys.length >= 1) t.add('first_ep');
  if (Object.values(s.completedEpisodes).some((p) => p.stars >= 3)) t.add('three_stars');
  if (Object.values(s.completedEpisodes).some((p) => p.hardcoreCleared)) t.add('hardcore_win');

  const foundationDone = completedKeys.filter((id) => id.startsWith('fnd-')).length;
  if (foundationDone >= 10) t.add('foundation_all');

  const subjTrophyMap: Partial<Record<SubjectId, string>> = {
    'tyt-turkce': 'tyt_turkce_done',
    'tyt-matematik': 'tyt_mat_done',
    'tyt-geometri': 'tyt_geo_done',
    'tyt-fizik': 'tyt_fiz_done',
    'tyt-kimya': 'tyt_kim_done',
    'tyt-biyoloji': 'tyt_biy_done',
    'tyt-tarih': 'tyt_tar_done',
    'tyt-cografya': 'tyt_cog_done',
    'tyt-felsefe': 'tyt_fel_done',
    'tyt-din': 'tyt_din_done',
    'ayt-matematik': 'ayt_mat_done',
    'ayt-geometri': 'ayt_geo_done',
    'ayt-fizik': 'ayt_fiz_done',
    'ayt-kimya': 'ayt_kim_done',
    'ayt-biyoloji': 'ayt_biy_done',
    'capraz-kaos': 'cross_done',
  };

  let allTytDone = true;
  let allMainDone = true;
  for (const w of SUBJECT_WORLDS) {
    if (w.id === 'temel-insa') continue;
    const prefix = `${w.id}-`;
    const count = completedKeys.filter((id) => id.startsWith(prefix)).length;
    if (count >= w.plannedEpisodes) {
      const tid = subjTrophyMap[w.id];
      if (tid) t.add(tid);
    } else {
      if (w.examTrack === 'TYT') allTytDone = false;
      if (w.examTrack === 'TYT' || w.examTrack === 'AYT') allMainDone = false;
    }
  }
  if (allTytDone) t.add('tyt_all');
  if (allMainDone) t.add('grandmaster_100');
  if (s.completedEpisodes['ayt-biyoloji-16']) t.add('omega_defeated');

  if (s.examHistory.length >= 1) t.add('first_exam');
  if (s.examHistory.some((e) => e.mode === 'TYT_FULL')) t.add('tyt_full_exam');
  if (s.examHistory.some((e) => e.mode === 'AYT_SAY_FULL')) t.add('ayt_full_exam');
  if (s.trapHunterBestScore >= 10) t.add('trap_hunter_10');
  if (s.trapHunterBestScore >= 20) t.add('trap_hunter_20');

  const masteredWeak = Object.values(s.weakTopics).filter((w) => w.mastered >= w.misses && w.mastered > 0).length;
  if (masteredWeak >= 5) t.add('weak_cleaner');

  const allReviews = Object.values(s.completedEpisodes).flatMap((p) => p.completedReviews || []);
  if (allReviews.includes(3)) t.add('review_3_day');
  if (allReviews.includes(21)) t.add('review_21_day');

  if (s.streakDays >= 3) t.add('streak_3');
  if (s.streakDays >= 7) t.add('streak_7');
  if (s.unlockedEasterEggs.length >= 5) t.add('egg_hunter_5');
  if (s.unlockedEasterEggs.length >= 15) t.add('egg_hunter_all');
  if (s.unlockedAllies.length >= 12) t.add('allies_all');

  return Array.from(t);
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [save, setSave] = useState<SaveState>(() => {
    const loaded = loadSaveState();
    const today = toLocalDateKey();
    const gap = daysBetween(loaded.lastActiveDate, today);
    let streak = loaded.streakDays;
    if (gap === 1) streak += 1;
    else if (gap > 1) streak = 1;
    return {
      ...loaded,
      streakDays: streak,
      lastActiveDate: today,
    };
  });

  useEffect(() => {
    persistSaveState(save);
    AudioManager.setSettings(save.soundEnabled, save.musicVolume, save.sfxVolume);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', save.theme);
      document.documentElement.setAttribute('data-font', save.fontMode);
      document.documentElement.setAttribute('data-reduced-motion', String(save.reducedMotion));
    }
  }, [save]);

  const setPlayerName = useCallback((name: string) => {
    const clean = name.trim().slice(0, 22);
    if (!clean) return;
    setSave((prev) => ({ ...prev, playerName: clean }));
  }, []);

  const setTargetGoal = useCallback((goal: string, examDateIso?: string) => {
    setSave((prev) => ({
      ...prev,
      targetGoal: goal.trim().slice(0, 48) || prev.targetGoal,
      examDateIso: examDateIso || prev.examDateIso,
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeId) => setSave((p) => ({ ...p, theme })), []);
  const setFontMode = useCallback((fontMode: FontMode) => setSave((p) => ({ ...p, fontMode })), []);
  const setDifficulty = useCallback((difficulty: DifficultyMode) => setSave((p) => ({ ...p, difficulty })), []);
  const setReducedMotion = useCallback((reducedMotion: boolean) => setSave((p) => ({ ...p, reducedMotion })), []);
  const toggleZenMode = useCallback(() => setSave((p) => ({ ...p, zenMode: !p.zenMode })), []);
  const toggleFreeExplore = useCallback(() => setSave((p) => ({ ...p, freeExploreMode: !p.freeExploreMode })), []);
  const setActiveCostume = useCallback((activeCostumeId: string) => setSave((p) => ({ ...p, activeCostumeId })), []);

  const setAudioSettings = useCallback((soundEnabled: boolean, musicVolume: number, sfxVolume: number) => {
    setSave((prev) => ({ ...prev, soundEnabled, musicVolume, sfxVolume }));
  }, []);

  const recordWeakTopic = useCallback(
    (tag: string, label: string, subjectId: SubjectId, episodeId: string) => {
      const today = toLocalDateKey();
      setSave((prev) => {
        const cur = prev.weakTopics[tag];
        const nextWeak = {
          ...prev.weakTopics,
          [tag]: {
            tag,
            label,
            subjectId,
            episodeId,
            misses: (cur?.misses ?? 0) + 1,
            mastered: cur?.mastered ?? 0,
            lastMissedAt: today,
          },
        };
        return { ...prev, weakTopics: nextWeak };
      });
    },
    [],
  );

  const masterWeakTopic = useCallback((tag: string) => {
    const today = toLocalDateKey();
    setSave((prev) => {
      const cur = prev.weakTopics[tag];
      if (!cur) return prev;
      const nextWeak = {
        ...prev.weakTopics,
        [tag]: { ...cur, mastered: cur.mastered + 1 },
      };
      const dq =
        prev.dailyQuests.dateKey === today
          ? { ...prev.dailyQuests, weakCleared: prev.dailyQuests.weakCleared + 1 }
          : { dateKey: today, episodesDone: 0, weakCleared: 1, trapRunsDone: 0, claimedIds: [] };
      const updated = { ...prev, weakTopics: nextWeak, dailyQuests: dq };
      return { ...updated, unlockedTrophies: evaluateTrophies(updated) };
    });
  }, []);

  const completeEpisode = useCallback(
    ({
      episodeId,
      stars,
      scorePct,
      allyUnlocked,
      hardcore,
      completedReviewMilestone,
    }: {
      episodeId: string;
      subjectId: SubjectId;
      stars: number;
      scorePct: number;
      allyUnlocked?: CharacterId;
      hardcore?: boolean;
      completedReviewMilestone?: number;
    }) => {
      const today = toLocalDateKey();
      setSave((prev) => {
        const existing = prev.completedEpisodes[episodeId];
        const firstLearnedAt = existing?.firstLearnedAt ?? today;
        const completedReviews = completedReviewMilestone
          ? addUnique(existing?.completedReviews ?? [], completedReviewMilestone)
          : existing?.completedReviews ?? [];
        const nextDue = computeNextReviewDue(firstLearnedAt, completedReviews);

        const isFoundation = episodeId.startsWith('fnd-');
        // Dürüst ilerleme kuralı: Temel İnşa XP baskısı yapmaz; gerçek doğruluk yıldızına göre XP verir.
        const gainedXp = isFoundation
          ? 0
          : Math.round((stars * 45 + scorePct) * (hardcore ? 1.5 : 1) * (existing ? 0.35 : 1));

        const nextCompleted = {
          ...prev.completedEpisodes,
          [episodeId]: {
            stars: Math.max(existing?.stars ?? 0, stars),
            bestScore: Math.max(existing?.bestScore ?? 0, scorePct),
            firstLearnedAt,
            lastCompletedAt: today,
            completedReviews,
            nextReviewDue: nextDue?.dueDate,
            hardcoreCleared: Boolean(existing?.hardcoreCleared || hardcore),
          },
        };

        const dq =
          prev.dailyQuests.dateKey === today
            ? { ...prev.dailyQuests, episodesDone: prev.dailyQuests.episodesDone + 1 }
            : { dateKey: today, episodesDone: 1, weakCleared: 0, trapRunsDone: 0, claimedIds: [] };

        const updated: SaveState = {
          ...prev,
          xp: prev.xp + gainedXp,
          completedEpisodes: nextCompleted,
          unlockedAllies: addUnique(prev.unlockedAllies, allyUnlocked),
          dailyQuests: dq,
        };
        return { ...updated, unlockedTrophies: evaluateTrophies(updated) };
      });
    },
    [],
  );

  const recordExamResult = useCallback((record: Omit<ExamRecord, 'id' | 'date'>) => {
    const today = toLocalDateKey();
    setSave((prev) => {
      const entry: ExamRecord = {
        ...record,
        id: `exam-${Date.now()}`,
        date: today,
      };
      const xpGain = Math.max(0, Math.round(record.correct * 8));
      const updated: SaveState = {
        ...prev,
        xp: prev.xp + xpGain,
        examHistory: [entry, ...prev.examHistory].slice(0, 40),
      };
      return { ...updated, unlockedTrophies: evaluateTrophies(updated) };
    });
  }, []);

  const recordTrapHunterScore = useCallback((score: number) => {
    const today = toLocalDateKey();
    setSave((prev) => {
      const dq =
        prev.dailyQuests.dateKey === today
          ? { ...prev.dailyQuests, trapRunsDone: prev.dailyQuests.trapRunsDone + 1 }
          : { dateKey: today, episodesDone: 0, weakCleared: 0, trapRunsDone: 1, claimedIds: [] };
      const updated: SaveState = {
        ...prev,
        xp: prev.xp + Math.max(0, score * 6),
        trapHunterBestScore: Math.max(prev.trapHunterBestScore, score),
        dailyQuests: dq,
      };
      return { ...updated, unlockedTrophies: evaluateTrophies(updated) };
    });
  }, []);

  const unlockEasterEgg = useCallback((eggId: string): boolean => {
    let wasNew = false;
    setSave((prev) => {
      if (prev.unlockedEasterEggs.includes(eggId)) return prev;
      wasNew = true;
      const updated = {
        ...prev,
        unlockedEasterEggs: [...prev.unlockedEasterEggs, eggId],
      };
      return { ...updated, unlockedTrophies: evaluateTrophies(updated) };
    });
    return wasNew;
  }, []);

  const claimDailyQuest = useCallback((questId: string, rewardXp: number) => {
    setSave((prev) => {
      if (prev.dailyQuests.claimedIds.includes(questId)) return prev;
      return {
        ...prev,
        xp: prev.xp + rewardXp,
        dailyQuests: {
          ...prev.dailyQuests,
          claimedIds: [...prev.dailyQuests.claimedIds, questId],
        },
      };
    });
  }, []);

  const importSaveJson = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      const norm = normalizeSave(parsed);
      setSave(norm);
      return true;
    } catch {
      return false;
    }
  }, []);

  const exportSaveJson = useCallback(() => JSON.stringify(save, null, 2), [save]);

  const resetProgress = useCallback(() => {
    setSave((prev) => resetProgressPreservingPrefs(prev));
  }, []);

  return (
    <GameContext.Provider
      value={{
        save,
        setPlayerName,
        setTargetGoal,
        setTheme,
        setFontMode,
        setDifficulty,
        setReducedMotion,
        toggleZenMode,
        toggleFreeExplore,
        setActiveCostume,
        setAudioSettings,
        recordWeakTopic,
        masterWeakTopic,
        completeEpisode,
        recordExamResult,
        recordTrapHunterScore,
        unlockEasterEgg,
        claimDailyQuest,
        importSaveJson,
        exportSaveJson,
        resetProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
