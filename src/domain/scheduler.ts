import type { EpisodeProgress, SaveState, SubjectId, WeakTopicRecord } from '../types/game';

/**
 * Bilimsel 1 / 3 / 7 / 21. gün Aralıklı Tekrar (Spaced Repetition) Motoru.
 * Öğrenme günü 1. gündür; tekrarlar +2 (3. gün), +6 (7. gün) ve +20 (21. gün) aralıklarla açılır.
 */
export const REVIEW_MILESTONES = [3, 7, 21] as const;

export function toLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  return toLocalDateKey(dt);
}

export function daysBetween(fromKey: string, toKey: string): number {
  const [y1, m1, d1] = fromKey.split('-').map(Number);
  const [y2, m2, d2] = toKey.split('-').map(Number);
  const a = new Date(y1, (m1 || 1) - 1, d1 || 1).getTime();
  const b = new Date(y2, (m2 || 1) - 1, d2 || 1).getTime();
  return Math.round((b - a) / 86_400_000);
}

export function computeNextReviewDue(
  firstLearnedAt: string,
  completedReviews: number[],
): { milestoneDay: number; dueDate: string } | null {
  for (const milestone of REVIEW_MILESTONES) {
    if (!completedReviews.includes(milestone)) {
      const offsetDays = milestone - 1; // Day 1 -> +2 (Day 3), +6 (Day 7), +20 (Day 21)
      return {
        milestoneDay: milestone,
        dueDate: addDaysToDateKey(firstLearnedAt.slice(0, 10), offsetDays),
      };
    }
  }
  return null;
}

export interface DueReviewItem {
  episodeId: string;
  milestoneDay: number;
  dueDate: string;
  overdueDays: number;
}

export function getDueReviews(
  completedEpisodes: Record<string, EpisodeProgress>,
  todayKey = toLocalDateKey(),
): DueReviewItem[] {
  const due: DueReviewItem[] = [];
  for (const [episodeId, prog] of Object.entries(completedEpisodes)) {
    const next = computeNextReviewDue(prog.firstLearnedAt, prog.completedReviews || []);
    if (!next) continue;
    const diff = daysBetween(next.dueDate, todayKey);
    if (diff >= 0) {
      due.push({
        episodeId,
        milestoneDay: next.milestoneDay,
        dueDate: next.dueDate,
        overdueDays: diff,
      });
    }
  }
  return due.sort((a, b) => b.overdueDays - a.overdueDays || a.milestoneDay - b.milestoneDay);
}

export function getPendingWeakTopics(weakTopics: Record<string, WeakTopicRecord>): WeakTopicRecord[] {
  return Object.values(weakTopics)
    .filter((w) => w.misses > w.mastered)
    .sort((a, b) => b.misses - b.mastered - (a.misses - a.mastered));
}

export function calculateNet(correct: number, wrong: number): number {
  return Math.round((correct - wrong / 4) * 100) / 100;
}

export interface NetCompassTarget {
  subjectId: SubjectId;
  episodeId: string;
  label: string;
  pendingGap: number;
  estimatedNetGain: number;
}

export function computePlusFiveNetCompass(save: SaveState): NetCompassTarget[] {
  const pending = getPendingWeakTopics(save.weakTopics);
  return pending.slice(0, 3).map((w) => {
    const gap = Math.max(1, w.misses - w.mastered);
    return {
      subjectId: w.subjectId,
      episodeId: w.episodeId,
      label: w.label,
      pendingGap: gap,
      estimatedNetGain: Math.min(2.25, Math.round((0.75 + gap * 0.5) * 100) / 100),
    };
  });
}
