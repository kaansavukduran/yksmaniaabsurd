import { describe, expect, it } from 'vitest';
import { SUBJECT_WORLDS } from '../data/cast';
import { loadAllPlayableEpisodes } from '../data/episodeRegistry';
import {
  AYT_SAY_BLUEPRINT,
  buildExamPaper,
  computeExamReadiness,
  computeSubjectBreakdown,
} from '../domain/examEngine';
import { createDefaultSave } from '../domain/storage';

function makeDeterministicRng(seed = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('ÖSYM Sınav Motoru (TYT 120 / AYT Sayısal 80 / Branş / Akıllı Oturum / Termometre)', () => {
  it('Tam TYT Denemesi tekrarsız 120 özgün TYT sorusu ve 165 dakika süre ile üretilir', async () => {
    const episodes = await loadAllPlayableEpisodes();
    const save = createDefaultSave();
    const paper = buildExamPaper({ mode: 'TYT_FULL', episodes, save, rng: makeDeterministicRng(1) });

    expect(paper.questions.length).toBe(120);
    expect(paper.timeLimitSec).toBe(165 * 60);
    expect(new Set(paper.questions.map((q) => q.id)).size).toBe(120);
    expect(paper.questions.every((q) => q.subjectId.startsWith('tyt-'))).toBe(true);
    // Authentic ÖSYM section start: Türkçe first, Biyoloji last
    expect(paper.questions[0].subjectId).toBe('tyt-turkce');
    expect(paper.questions[paper.questions.length - 1].subjectId).toBe('tyt-biyoloji');
  });

  it('Tam AYT Sayısal Denemesi birebir 30 Mat + 10 Geo + 14 Fiz + 13 Kim + 13 Biy = 80 soru ve 180 dk üretir', async () => {
    const episodes = await loadAllPlayableEpisodes();
    const save = createDefaultSave();
    const paper = buildExamPaper({ mode: 'AYT_SAY_FULL', episodes, save, rng: makeDeterministicRng(2) });

    expect(paper.questions.length).toBe(80);
    expect(paper.timeLimitSec).toBe(180 * 60);
    expect(new Set(paper.questions.map((q) => q.id)).size).toBe(80);

    for (const slot of AYT_SAY_BLUEPRINT) {
      const count = paper.questions.filter((q) => q.subjectId === slot.subjectId).length;
      expect(count, `AYT slot ${slot.subjectId}`).toBe(slot.count);
    }
  });

  it('15 ÖSYM dersinin tamamı için Branş Denemesi ve 15/30/60 dk Akıllı Oturumlar üretilir', async () => {
    const episodes = await loadAllPlayableEpisodes();
    const save = createDefaultSave();

    const mainSubjects = SUBJECT_WORLDS.filter((w) => w.examTrack === 'TYT' || w.examTrack === 'AYT');
    expect(mainSubjects.length).toBe(15);

    for (const w of mainSubjects) {
      const p = buildExamPaper({ mode: 'BRANCH', subjectId: w.id, episodes, save, rng: makeDeterministicRng(3) });
      expect(p.questions.length, `Branch ${w.id}`).toBeGreaterThanOrEqual(15);
      expect(p.questions.every((q) => q.subjectId === w.id)).toBe(true);
    }

    const s15 = buildExamPaper({ mode: 'SMART', smartMinutes: 15, episodes, save, rng: makeDeterministicRng(4) });
    const s30 = buildExamPaper({ mode: 'SMART', smartMinutes: 30, episodes, save, rng: makeDeterministicRng(5) });
    const s60 = buildExamPaper({ mode: 'SMART', smartMinutes: 60, episodes, save, rng: makeDeterministicRng(6) });
    expect(s15.questions.length).toBe(10);
    expect(s30.questions.length).toBe(20);
    expect(s60.questions.length).toBe(40);
  });

  it('Ders bazlı Net dökümü (D - Y/4) ve 15-Ders Hazırlık Termometresi doğru hesaplanır', async () => {
    const episodes = await loadAllPlayableEpisodes();
    const save = createDefaultSave();
    const paper = buildExamPaper({ mode: 'AYT_SAY_FULL', episodes, save, rng: makeDeterministicRng(7) });

    // Answer first 8 questions: 6 correct, 2 wrong -> 6 - 0.5 = 5.5 net
    const answers: Record<number, number> = {};
    for (let i = 0; i < 6; i++) answers[i] = paper.questions[i].correctIndex;
    for (let i = 6; i < 8; i++) answers[i] = (paper.questions[i].correctIndex + 1) % 5;

    const rows = computeSubjectBreakdown(paper.questions, answers);
    const matRow = rows.find((r) => r.subjectId === 'ayt-matematik');
    expect(matRow?.correct).toBe(6);
    expect(matRow?.wrong).toBe(2);
    expect(matRow?.net).toBe(5.5);

    const saveWithProgress = {
      ...save,
      completedEpisodes: {
        'fnd-01': { stars: 3, bestScore: 100, firstLearnedAt: '2026-12-01', lastCompletedAt: '2026-12-01', completedReviews: [] },
        'tyt-fizik-01': { stars: 3, bestScore: 100, firstLearnedAt: '2026-12-01', lastCompletedAt: '2026-12-01', completedReviews: [] },
      },
    };
    const readiness = computeExamReadiness(saveWithProgress);
    expect(readiness.foundationsPct).toBe(10);
    expect(readiness.totalDoneEps).toBe(2);
    expect(readiness.totalPlannedEps).toBe(181);
  });
});
