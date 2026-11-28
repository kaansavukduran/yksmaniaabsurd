import type {
  BossAttack,
  CharacterId,
  DialogueLine,
  DojoCard,
  DojoVisualSpec,
  EpisodeData,
  ExamTrack,
  MiniGameConfig,
  OsymQuestion,
  SceneBgId,
  SpriteId,
  SubjectId,
  TrapStatement,
} from '../types/game';

export interface CompactDojoInput {
  title: string;
  senseiQuote: string;
  analogyHook: string;
  conceptSummary: string;
  goldenFormula: string;
  exampleQ: string;
  exampleSteps: string[];
  exampleAns: string;
  osymTrap: string;
  visual: DojoVisualSpec;
  checkQ: string;
  checkOpts: string[];
  checkIdx: number;
  checkHint: string;
}

export interface CompactQuestionInput {
  tag: string;
  topic: string;
  diff?: 'temel' | 'orta' | 'osym';
  stem: string;
  statements?: string[];
  end?: string;
  options: [string, string, string, string, string];
  correct: number;
  hint: string;
  method: string;
  steps: string[];
  distractor: string;
}

export interface CompactBossAttackInput {
  name: string;
  line: string;
  q: string;
  opts: [string, string, string, string];
  correct: number;
  tag: string;
  fix: string;
  counter: string;
}

export interface CompactEpisodeInput {
  id: string;
  order: number;
  code: string;
  subjectId: SubjectId;
  examTrack: ExamTrack;
  unitTitle: string;
  curriculumTitle: string;
  coveredTopicIds: string[];
  absurdTitle: string;
  shortHook: string;
  sceneBg: SceneBgId;
  senseiId: SpriteId;
  allyUnlocked?: CharacterId;
  easterEggId?: string;
  plotTwist?: 1 | 2 | 3 | 4 | 5;
  intro: DialogueLine[];
  dojo: CompactDojoInput[];
  miniGame: MiniGameConfig;
  boss: {
    id: string;
    name: string;
    title: string;
    spriteId?: SpriteId;
    accentColor: string;
    maxHp?: number;
    introQuote: string;
    defeatQuote: string;
    isWorldBoss?: boolean;
    isAdaptiveFinal?: boolean;
    attacks: CompactBossAttackInput[];
  };
  questions: CompactQuestionInput[];
  outro: DialogueLine[];
  goldenRules: string[];
  osymTraps: string[];
  keyTerms: [string, string][];
  gazetteHeadline: string;
  traps?: [string, boolean, string][];
}

export function buildEpisode(inp: CompactEpisodeInput): EpisodeData {
  const dojoCards: DojoCard[] = inp.dojo.map((d, i) => ({
    id: `${inp.id}_c${i + 1}`,
    title: d.title,
    senseiId: inp.senseiId,
    senseiQuote: d.senseiQuote,
    analogyHook: d.analogyHook,
    conceptSummary: d.conceptSummary,
    goldenFormula: d.goldenFormula,
    workedExample: {
      question: d.exampleQ,
      steps: d.exampleSteps,
      answer: d.exampleAns,
    },
    osymTrap: d.osymTrap,
    visual: d.visual,
    microCheck: {
      question: d.checkQ,
      options: d.checkOpts,
      correctIndex: d.checkIdx,
      hint: d.checkHint,
    },
  }));

  const attacks: BossAttack[] = inp.boss.attacks.map((a, i) => ({
    id: `${inp.id}_b${i + 1}`,
    attackName: a.name,
    bossLine: a.line,
    question: a.q,
    options: [...a.opts],
    correctIndex: a.correct,
    conceptTag: a.tag,
    senseiCorrection: a.fix,
    counterLine: a.counter,
  }));

  const osymQuestions: OsymQuestion[] = inp.questions.map((q, i) => ({
    id: `${inp.id}_q${i + 1}`,
    subjectId: inp.subjectId,
    conceptTag: q.tag,
    topicLabel: q.topic,
    difficulty: q.diff ?? (i === 0 ? 'temel' : i === 1 ? 'orta' : 'osym'),
    stem: q.stem,
    statements: q.statements,
    questionEnd: q.end,
    options: [...q.options],
    correctIndex: q.correct,
    hint: q.hint,
    methodMap: q.method,
    solutionSteps: q.steps,
    distractorAnalysis: q.distractor,
  }));

  const traps: TrapStatement[] | undefined = inp.traps?.map(([statement, isTrap, explanation], i) => ({
    id: `trap_${inp.id}_${i + 1}`,
    subjectId: inp.subjectId,
    statement,
    isTrap,
    explanation,
  }));

  return {
    id: inp.id,
    order: inp.order,
    code: inp.code,
    subjectId: inp.subjectId,
    examTrack: inp.examTrack,
    unitTitle: inp.unitTitle,
    curriculumTitle: inp.curriculumTitle,
    coveredTopicIds: inp.coveredTopicIds,
    absurdTitle: inp.absurdTitle,
    shortHook: inp.shortHook,
    sceneBg: inp.sceneBg,
    senseiId: inp.senseiId,
    allyUnlocked: inp.allyUnlocked,
    easterEggId: inp.easterEggId,
    plotTwist: inp.plotTwist,
    storyIntro: inp.intro,
    dojoCards,
    miniGame: inp.miniGame,
    boss: {
      id: inp.boss.id,
      name: inp.boss.name,
      title: inp.boss.title,
      spriteId: inp.boss.spriteId,
      artId: inp.boss.id,
      accentColor: inp.boss.accentColor,
      maxHp: inp.boss.maxHp ?? (inp.boss.isWorldBoss ? 120 : 90),
      introQuote: inp.boss.introQuote,
      defeatQuote: inp.boss.defeatQuote,
      isWorldBoss: Boolean(inp.boss.isWorldBoss),
      isAdaptiveFinal: Boolean(inp.boss.isAdaptiveFinal),
      attacks,
    },
    osymQuestions,
    storyOutro: inp.outro,
    codex: {
      goldenRules: inp.goldenRules,
      osymTraps: inp.osymTraps,
      keyTerms: inp.keyTerms.map(([term, def]) => ({ term, def })),
      gazetteHeadline: inp.gazetteHeadline,
    },
    traps,
  };
}
