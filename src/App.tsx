/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { AudioModal } from './components/AudioControl/AudioModal';
import { AssetReportModal } from './components/Modal/AssetReportModal';
import { CelebrationOverlay } from './components/Modal/CelebrationOverlay';
import { ConfirmExitModal } from './components/Modal/ConfirmExitModal';
import { PauseModal } from './components/Modal/PauseModal';
import { TopNavBar } from './components/Navigation/TopNavBar';
import { MISSIONS } from './data/missions';
import { useAudio } from './hooks/useAudio';
import { useGameState } from './hooks/useGameState';
import { useProgress } from './hooks/useProgress';
import { FinalePage } from './pages/FinalePage/FinalePage';
import { HomePage } from './pages/HomePage/HomePage';
import { InstructionPage } from './pages/InstructionPage/InstructionPage';
import { LearningObjectivesPage } from './pages/LearningObjectivesPage/LearningObjectivesPage';
import { MissionPage } from './pages/MissionPage/MissionPage';
import { RewardPage } from './pages/RewardPage/RewardPage';
import { WorldMapPage } from './pages/WorldMapPage/WorldMapPage';

export default function App() {
  const {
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
    resetAllProgress,
  } = useProgress();

  const audio = useAudio(progress.audio, updateAudioSettings);
  const game = useGameState();

  const activeMission = MISSIONS.find((m) => m.id === game.selectedMissionId) ?? MISSIONS[0];

  useEffect(() => {
    if (pendingCategoryCelebration) {
      audio.playSfx('reward');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingCategoryCelebration?.id]);

  const handleSelectMission = (missionId: number) => {
    setActiveMission(missionId);
    game.openMission(missionId, 'intro');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {game.currentPage !== 'home' && (
        <TopNavBar
          currentPage={game.currentPage}
          totalStars={totalStars}
          completedCount={progress.completedMissions.length}
          audio={progress.audio}
          onNavigate={(page) => {
            audio.playSfx('click');
            game.navigateTo(page);
          }}
          onOpenAudio={() => {
            audio.playSfx('click');
            game.setIsAudioPanelOpen(true);
          }}
          onOpenPause={() => {
            audio.playSfx('click');
            game.setIsPaused(true);
          }}
        />
      )}

      <main className="flex-1">
        {game.currentPage === 'home' && (
          <HomePage
            progress={progress}
            totalStars={totalStars}
            audio={progress.audio}
            onStartAdventure={() => {
              audio.markInteracted();
              audio.playSfx('unlock');
              game.navigateTo('map');
            }}
            onNavigate={(page) => {
              audio.markInteracted();
              audio.playSfx('click');
              game.navigateTo(page);
            }}
            onOpenAudio={() => {
              audio.markInteracted();
              audio.playSfx('click');
              game.setIsAudioPanelOpen(true);
            }}
            onSetName={setStudentName}
            onSelectCharacter={(c) => {
              audio.playSfx('click');
              setActiveCharacter(c);
            }}
          />
        )}

        {game.currentPage === 'petunjuk' && (
          <InstructionPage
            onNavigate={(page) => {
              audio.playSfx('click');
              game.navigateTo(page);
            }}
            onOpenAssetReport={() => {
              audio.playSfx('click');
              game.setIsAssetReportOpen(true);
            }}
            onSpeak={(txt) =>
              audio.isSpeaking ? audio.stopSpeech() : audio.speakIndonesian(txt)
            }
            isSpeaking={audio.isSpeaking}
          />
        )}

        {game.currentPage === 'tp' && (
          <LearningObjectivesPage
            onNavigate={(page) => {
              audio.playSfx('click');
              game.navigateTo(page);
            }}
            onSpeak={(txt) =>
              audio.isSpeaking ? audio.stopSpeech() : audio.speakIndonesian(txt)
            }
            isSpeaking={audio.isSpeaking}
          />
        )}

        {game.currentPage === 'map' && (
          <WorldMapPage
            progress={progress}
            isPeakUnlocked={isPeakUnlocked}
            getMissionStatus={getMissionStatus}
            onSelectMission={handleSelectMission}
            onOpenPeak={() => game.navigateTo('finale')}
            onSelectCharacter={setActiveCharacter}
            onNavigate={(page) => {
              audio.playSfx('click');
              game.navigateTo(page);
            }}
            onPlaySfx={audio.playSfx}
          />
        )}

        {game.currentPage === 'mission' && (
          <MissionPage
            key={activeMission.id}
            mission={activeMission}
            stage={game.missionStage}
            progress={progress}
            isPeakUnlocked={isPeakUnlocked}
            onStageChange={(st) => {
              audio.stopSpeech();
              game.setMissionStage(st);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRecordActivity={recordActivityResult}
            onCompleteQuiz={recordQuizAndCompleteMission}
            onOpenNextMission={handleSelectMission}
            onNavigate={(page) => game.navigateTo(page)}
            onPlaySfx={audio.playSfx}
            onSpeak={audio.speakIndonesian}
            onStopSpeak={audio.stopSpeech}
            isSpeaking={audio.isSpeaking}
          />
        )}

        {game.currentPage === 'rewards' && (
          <RewardPage
            progress={progress}
            totalStars={totalStars}
            badgeCount={badgeCount}
            explorerCategory={explorerCategory}
            onNavigate={(page) => {
              audio.playSfx('click');
              game.navigateTo(page);
            }}
          />
        )}

        {game.currentPage === 'finale' && (
          <FinalePage
            progress={progress}
            totalStars={totalStars}
            badgeCount={badgeCount}
            explorerCategory={explorerCategory}
            isPeakUnlocked={isPeakUnlocked}
            onSaveAnswer={saveFinalEvaluationAnswer}
            onChangeEvalIndex={setFinalEvaluationIndex}
            onCompleteEvaluation={completeFinalEvaluation}
            onRestartEvaluation={restartFinalEvaluation}
            onNavigate={(page) => game.navigateTo(page)}
            onPlaySfx={audio.playSfx}
            onSpeak={(txt) =>
              audio.isSpeaking ? audio.stopSpeech() : audio.speakIndonesian(txt)
            }
          />
        )}
      </main>

      {/* Modals */}
      <AudioModal
        isOpen={game.isAudioPanelOpen}
        onClose={() => {
          audio.playSfx('click');
          game.setIsAudioPanelOpen(false);
        }}
        settings={progress.audio}
        speechSupported={audio.speechSupported}
        onToggleMusic={audio.toggleMusic}
        onToggleSfx={audio.toggleSfx}
        onToggleVoice={audio.toggleVoice}
        onVolumeChange={audio.setVolume}
        onPlayTestSfx={() => audio.playSfx('correct')}
      />

      <PauseModal
        isOpen={game.isPaused}
        isInMission={game.currentPage === 'mission'}
        onResume={() => {
          audio.playSfx('click');
          game.setIsPaused(false);
        }}
        onOpenAudio={() => {
          audio.playSfx('click');
          game.setIsPaused(false);
          game.setIsAudioPanelOpen(true);
        }}
        onRestartMission={
          game.currentPage === 'mission'
            ? () => {
                audio.playSfx('click');
                game.setMissionStage('intro');
                game.setIsPaused(false);
              }
            : undefined
        }
        onGoToMap={() => {
          audio.playSfx('click');
          game.navigateTo('map');
        }}
        onGoHome={() => {
          audio.playSfx('click');
          game.navigateTo('home');
        }}
        onResetAllProgress={() => {
          audio.playSfx('click');
          resetAllProgress();
          game.navigateTo('home', true);
        }}
      />

      <ConfirmExitModal
        isOpen={game.exitConfirmTarget !== null}
        onConfirm={() => {
          audio.stopSpeech();
          audio.playSfx('click');
          game.confirmExit();
        }}
        onCancel={() => {
          audio.playSfx('click');
          game.cancelExit();
        }}
      />

      <AssetReportModal
        isOpen={game.isAssetReportOpen}
        onClose={() => {
          audio.playSfx('click');
          game.setIsAssetReportOpen(false);
        }}
      />

      <CelebrationOverlay
        isOpen={pendingCategoryCelebration !== null}
        category={pendingCategoryCelebration}
        badgeCount={badgeCount}
        isGrandFinal={progress.finalEvaluation.completed}
        onClose={() => {
          audio.playSfx('click');
          dismissCategoryCelebration();
        }}
      />
    </div>
  );
}
