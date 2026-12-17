export type PageId =
  | 'home'
  | 'petunjuk'
  | 'tp'
  | 'map'
  | 'mission'
  | 'rewards'
  | 'finale';

export type MissionStage =
  | 'intro'
  | 'objectives'
  | 'materi'
  | 'activity'
  | 'quiz'
  | 'result'
  | 'reward';

export type MissionStatus = 'LOCKED' | 'AVAILABLE' | 'ACTIVE' | 'COMPLETED';

export type CharacterId = 'arka' | 'luna' | 'bumi';

export type CharacterPose = 'encouraging' | 'explaining' | 'celebrating' | 'idle' | 'thinking';

export interface AudioSettings {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  voiceEnabled: boolean;
  volume: number;
}

export interface MissionProgress {
  bestScore: number;
  lastScore: number;
  stars: number;
  activityCompleted: boolean;
  activityScore: number;
  quizCompleted: boolean;
  correctCount: number;
  totalQuestions: number;
  completedAt?: string;
}

export interface ActivityHistoryItem {
  id: string;
  missionId: number;
  type: 'aktivitas' | 'kuis';
  title: string;
  score: number;
  timestamp: string;
}

export type ExplorerCategoryId = 'pemula' | 'muda' | 'tangguh' | 'agung';

export interface ExplorerCategoryInfo {
  id: ExplorerCategoryId;
  title: string;
  rangeLabel: string;
  minBadges: number;
  maxBadges: number;
  description: string;
  accentColor: string;
}

export interface FinalEvaluationProgress {
  answers: Record<string, number>;
  currentIndex: number;
  completed: boolean;
  correctCount: number;
  wrongCount: number;
  score: number;
  completedAt?: string;
  certificateIssuedAt?: string;
}

export interface FinalEvaluationQuestion {
  id: string;
  missionId: number;
  missionLabel: string;
  cognitiveLevel: 'Memahami' | 'Menerapkan' | 'Menganalisis';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface StudentProgress {
  studentName: string;
  activeCharacter: CharacterId;
  introCompleted: boolean;
  currentMissionId: number | null;
  completedMissions: number[];
  finaleCompleted: boolean;
  missionProgress: Record<number, MissionProgress>;
  earnedRewards: string[];
  audio: AudioSettings;
  activityHistory: ActivityHistoryItem[];
  finalEvaluation: FinalEvaluationProgress;
  highestCelebratedCategory: ExplorerCategoryId;
}

export interface LearningSlide {
  id: string;
  title: string;
  speaker: CharacterId;
  pose: CharacterPose;
  summary: string;
  keyPoints: string[];
  exampleIndonesia: string;
  diagramType:
    | 'earth-ratio'
    | 'land-vs-water'
    | 'fast-vs-slow'
    | 'human-nature'
    | 'earth-layers'
    | 'layer-details'
    | 'water-cycle-overview'
    | 'water-states'
    | 'landform-elevation'
    | 'landform-benefits';
}

export interface MissionData {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  backgroundUrl: string;
  themeColor: string;
  accentColor: string;
  mapCoords: { x: number; y: number };
  introSpeaker: CharacterId;
  introDialogue: string;
  missionGoal: string;
  objectives: string[];
  slides: LearningSlide[];
  activityTitle: string;
  activityInstruction: string;
  rewardId: string;
}

export interface QuizQuestion {
  id: string;
  missionId: number;
  type: 'multiple-choice' | 'true-false';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface RewardItem {
  id: string;
  category: 'medali' | 'lencana' | 'utama';
  title: string;
  description: string;
  missionId?: number;
  iconKey: string;
  colorTheme: 'emerald' | 'sky' | 'amber' | 'orange' | 'gold';
}
