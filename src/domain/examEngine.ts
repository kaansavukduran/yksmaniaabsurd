import { SUBJECT_WORLD_BY_ID, SUBJECT_WORLDS } from '../data/cast';
import type { EpisodeData, ExamRecord, OsymQuestion, SaveState, SubjectId } from '../types/game';
import { calculateNet, getPendingWeakTopics } from './scheduler';

export interface BlueprintSlot {
  subjectId: SubjectId;
  count: number;
}

/** Gerçek ÖSYM TYT 120 Soru Dağılımı (165 dakika) */
export const TYT_BLUEPRINT: BlueprintSlot[] = [
  { subjectId: 'tyt-turkce', count: 40 },
  { subjectId: 'tyt-tarih', count: 5 },
  { subjectId: 'tyt-cografya', count: 5 },
  { subjectId: 'tyt-felsefe', count: 5 },
  { subjectId: 'tyt-din', count: 5 },
  { subjectId: 'tyt-matematik', count: 30 },
  { subjectId: 'tyt-geometri', count: 10 },
  { subjectId: 'tyt-fizik', count: 7 },
  { subjectId: 'tyt-kimya', count: 7 },
  { subjectId: 'tyt-biyoloji', count: 6 },
];

/** Gerçek ÖSYM AYT Sayısal 80 Soru Dağılımı (180 dakika) */
export const AYT_SAY_BLUEPRINT: BlueprintSlot[] = [
  { subjectId: 'ayt-matematik', count: 30 },
  { subjectId: 'ayt-geometri', count: 10 },
  { subjectId: 'ayt-fizik', count: 14 },
  { subjectId: 'ayt-kimya', count: 13 },
  { subjectId: 'ayt-biyoloji', count: 13 },
];

export const SMART_PRESETS: Record<15 | 30 | 60, { minutes: 15 | 30 | 60; count: number; label: string }> = {
  15: { minutes: 15, count: 10, label: '15 dk Hızlı Odak (10 Soru)' },
  30: { minutes: 30, count: 20, label: '30 dk Dengeli Seans (20 Soru)' },
  60: { minutes: 60, count: 40, label: '60 dk Derin Maraton (40 Soru)' },
};

export interface BuiltExamPaper {
  mode: ExamRecord['mode'];
  title: string;
  subjectId?: SubjectId;
  timeLimitSec: number;
  questions: OsymQuestion[];
  episodeByQuestionId: Record<string, string>;
}

function seededShuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildExamPaper(params: {
  mode: ExamRecord['mode'];
  episodes: EpisodeData[];
  save: SaveState;
  subjectId?: SubjectId;
  smartMinutes?: 15 | 30 | 60;
  rng?: () => number;
}): BuiltExamPaper {
  const { mode, episodes, save, subjectId, smartMinutes = 15, rng = Math.random } = params;

  const episodeByQuestionId: Record<string, string> = {};
  const allQuestions: OsymQuestion[] = [];
  for (const ep of episodes) {
    for (const q of ep.osymQuestions) {
      allQuestions.push(q);
      episodeByQuestionId[q.id] = ep.id;
    }
  }

  const pickFromBlueprint = (blueprint: BlueprintSlot[], targetTotal: number, fallbackPrefix: 'tyt-' | 'ayt-'): OsymQuestion[] => {
    const chosen: OsymQuestion[] = [];
    const usedIds = new Set<string>();

    for (const slot of blueprint) {
      const pool = seededShuffle(
        allQuestions.filter((q) => q.subjectId === slot.subjectId && !usedIds.has(q.id)),
        rng,
      );
      const picked = pool.slice(0, slot.count);
      for (const q of picked) {
        chosen.push(q);
        usedIds.add(q.id);
      }
    }

    // If any single subject bank had fewer unique questions than its blueprint slot, top up cleanly
    // from remaining unused questions in the same exam track so total equals targetTotal with ZERO duplicates.
    if (chosen.length < targetTotal) {
      const remaining = seededShuffle(
        allQuestions.filter((q) => q.subjectId.startsWith(fallbackPrefix) && !usedIds.has(q.id)),
        rng,
      );
      for (const q of remaining) {
        if (chosen.length >= targetTotal) break;
        chosen.push(q);
        usedIds.add(q.id);
      }
    }

    // Keep authentic ÖSYM section ordering
    const orderIdx = new Map(blueprint.map((b, i) => [b.subjectId, i]));
    return chosen.sort((a, b) => (orderIdx.get(a.subjectId) ?? 99) - (orderIdx.get(b.subjectId) ?? 99));
  };

  if (mode === 'TYT_FULL') {
    return {
      mode,
      title: '🏝️ Tam TYT Denemesi (120 Soru • 165 dk)',
      timeLimitSec: 165 * 60,
      questions: pickFromBlueprint(TYT_BLUEPRINT, 120, 'tyt-'),
      episodeByQuestionId,
    };
  }

  if (mode === 'AYT_SAY_FULL') {
    return {
      mode,
      title: '🗼 Tam AYT Sayısal Denemesi (80 Soru • 180 dk)',
      timeLimitSec: 180 * 60,
      questions: pickFromBlueprint(AYT_SAY_BLUEPRINT, 80, 'ayt-'),
      episodeByQuestionId,
    };
  }

  if (mode === 'BRANCH' && subjectId) {
    const world = SUBJECT_WORLD_BY_ID.get(subjectId);
    const pool = seededShuffle(allQuestions.filter((q) => q.subjectId === subjectId), rng);
    const count = Math.min(20, pool.length);
    return {
      mode,
      subjectId,
      title: `${world?.emoji ?? '🎯'} ${world?.name ?? subjectId} Branş Denemesi (${count} Soru)`,
      timeLimitSec: Math.max(10, count * 90),
      questions: pool.slice(0, count),
      episodeByQuestionId,
    };
  }

  if (mode === 'WEAK') {
    const pendingTags = new Set(getPendingWeakTopics(save.weakTopics).map((w) => w.tag));
    const weakPool = seededShuffle(allQuestions.filter((q) => pendingTags.has(q.conceptTag)), rng);
    const used = new Set(weakPool.map((q) => q.id));
    const filler = seededShuffle(allQuestions.filter((q) => !used.has(q.id)), rng);
    const combined = [...weakPool, ...filler].slice(0, Math.min(12, allQuestions.length));
    return {
      mode,
      title: '🧹 Mutant Pusu — Zayıf Konu Temizliği (12 Soru)',
      timeLimitSec: 15 * 60,
      questions: combined,
      episodeByQuestionId,
    };
  }

  if (mode === 'RESCUE') {
    const pool = seededShuffle(allQuestions, rng).slice(0, Math.min(5, allQuestions.length));
    return {
      mode,
      title: '🩹 5 Dakika Kurtarma Seansı (5 Soru)',
      timeLimitSec: 5 * 60,
      questions: pool,
      episodeByQuestionId,
    };
  }

  // SMART session (15 / 30 / 60 min): prioritizes pending weak topics first, then balances TYT + AYT!
  const preset = SMART_PRESETS[smartMinutes] ?? SMART_PRESETS[15];
  const pendingTags = new Set(getPendingWeakTopics(save.weakTopics).map((w) => w.tag));
  const weakFirst = seededShuffle(allQuestions.filter((q) => pendingTags.has(q.conceptTag)), rng).slice(
    0,
    Math.ceil(preset.count * 0.4),
  );
  const used = new Set(weakFirst.map((q) => q.id));
  const rest = seededShuffle(
    allQuestions.filter((q) => !used.has(q.id) && q.subjectId !== 'temel-insa'),
    rng,
  );
  const picked = [...weakFirst, ...rest].slice(0, Math.min(preset.count, allQuestions.length));
  return {
    mode: 'SMART',
    title: `⚡ Akıllı Oturum — ${preset.label}`,
    timeLimitSec: preset.minutes * 60,
    questions: picked,
    episodeByQuestionId,
  };
}

export interface SubjectBreakdownRow {
  subjectId: SubjectId;
  label: string;
  emoji: string;
  total: number;
  correct: number;
  wrong: number;
  empty: number;
  net: number;
}

export function computeSubjectBreakdown(
  questions: OsymQuestion[],
  answers: Record<number, number>,
): SubjectBreakdownRow[] {
  const map = new Map<SubjectId, SubjectBreakdownRow>();

  questions.forEach((q, idx) => {
    let row = map.get(q.subjectId);
    if (!row) {
      const world = SUBJECT_WORLD_BY_ID.get(q.subjectId);
      row = {
        subjectId: q.subjectId,
        label: world?.name ?? q.subjectId,
        emoji: world?.emoji ?? '📘',
        total: 0,
        correct: 0,
        wrong: 0,
        empty: 0,
        net: 0,
      };
      map.set(q.subjectId, row);
    }
    row.total += 1;
    const ans = answers[idx];
    if (ans === undefined) row.empty += 1;
    else if (ans === q.correctIndex) row.correct += 1;
    else row.wrong += 1;
  });

  for (const row of map.values()) {
    row.net = calculateNet(row.correct, row.wrong);
  }
  return Array.from(map.values());
}

export interface SubjectReadinessItem {
  subjectId: SubjectId;
  name: string;
  emoji: string;
  examTrack: 'FOUNDATION' | 'TYT' | 'AYT' | 'CROSS';
  doneEps: number;
  totalEps: number;
  pct: number;
  weakCount: number;
}

export interface ExamReadinessSummary {
  overallPct: number;
  tytPct: number;
  aytPct: number;
  foundationsPct: number;
  totalDoneEps: number;
  totalPlannedEps: number;
  perSubject: SubjectReadinessItem[];
}

export function computeExamReadiness(save: SaveState): ExamReadinessSummary {
  const completedKeys = Object.keys(save.completedEpisodes);
  const pendingWeak = getPendingWeakTopics(save.weakTopics);

  const perSubject: SubjectReadinessItem[] = SUBJECT_WORLDS.map((w) => {
    const prefix = w.id === 'temel-insa' ? 'fnd-' : `${w.id}-`;
    const doneEps = completedKeys.filter((id) => id.startsWith(prefix)).length;
    const pct = Math.min(100, Math.round((doneEps / Math.max(1, w.plannedEpisodes)) * 100));
    const weakCount = pendingWeak.filter((wt) => wt.subjectId === w.id).length;
    return {
      subjectId: w.id,
      name: w.name,
      emoji: w.emoji,
      examTrack: w.examTrack,
      doneEps,
      totalEps: w.plannedEpisodes,
      pct,
      weakCount,
    };
  });

  const sumPct = (track: 'FOUNDATION' | 'TYT' | 'AYT') => {
    const list = perSubject.filter((s) => s.examTrack === track);
    const done = list.reduce((a, b) => a + b.doneEps, 0);
    const tot = list.reduce((a, b) => a + b.totalEps, 0);
    return Math.min(100, Math.round((done / Math.max(1, tot)) * 100));
  };

  const totalDoneEps = perSubject.reduce((a, b) => a + b.doneEps, 0);
  const totalPlannedEps = perSubject.reduce((a, b) => a + b.totalEps, 0);

  return {
    overallPct: Math.min(100, Math.round((totalDoneEps / Math.max(1, totalPlannedEps)) * 100)),
    tytPct: sumPct('TYT'),
    aytPct: sumPct('AYT'),
    foundationsPct: sumPct('FOUNDATION'),
    totalDoneEps,
    totalPlannedEps,
    perSubject,
  };
}
