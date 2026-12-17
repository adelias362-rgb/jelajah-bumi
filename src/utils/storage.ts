import type { FinalEvaluationProgress, StudentProgress } from '../types/game';

const STORAGE_KEY = 'jelajah_bumi_progress_v1';

export const DEFAULT_FINAL_EVALUATION: FinalEvaluationProgress = {
  answers: {},
  currentIndex: 0,
  completed: false,
  correctCount: 0,
  wrongCount: 0,
  score: 0,
};

export const DEFAULT_PROGRESS: StudentProgress = {
  studentName: '',
  activeCharacter: 'arka',
  introCompleted: true,
  currentMissionId: 1,
  completedMissions: [],
  finaleCompleted: false,
  missionProgress: {},
  earnedRewards: ['badge_basecamp'],
  audio: {
    musicEnabled: false,
    sfxEnabled: true,
    voiceEnabled: false,
    volume: 0.65,
  },
  activityHistory: [],
  finalEvaluation: { ...DEFAULT_FINAL_EVALUATION },
  highestCelebratedCategory: 'pemula',
};

export function loadProgress(): StudentProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      audio: {
        ...DEFAULT_PROGRESS.audio,
        ...(parsed.audio ?? {}),
      },
      missionProgress: parsed.missionProgress ?? {},
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      earnedRewards: Array.isArray(parsed.earnedRewards)
        ? Array.from(new Set(['badge_basecamp', ...parsed.earnedRewards]))
        : ['badge_basecamp'],
      activityHistory: Array.isArray(parsed.activityHistory) ? parsed.activityHistory : [],
      finalEvaluation: {
        ...DEFAULT_FINAL_EVALUATION,
        ...(parsed.finalEvaluation ?? {}),
        answers: parsed.finalEvaluation?.answers ?? {},
      },
      highestCelebratedCategory: parsed.highestCelebratedCategory ?? 'pemula',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): StudentProgress {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return {
    ...DEFAULT_PROGRESS,
    finalEvaluation: { ...DEFAULT_FINAL_EVALUATION, answers: {} },
  };
}
