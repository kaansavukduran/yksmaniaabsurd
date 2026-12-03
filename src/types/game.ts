export type ExamTrack = 'FOUNDATION' | 'TYT' | 'AYT' | 'CROSS';

export type SubjectId =
  | 'temel-insa'
  | 'tyt-turkce'
  | 'tyt-matematik'
  | 'tyt-geometri'
  | 'tyt-fizik'
  | 'tyt-kimya'
  | 'tyt-biyoloji'
  | 'tyt-tarih'
  | 'tyt-cografya'
  | 'tyt-felsefe'
  | 'tyt-din'
  | 'ayt-matematik'
  | 'ayt-geometri'
  | 'ayt-fizik'
  | 'ayt-kimya'
  | 'ayt-biyoloji'
  | 'capraz-kaos';

export type SpriteId =
  | 'aion'
  | 'student'
  | 'sensei_bio'
  | 'sensei_phys'
  | 'sensei_chem'
  | 'sensei_math'
  | 'sensei_turk'
  | 'sensei_soc'
  | 'boss_bossik'
  | 'boss_omega';

export type CharacterId =
  | SpriteId
  | 'selim_abi'
  | 'aylin_atp'
  | 'pisi_0'
  | 'moli'
  | 'pi_nokyo'
  | 'virgul_ninja'
  | 'meridyen'
  | 'kaptan_lokosit'
  | 'bezelye_abi'
  | 'ribo_zom'
  | 'kloro_cicek'
  | 'sokrat_baykus'
  | 'ferman_kurye'
  | 'boss';

export type Emotion =
  | 'normal'
  | 'happy'
  | 'shocked'
  | 'angry'
  | 'smug'
  | 'sweat'
  | 'victory'
  | 'think'
  | 'attack';

export type SpriteAnimState = 'idle' | 'talk' | 'think' | 'attack' | 'shock' | 'victory' | 'approve';

export type SceneBgId =
  | 'canteen_0815'
  | 'dojo_hall'
  | 'bio_forest'
  | 'phys_lab'
  | 'chem_kitchen'
  | 'math_carnival'
  | 'geo_labyrinth'
  | 'turk_harbor'
  | 'history_theater'
  | 'geo_atlas'
  | 'philo_cafe'
  | 'religion_library'
  | 'ayt_tower'
  | 'quantum_observatory'
  | 'omega_core';

export type MusicTrack =
  | 'title'
  | 'map'
  | 'dojo'
  | 'lab'
  | 'boss'
  | 'final_boss'
  | 'exam_zen'
  | 'twist';

export type SfxName =
  | 'click'
  | 'talk'
  | 'correct'
  | 'wrong'
  | 'gong'
  | 'overdrive'
  | 'hit_boss'
  | 'hit_player'
  | 'star'
  | 'unlock'
  | 'plot_twist'
  | 'victory'
  | 'aion_chirp'
  | 'shield'
  | 'laser'
  | 'tick'
  | 'easter_egg'
  | 'stamp'
  | 'whoosh'
  | 'level_up';

export type ThemeId = 'comic' | 'dark' | 'matrix';
export type DifficultyMode = 'story' | 'hardcore';
export type FontMode = 'default' | 'lexend';

export interface DialogueLine {
  speaker: CharacterId;
  speakerName?: string;
  emotion?: Emotion;
  text: string;
  sfx?: SfxName;
  bossArtId?: string;
  sceneBg?: SceneBgId;
  isPlotTwistBeat?: boolean;
  twistNumber?: 1 | 2 | 3 | 4 | 5;
}

export interface DojoVisualSpec {
  kind:
    | 'compare_cards'
    | 'slider_graph'
    | 'formula_balance'
    | 'step_cycle'
    | 'geometry_triangle'
    | 'coordinate_plot'
    | 'molecule_lab'
    | 'circuit_flow'
    | 'timeline_strip'
    | 'map_zones'
    | 'sentence_blocks'
    | 'cell_zoom';
  title: string;
  subtitle?: string;
  accentColor?: string;
  items?: { label: string; badge: string; detail: string; value?: number; highlight?: boolean }[];
  slider?: {
    label: string;
    unit: string;
    min: number;
    max: number;
    step: number;
    initial: number;
    formulaHint: string;
    zones: { max: number; verdict: string; color: string }[];
  };
}

export interface DojoCard {
  id: string;
  title: string;
  senseiId: SpriteId;
  senseiQuote: string;
  analogyHook: string;
  conceptSummary: string;
  goldenFormula: string;
  workedExample: {
    question: string;
    steps: string[];
    answer: string;
  };
  osymTrap: string;
  visual: DojoVisualSpec;
  microCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    hint: string;
  };
}

// --- 12 UNIVERSAL INTERACTIVE MINI-GAME ENGINE CONFIGS ---

export interface DetectiveCase {
  id: string;
  subjectName: string;
  visualEmoji: string;
  clueText: string;
  clues: string[];
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
  conceptTag: string;
}

export interface DetectiveScannerConfig {
  engine: 'detective_scanner';
  title: string;
  instruction: string;
  cases: DetectiveCase[];
}

export interface RecipeItem {
  id: string;
  label: string;
  tag: string;
  color: string;
}

export interface RecipeOrder {
  id: string;
  customerLine: string;
  targetName: string;
  requiredIds: string[];
  byproductText: string;
  explanation: string;
  conceptTag: string;
}

export interface RecipeBuilderConfig {
  engine: 'recipe_builder';
  title: string;
  instruction: string;
  pantry: RecipeItem[];
  orders: RecipeOrder[];
}

export interface MixerSliderDef {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  targetMin: number;
  targetMax: number;
}

export interface BalanceMixerConfig {
  engine: 'balance_mixer';
  title: string;
  instruction: string;
  stages: {
    id: string;
    title: string;
    scenario: string;
    graphType: 'bell' | 'plateau' | 'wave' | 'parabola' | 'line' | 'osmosis';
    sliders: MixerSliderDef[];
    successText: string;
    hintText: string;
    conceptTag: string;
  }[];
}

export interface LaneSorterConfig {
  engine: 'lane_sorter';
  title: string;
  instruction: string;
  themeLabel: string;
  lanes: { id: string; label: string; sublabel: string; color: string }[];
  items: {
    id: string;
    label: string;
    badge: string;
    correctLaneId: string;
    explanation: string;
    conceptTag: string;
  }[];
}

export interface ChronoTimelineConfig {
  engine: 'chrono_timeline';
  title: string;
  instruction: string;
  rounds: {
    id: string;
    prompt: string;
    steps: { id: string; label: string; detail: string; badge: string }[];
    explanation: string;
    conceptTag: string;
  }[];
}

export interface RhythmPulseConfig {
  engine: 'rhythm_pulse';
  title: string;
  instruction: string;
  visualTheme: 'axon' | 'wave' | 'pendulum' | 'grammar';
  rounds: {
    id: string;
    prompt: string;
    targetZoneLabel: string;
    speed: number;
    questionOnHit: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    conceptTag: string;
  }[];
}

export interface NetworkArchitectConfig {
  engine: 'network_architect';
  title: string;
  instruction: string;
  networkTitle: string;
  tasks: {
    id: string;
    slotLabel: string;
    clue: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    conceptTag: string;
  }[];
}

export interface SandboxSimulatorConfig {
  engine: 'sandbox_simulator';
  title: string;
  instruction: string;
  scenarios: {
    id: string;
    title: string;
    environmentDesc: string;
    initialBars: { label: string; color: string; value: number; afterValue: number }[];
    actionPrompt: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    conceptTag: string;
  }[];
}

export interface GeometryForgeConfig {
  engine: 'geometry_forge';
  title: string;
  instruction: string;
  challenges: {
    id: string;
    shape: 'triangle' | 'parallel' | 'circle' | 'coordinate';
    prompt: string;
    paramLabel: string;
    unit: string;
    min: number;
    max: number;
    step: number;
    initial: number;
    targetValue: number;
    tolerance: number;
    formulaHint: string;
    explanation: string;
    conceptTag: string;
  }[];
}

export interface EquationScaleConfig {
  engine: 'equation_scale';
  title: string;
  instruction: string;
  rounds: {
    id: string;
    prompt: string;
    leftExpr: string;
    rightExpr: string;
    variableLabel: string;
    min: number;
    max: number;
    step: number;
    initial: number;
    targetX: number;
    explanation: string;
    conceptTag: string;
  }[];
}

export interface ParagraphSurgeonConfig {
  engine: 'paragraph_surgeon';
  title: string;
  instruction: string;
  cases: {
    id: string;
    mode: 'flow_breaker' | 'spelling_laser' | 'clause_split';
    prompt: string;
    segments: { id: string; text: string; isTarget: boolean }[];
    explanation: string;
    conceptTag: string;
  }[];
}

export interface AtlasCompassConfig {
  engine: 'atlas_compass';
  title: string;
  instruction: string;
  mapKind: 'turkey' | 'world' | 'history_route';
  pins: {
    id: string;
    label: string;
    x: number;
    y: number;
    region: string;
  }[];
  quests: {
    id: string;
    prompt: string;
    clue: string;
    correctPinId: string;
    explanation: string;
    conceptTag: string;
  }[];
}

export type MiniGameConfig =
  | DetectiveScannerConfig
  | RecipeBuilderConfig
  | BalanceMixerConfig
  | LaneSorterConfig
  | ChronoTimelineConfig
  | RhythmPulseConfig
  | NetworkArchitectConfig
  | SandboxSimulatorConfig
  | GeometryForgeConfig
  | EquationScaleConfig
  | ParagraphSurgeonConfig
  | AtlasCompassConfig;

// --- BOSS & OSYM CONFIGS ---

export interface BossAttack {
  id: string;
  attackName: string;
  bossLine: string;
  question: string;
  options: string[];
  correctIndex: number;
  conceptTag: string;
  senseiCorrection: string;
  counterLine: string;
}

export interface BossConfig {
  id: string;
  name: string;
  title: string;
  spriteId?: SpriteId;
  artId: string;
  accentColor: string;
  maxHp: number;
  introQuote: string;
  defeatQuote: string;
  isWorldBoss: boolean;
  isAdaptiveFinal?: boolean;
  attacks: BossAttack[];
}

export interface OsymQuestion {
  id: string;
  subjectId: SubjectId;
  conceptTag: string;
  topicLabel: string;
  difficulty: 'temel' | 'orta' | 'osym';
  stem: string;
  statements?: string[];
  questionEnd?: string;
  options: string[];
  correctIndex: number;
  hint: string;
  methodMap: string;
  solutionSteps: string[];
  distractorAnalysis: string;
}

export interface TrapStatement {
  id: string;
  subjectId: SubjectId;
  statement: string;
  isTrap: boolean;
  explanation: string;
}

export interface CodexEntry {
  goldenRules: string[];
  osymTraps: string[];
  keyTerms: { term: string; def: string }[];
  gazetteHeadline: string;
}

export interface EpisodeData {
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
  storyIntro: DialogueLine[];
  dojoCards: DojoCard[];
  miniGame: MiniGameConfig;
  boss: BossConfig;
  osymQuestions: OsymQuestion[];
  storyOutro: DialogueLine[];
  codex: CodexEntry;
  traps?: TrapStatement[];
}

export interface EpisodeMeta {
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
  isWorldBoss?: boolean;
  plotTwist?: 1 | 2 | 3 | 4 | 5;
  playable: boolean;
}

// --- PROGRESS, SPACED REPETITION (1/3/7/21), EXAMS & SAVE STATE ---

export interface EpisodeProgress {
  stars: number;
  bestScore: number;
  firstLearnedAt: string;
  lastCompletedAt: string;
  completedReviews: number[]; // [3, 7, 21]
  nextReviewDue?: string;
  hardcoreCleared?: boolean;
}

export interface WeakTopicRecord {
  tag: string;
  label: string;
  subjectId: SubjectId;
  episodeId: string;
  misses: number;
  mastered: number;
  lastMissedAt: string;
}

export interface ExamRecord {
  id: string;
  date: string;
  mode: 'TYT_FULL' | 'AYT_SAY_FULL' | 'BRANCH' | 'WEAK' | 'SMART' | 'RESCUE';
  subjectId?: SubjectId;
  correct: number;
  wrong: number;
  empty: number;
  net: number;
  durationSec: number;
  totalQuestions: number;
}

export interface DailyQuestState {
  dateKey: string;
  episodesDone: number;
  weakCleared: number;
  trapRunsDone: number;
  claimedIds: string[];
}

export interface SaveState {
  schemaVersion: number;
  playerName: string;
  targetGoal: string;
  examDateIso: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  activeCostumeId: string;
  difficulty: DifficultyMode;
  theme: ThemeId;
  fontMode: FontMode;
  reducedMotion: boolean;
  zenMode: boolean;
  freeExploreMode: boolean;
  soundEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
  completedEpisodes: Record<string, EpisodeProgress>;
  weakTopics: Record<string, WeakTopicRecord>;
  unlockedAllies: CharacterId[];
  unlockedTrophies: string[];
  unlockedEasterEggs: string[];
  examHistory: ExamRecord[];
  trapHunterBestScore: number;
  dailyQuests: DailyQuestState;
}

export type ScreenRoute =
  | { name: 'title' }
  | { name: 'today' }
  | { name: 'map'; track?: ExamTrack; subjectId?: SubjectId }
  | { name: 'episode'; episodeId: string }
  | { name: 'exam'; mode?: ExamRecord['mode']; subjectId?: SubjectId; smartMinutes?: 15 | 30 | 60 }
  | { name: 'traps' }
  | { name: 'codex'; subjectId?: SubjectId; episodeId?: string }
  | { name: 'trophies' };
