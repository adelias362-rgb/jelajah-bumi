import { useCallback, useEffect, useMemo, useState } from 'react';
import { FINAL_EVALUATION_QUESTIONS } from '../data/finalEvaluation';
import { MISSIONS } from '../data/missions';
import { REWARDS } from '../data/rewards';
import type {
  AudioSettings,
  CharacterId,
  MissionProgress,
  MissionStatus,
  StudentProgress,
} from '../types/game';
import {
  CATEGORY_RANK,
  calculateCombinedMissionScore,
  calculateFinalEvaluationScore,
  calculateStarsForScore,
  getExplorerCategoryByBadgeCount,
} from '../utils/scoring';
import { clearProgress, loadProgress, saveProgress } from '../utils/storage';

const VALID_REWARD_IDS = new Set(REWARDS.map((r) => r.id));

function computeSyncedRewards(state: StudentProgress): string[] {
  const next = new Set(
    state.earnedRewards.filter((id) => VALID_REWARD_IDS.has(id))
  );
  next.add('badge_basecamp');

  for (const m of MISSIONS) {
    if (state.completedMissions.includes(m.id)) {
      next.add(m.rewardId);
    }
  }

  if (state.completedMissions.length >= 3) {
    next.add('badge_eksplorer_tekun');
  }

  const hasScore90 = Object.values(state.missionProgress).some(
    (mp) => (mp.bestScore ?? 0) >= 90 || (mp.lastScore ?? 0) >= 90
  );
  if (hasScore90) {
    next.add('badge_penjelajah_hebat');
  }

  const allActivitiesDone = MISSIONS.every((m) => state.missionProgress[m.id]?.activityCompleted);
  if (allActivitiesDone) {
    next.add('badge_master_aktivitas');
  }

  const totalStars = Object.values(state.missionProgress).reduce(
    (sum, mp) => sum + (mp.stars || 0),
    0
  );
  if (totalStars >= 10) {
    next.add('badge_kolektor_bintang');
  }

  const allQuizzesDone = MISSIONS.every(
    (m) => state.missionProgress[m.id]?.quizCompleted || state.completedMissions.includes(m.id)
  );
  if (allQuizzesDone) {
    next.add('badge_ahli_kuis');
  }

  const allMissionsDone = MISSIONS.every((m) => state.completedMissions.includes(m.id));
  if (allMissionsDone) {
    next.add('badge_penakluk_pos_akhir');
  }

  if (state.finalEvaluation?.completed) {
    next.add('badge_lulus_evaluasi_akhir');
    next.add('trophy_puncak_bumi');
    if ((state.finalEvaluation.score ?? 0) >= 80) {
      next.add('badge_juara_evaluasi_akhir');
    }
  }

  if (state.finaleCompleted) {
    next.add('trophy_puncak_bumi');
  }

  return Array.from(next);
}

export function useProgress() {
  const [progress, setProgress] = useState<StudentProgress>(() => {
    const loaded = loadProgress();
    return {
      ...loaded,
      earnedRewards: computeSyncedRewards(loaded),
    };
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const getMissionStatus = useCallback(
    (missionId: number): MissionStatus => {
      if (progress.completedMissions.includes(missionId)) {
        return 'COMPLETED';
      }
      if (progress.currentMissionId === missionId) {
        return 'ACTIVE';
      }
      if (missionId === 1) {
        return 'AVAILABLE';
      }
      if (progress.completedMissions.includes(missionId - 1)) {
        return 'AVAILABLE';
      }
      return 'LOCKED';
    },
    [progress.completedMissions, progress.currentMissionId]
  );

  const isPeakUnlocked = useMemo(() => {
    return MISSIONS.every((m) => progress.completedMissions.includes(m.id));
  }, [progress.completedMissions]);

  const totalStars = useMemo(() => {
    return Object.values(progress.missionProgress).reduce((sum, mp) => sum + (mp.stars || 0), 0);
  }, [progress.missionProgress]);

  const badgeCount = useMemo(() => {
    return REWARDS.filter((r) => progress.earnedRewards.includes(r.id)).length;
  }, [progress.earnedRewards]);

  const explorerCategory = useMemo(() => {
    return getExplorerCategoryByBadgeCount(badgeCount);
  }, [badgeCount]);

  const pendingCategoryCelebration = useMemo(() => {
    if (CATEGORY_RANK[explorerCategory.id] > CATEGORY_RANK[progress.highestCelebratedCategory]) {
      return explorerCategory;
    }
    return null;
  }, [explorerCategory, progress.highestCelebratedCategory]);

  const dismissCategoryCelebration = useCallback(() => {
    setProgress((prev) => {
      const count = REWARDS.filter((r) => prev.earnedRewards.includes(r.id)).length;
      const cat = getExplorerCategoryByBadgeCount(count);
      if (CATEGORY_RANK[cat.id] <= CATEGORY_RANK[prev.highestCelebratedCategory]) {
        return prev;
      }
      return {
        ...prev,
        highestCelebratedCategory: cat.id,
      };
    });
  }, []);

  const setStudentName = useCallback((name: string) => {
    setProgress((prev) => ({
      ...prev,
      studentName: name.slice(0, 32),
    }));
  }, []);

  const setActiveCharacter = useCallback((character: CharacterId) => {
    setProgress((prev) => ({
      ...prev,
      activeCharacter: character,
    }));
  }, []);

  const setActiveMission = useCallback((missionId: number) => {
    setProgress((prev) => ({
      ...prev,
      currentMissionId: missionId,
    }));
  }, []);

  const updateAudioSettings = useCallback((partial: Partial<AudioSettings>) => {
    setProgress((prev) => ({
      ...prev,
      audio: {
        ...prev.audio,
        ...partial,
      },
    }));
  }, []);

  const recordActivityResult = useCallback((missionId: number, activityScore: number, title: string) => {
    setProgress((prev) => {
      const existing: MissionProgress = prev.missionProgress[missionId] ?? {
        bestScore: 0,
        lastScore: 0,
        stars: 0,
        activityCompleted: false,
        activityScore: 0,
        quizCompleted: false,
        correctCount: 0,
        totalQuestions: 5,
      };
      const updatedMission: MissionProgress = {
        ...existing,
        activityCompleted: true,
        activityScore: Math.max(existing.activityScore, activityScore),
      };
      const updatedMap = {
        ...prev.missionProgress,
        [missionId]: updatedMission,
      };

      const draft: StudentProgress = {
        ...prev,
        missionProgress: updatedMap,
        activityHistory: [
          {
            id: `act-${missionId}-${Date.now()}`,
            missionId,
            type: 'aktivitas',
            title,
            score: activityScore,
            timestamp: new Date().toISOString(),
          },
          ...prev.activityHistory.slice(0, 29),
        ],
      };

      return {
        ...draft,
        earnedRewards: computeSyncedRewards(draft),
      };
    });
  }, []);

  const recordQuizAndCompleteMission = useCallback(
    (
      missionId: number,
      correctCount: number,
      totalQuestions: number,
      quizScore: number,
      missionTitle: string
    ) => {
      setProgress((prev) => {
        const existing: MissionProgress = prev.missionProgress[missionId] ?? {
          bestScore: 0,
          lastScore: 0,
          stars: 0,
          activityCompleted: false,
          activityScore: 0,
          quizCompleted: false,
          correctCount: 0,
          totalQuestions,
        };

        const activityScoreToUse = existing.activityCompleted ? existing.activityScore : quizScore;
        const combinedScore = calculateCombinedMissionScore(activityScoreToUse, quizScore);
        const bestScore = Math.max(existing.bestScore, combinedScore);
        const stars = calculateStarsForScore(bestScore);

        const updatedMission: MissionProgress = {
          ...existing,
          quizCompleted: true,
          correctCount,
          totalQuestions,
          lastScore: combinedScore,
          bestScore,
          stars,
          completedAt: existing.completedAt ?? new Date().toISOString(),
        };

        const completedMissions = Array.from(new Set([...prev.completedMissions, missionId])).sort(
          (a, b) => a - b
        );

        const nextMissionId = missionId < MISSIONS.length ? missionId + 1 : null;

        const draft: StudentProgress = {
          ...prev,
          completedMissions,
          currentMissionId:
            prev.currentMissionId === missionId ? nextMissionId : prev.currentMissionId,
          missionProgress: {
            ...prev.missionProgress,
            [missionId]: updatedMission,
          },
          activityHistory: [
            {
              id: `quiz-${missionId}-${Date.now()}`,
              missionId,
              type: 'kuis',
              title: `Kuis ${missionTitle}`,
              score: combinedScore,
              timestamp: new Date().toISOString(),
            },
            ...prev.activityHistory.slice(0, 29),
          ],
        };

        return {
          ...draft,
          earnedRewards: computeSyncedRewards(draft),
        };
      });
    },
    []
  );

  const saveFinalEvaluationAnswer = useCallback(
    (questionId: string, optionIndex: number, currentIndex: number) => {
      setProgress((prev) => ({
        ...prev,
        finalEvaluation: {
          ...prev.finalEvaluation,
          answers: {
            ...prev.finalEvaluation.answers,
            [questionId]: optionIndex,
          },
          currentIndex,
        },
      }));
    },
    []
  );

  const setFinalEvaluationIndex = useCallback((currentIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      finalEvaluation: {
        ...prev.finalEvaluation,
        currentIndex,
      },
    }));
  }, []);

  const completeFinalEvaluation = useCallback(() => {
    setProgress((prev) => {
      let correctCount = 0;
      for (const q of FINAL_EVALUATION_QUESTIONS) {
        if (prev.finalEvaluation.answers[q.id] === q.correctIndex) {
          correctCount += 1;
        }
      }
      const wrongCount = FINAL_EVALUATION_QUESTIONS.length - correctCount;
      const score = calculateFinalEvaluationScore(correctCount);
      const nowIso = new Date().toISOString();

      const draft: StudentProgress = {
        ...prev,
        finaleCompleted: true,
        finalEvaluation: {
          ...prev.finalEvaluation,
          completed: true,
          correctCount,
          wrongCount,
          score,
          completedAt: nowIso,
          certificateIssuedAt: prev.finalEvaluation.certificateIssuedAt ?? nowIso,
        },
        activityHistory: [
          {
            id: `final-eval-${Date.now()}`,
            missionId: 5,
            type: 'kuis',
            title: 'Evaluasi Akhir Puncak Petualangan (10 Soal)',
            score,
            timestamp: nowIso,
          },
          ...prev.activityHistory.slice(0, 29),
        ],
      };

      return {
        ...draft,
        earnedRewards: computeSyncedRewards(draft),
      };
    });
  }, []);

  const restartFinalEvaluation = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      finalEvaluation: {
        ...prev.finalEvaluation,
        answers: {},
        currentIndex: 0,
        completed: false,
      },
    }));
  }, []);

  const completeFinale = useCallback(() => {
    setProgress((prev) => {
      const draft: StudentProgress = {
        ...prev,
        finaleCompleted: true,
      };
      return {
        ...draft,
        earnedRewards: computeSyncedRewards(draft),
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = clearProgress();
    setProgress(fresh);
  }, []);

  return {
    progress,
    totalStars,
    badgeCount,
    explorerCategory,
    pendingCategoryCelebration,
    dismissCategoryCelebration,
    isPeakUnlocked,
    getMissionStatus,
    setStudentName,
    setActiveCharacter,
    setActiveMission,
    updateAudioSettings,
    recordActivityResult,
    recordQuizAndCompleteMission,
    saveFinalEvaluationAnswer,
    setFinalEvaluationIndex,
    completeFinalEvaluation,
    restartFinalEvaluation,
    completeFinale,
    resetAllProgress,
  };
}
