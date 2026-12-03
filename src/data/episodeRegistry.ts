import type { EpisodeData, EpisodeMeta, SubjectId } from '../types/game';
import { FOUNDATION_EPISODES } from './subjects/foundations';

type SubjectLoader = () => Promise<EpisodeData[]>;

const SUBJECT_LOADERS: Partial<Record<SubjectId, SubjectLoader>> = {
  'temel-insa': async () => FOUNDATION_EPISODES,
  'tyt-turkce': async () => (await import('./subjects/tyt-turkce')).TYT_TURKCE_EPISODES,
  'tyt-matematik': async () => (await import('./subjects/tyt-matematik')).TYT_MATEMATIK_EPISODES,
  'tyt-geometri': async () => (await import('./subjects/tyt-geometri')).TYT_GEOMETRI_EPISODES,
  'tyt-fizik': async () => (await import('./subjects/tyt-fizik')).TYT_FIZIK_EPISODES,
  'tyt-kimya': async () => (await import('./subjects/tyt-kimya')).TYT_KIMYA_EPISODES,
  'tyt-biyoloji': async () => (await import('./subjects/tyt-biyoloji')).TYT_BIYOLOJI_EPISODES,
  'tyt-tarih': async () => (await import('./subjects/tyt-tarih')).TYT_TARIH_EPISODES,
  'tyt-cografya': async () => (await import('./subjects/tyt-cografya')).TYT_COGRAFYA_EPISODES,
  'tyt-felsefe': async () => (await import('./subjects/tyt-felsefe')).TYT_FELSEFE_EPISODES,
  'tyt-din': async () => (await import('./subjects/tyt-din')).TYT_DIN_EPISODES,
  'ayt-matematik': async () => (await import('./subjects/ayt-matematik')).AYT_MATEMATIK_EPISODES,
  'ayt-geometri': async () => (await import('./subjects/ayt-geometri')).AYT_GEOMETRI_EPISODES,
  'ayt-fizik': async () => (await import('./subjects/ayt-fizik')).AYT_FIZIK_EPISODES,
  'ayt-kimya': async () => (await import('./subjects/ayt-kimya')).AYT_KIMYA_EPISODES,
  'ayt-biyoloji': async () => (await import('./subjects/ayt-biyoloji')).AYT_BIYOLOJI_EPISODES,
  'capraz-kaos': async () => (await import('./subjects/capraz-kaos')).CAPRAZ_KAOS_EPISODES,
};

const loadedCache = new Map<SubjectId, EpisodeData[]>();
loadedCache.set('temel-insa', FOUNDATION_EPISODES);

function toMeta(ep: EpisodeData): EpisodeMeta {
  return {
    id: ep.id,
    order: ep.order,
    code: ep.code,
    subjectId: ep.subjectId,
    examTrack: ep.examTrack,
    unitTitle: ep.unitTitle,
    curriculumTitle: ep.curriculumTitle,
    coveredTopicIds: ep.coveredTopicIds,
    absurdTitle: ep.absurdTitle,
    shortHook: ep.shortHook,
    sceneBg: ep.sceneBg,
    senseiId: ep.senseiId,
    isWorldBoss: ep.boss.isWorldBoss,
    plotTwist: ep.plotTwist,
    playable: true,
  };
}

export const PLAYABLE_SUBJECT_IDS: SubjectId[] = Object.keys(SUBJECT_LOADERS) as SubjectId[];

export async function loadSubjectEpisodes(subjectId: SubjectId): Promise<EpisodeData[]> {
  const cached = loadedCache.get(subjectId);
  if (cached) return cached;
  const loader = SUBJECT_LOADERS[subjectId];
  if (!loader) return [];
  const data = await loader();
  loadedCache.set(subjectId, data);
  return data;
}

export async function loadAllPlayableEpisodes(): Promise<EpisodeData[]> {
  const chunks = await Promise.all(PLAYABLE_SUBJECT_IDS.map((sid) => loadSubjectEpisodes(sid)));
  return chunks.flat().sort((a, b) => a.order - b.order);
}

export async function loadEpisodeById(episodeId: string): Promise<EpisodeData | undefined> {
  for (const list of loadedCache.values()) {
    const found = list.find((e) => e.id === episodeId);
    if (found) return found;
  }
  const all = await loadAllPlayableEpisodes();
  return all.find((e) => e.id === episodeId);
}

export function getSyncEpisodeMetas(): EpisodeMeta[] {
  const out: EpisodeMeta[] = [];
  for (const list of loadedCache.values()) {
    for (const ep of list) out.push(toMeta(ep));
  }
  return out.sort((a, b) => a.order - b.order);
}

export async function getAllPlayableMetas(): Promise<EpisodeMeta[]> {
  const all = await loadAllPlayableEpisodes();
  return all.map(toMeta);
}
