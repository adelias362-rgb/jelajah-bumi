import { useCallback, useState } from 'react';
import type { MissionStage, PageId } from '../types/game';

export function useGameState() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [previousPage, setPreviousPage] = useState<PageId>('home');
  const [selectedMissionId, setSelectedMissionId] = useState<number>(1);
  const [missionStage, setMissionStage] = useState<MissionStage>('intro');
  const [isPaused, setIsPaused] = useState(false);
  const [isAudioPanelOpen, setIsAudioPanelOpen] = useState(false);
  const [isAssetReportOpen, setIsAssetReportOpen] = useState(false);
  const [exitConfirmTarget, setExitConfirmTarget] = useState<PageId | null>(null);

  const navigateTo = useCallback(
    (page: PageId, force = false) => {
      const isInActiveAssessment =
        currentPage === 'mission' && (missionStage === 'activity' || missionStage === 'quiz');

      if (!force && isInActiveAssessment && page !== 'mission') {
        setExitConfirmTarget(page);
        return;
      }

      setPreviousPage(currentPage);
      setCurrentPage(page);
      setIsPaused(false);
      setExitConfirmTarget(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPage, missionStage]
  );

  const openMission = useCallback((missionId: number, initialStage: MissionStage = 'intro') => {
    setPreviousPage('map');
    setSelectedMissionId(missionId);
    setMissionStage(initialStage);
    setCurrentPage('mission');
    setIsPaused(false);
    setExitConfirmTarget(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const confirmExit = useCallback(() => {
    if (exitConfirmTarget) {
      setPreviousPage(currentPage);
      setCurrentPage(exitConfirmTarget);
      setExitConfirmTarget(null);
      setIsPaused(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage, exitConfirmTarget]);

  const cancelExit = useCallback(() => {
    setExitConfirmTarget(null);
  }, []);

  return {
    currentPage,
    previousPage,
    selectedMissionId,
    missionStage,
    isPaused,
    isAudioPanelOpen,
    isAssetReportOpen,
    exitConfirmTarget,
    setMissionStage,
    setIsPaused,
    setIsAudioPanelOpen,
    setIsAssetReportOpen,
    navigateTo,
    openMission,
    confirmExit,
    cancelExit,
  };
}
