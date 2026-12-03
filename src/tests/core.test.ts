import { describe, expect, it } from 'vitest';
import { SUBJECT_WORLDS, TROPHIES } from '../data/cast';
import { loadAllPlayableEpisodes, PLAYABLE_SUBJECT_IDS } from '../data/episodeRegistry';
import { FOUNDATION_TOPICS, OSYM_TOPICS } from '../data/osymCatalog';
import spriteAtlas from '../data/spriteAtlas.json';
import { calculateNet, computeNextReviewDue, getDueReviews } from '../domain/scheduler';
import { createDefaultSave, normalizeSave, resetProgressPreservingPrefs } from '../domain/storage';

describe('ÖSYM Mania: Absürd Akademi — Çekirdek & Müfredat Bütünlüğü', () => {
  it('510 kanonik ÖSYM alt konusu ve 25 Temel İnşa ön dersi eksiksiz kayıtlıdır', () => {
    expect(OSYM_TOPICS.length).toBe(510);
    expect(FOUNDATION_TOPICS.length).toBe(25);
    const uniqueIds = new Set(OSYM_TOPICS.map((t) => t.id));
    expect(uniqueIds.size).toBe(510);
    expect(SUBJECT_WORLDS.length).toBe(17);
    expect(TROPHIES.length).toBeGreaterThanOrEqual(35);
  });

  it('10 kalibreli 4×2 sprite sheet her karede geçerli piksel kapsama ve ayak tabanına sahiptir', () => {
    const entries = Object.entries(spriteAtlas);
    expect(entries.length).toBe(10);
    for (const [name, sheet] of entries) {
      expect(sheet.cols, `${name} cols`).toBe(4);
      expect(sheet.rows, `${name} rows`).toBe(2);
      expect(sheet.frames.length, `${name} frame count`).toBe(8);
      for (const fr of sheet.frames) {
        expect(fr.coverage, `${name} frame ${fr.index}`).toBeGreaterThan(0.1);
        expect(fr.baselineY).toBeCloseTo(0.94, 2);
      }
    }
  });

  it('Tüm oynanabilir dersler kendi ÖSYM alt konularının %100 ünü ve geçerli soru/boss yapısını kapsar', async () => {
    const eps = await loadAllPlayableEpisodes();
    expect(eps.length).toBeGreaterThanOrEqual(165);

    const seenIds = new Set<string>();
    const coveredBySubject = new Map<string, Set<string>>();

    for (const ep of eps) {
      expect(seenIds.has(ep.id), `Duplicate episode id: ${ep.id}`).toBe(false);
      seenIds.add(ep.id);

      expect(ep.storyIntro.length, `${ep.id} intro`).toBeGreaterThanOrEqual(1);
      expect(ep.dojoCards.length, `${ep.id} dojoCards`).toBeGreaterThanOrEqual(1);
      expect(ep.boss.attacks.length, `${ep.id} boss attacks`).toBeGreaterThanOrEqual(3);
      expect(ep.osymQuestions.length, `${ep.id} osymQuestions`).toBeGreaterThanOrEqual(3);
      expect(ep.storyOutro.length, `${ep.id} outro`).toBeGreaterThanOrEqual(1);

      for (const atk of ep.boss.attacks) {
        expect(atk.options.length).toBeGreaterThanOrEqual(4);
        expect(atk.correctIndex).toBeGreaterThanOrEqual(0);
        expect(atk.correctIndex).toBeLessThan(atk.options.length);
      }

      for (const q of ep.osymQuestions) {
        expect(q.options.length, `${q.id} 5 options`).toBe(5);
        expect(new Set(q.options).size, `${q.id} unique options`).toBe(5);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(5);
        expect(q.solutionSteps.length).toBeGreaterThanOrEqual(1);
      }

      if (!coveredBySubject.has(ep.subjectId)) {
        coveredBySubject.set(ep.subjectId, new Set());
      }
      const bucket = coveredBySubject.get(ep.subjectId)!;
      ep.coveredTopicIds.forEach((id) => bucket.add(id));
    }

    // Bölge 0: 25/25 Temel İnşa ön dersi %100 kapsanmalı
    const fndBucket = coveredBySubject.get('temel-insa') ?? new Set();
    for (const f of FOUNDATION_TOPICS) {
      expect(fndBucket.has(f.id), `Missing foundation topic ${f.id}`).toBe(true);
    }

    // Açık olan her ÖSYM dersi kendi kanonik alt konularının %100'ünü kapsamalı!
    for (const sid of PLAYABLE_SUBJECT_IDS) {
      if (sid === 'temel-insa' || sid === 'capraz-kaos') continue;
      const expected = OSYM_TOPICS.filter((t) => t.subjectId === sid);
      const actual = coveredBySubject.get(sid) ?? new Set();
      for (const t of expected) {
        expect(actual.has(t.id), `Missing OSYM topic ${t.id} (${t.title}) in ${sid}`).toBe(true);
      }
    }
  });

  it('1 / 3 / 7 / 21 Aralıklı Tekrar ve Net = Doğru - Yanlış / 4 formülü doğru çalışır', () => {
    expect(calculateNet(40, 0)).toBe(40);
    expect(calculateNet(30, 8)).toBe(28);
    expect(calculateNet(10, 5)).toBe(8.75);

    expect(computeNextReviewDue('2026-11-01', [])).toEqual({ milestoneDay: 3, dueDate: '2026-11-03' });
    expect(computeNextReviewDue('2026-11-01', [3])).toEqual({ milestoneDay: 7, dueDate: '2026-11-07' });
    expect(computeNextReviewDue('2026-11-01', [3, 7])).toEqual({ milestoneDay: 21, dueDate: '2026-11-21' });
    expect(computeNextReviewDue('2026-11-01', [3, 7, 21])).toBeNull();

    const due = getDueReviews(
      {
        'fnd-01': {
          stars: 3,
          bestScore: 100,
          firstLearnedAt: '2026-11-01',
          lastCompletedAt: '2026-11-01',
          completedReviews: [],
        },
      },
      '2026-11-05',
    );
    expect(due.length).toBe(1);
    expect(due[0].milestoneDay).toBe(3);
  });

  it('Kayıt normalizasyonu ve ayarları koruyan sıfırlama güvenli çalışır', () => {
    const def = createDefaultSave();
    const modified = {
      ...def,
      playerName: 'Kaan',
      theme: 'matrix' as const,
      xp: 999,
      completedEpisodes: {
        'fnd-01': { stars: 3, bestScore: 100, firstLearnedAt: '2026-11-01', lastCompletedAt: '2026-11-01', completedReviews: [] },
      },
    };
    const reset = resetProgressPreservingPrefs(modified);
    expect(reset.playerName).toBe('Kaan');
    expect(reset.theme).toBe('matrix');
    expect(reset.xp).toBe(0);
    expect(Object.keys(reset.completedEpisodes).length).toBe(0);
    expect(normalizeSave(null).schemaVersion).toBe(def.schemaVersion);
  });
});
