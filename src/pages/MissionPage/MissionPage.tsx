import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flag,
  Gamepad2,
  HelpCircle,
  Map,
  Play,
  RotateCcw,
  Star,
  Target,
} from 'lucide-react';
import { getQuestionsByMission } from '../../data/questions';
import { REWARDS } from '../../data/rewards';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import type { MissionData, MissionStage, PageId, StudentProgress } from '../../types/game';
import {
  calculateCombinedMissionScore,
  calculateStarsForScore,
  getAchievementCategory,
} from '../../utils/scoring';
import { CharacterDialogueCard, CharacterDisplay } from '../../components/Character/CharacterDisplay';
import { GameButton, StartBannerButton } from '../../components/GameButton/GameButton';
import { MissionActivityRouter } from '../../components/Game/MissionActivityRouter';
import { LearningPanel } from '../../components/LearningPanel/LearningPanel';
import { QuizView } from '../../components/Quiz/QuizView';
import { RewardCard } from '../../components/Reward/RewardCard';

interface MissionPageProps {
  mission: MissionData;
  stage: MissionStage;
  progress: StudentProgress;
  isPeakUnlocked: boolean;
  onStageChange: (stage: MissionStage) => void;
  onRecordActivity: (missionId: number, score: number, title: string) => void;
  onCompleteQuiz: (
    missionId: number,
    correctCount: number,
    totalQuestions: number,
    quizScore: number,
    missionTitle: string
  ) => void;
  onOpenNextMission: (nextId: number) => void;
  onNavigate: (page: PageId) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong' | 'unlock' | 'reward') => void;
  onSpeak: (text: string) => void;
  onStopSpeak: () => void;
  isSpeaking: boolean;
}

export function MissionPage({
  mission,
  stage,
  progress,
  isPeakUnlocked,
  onStageChange,
  onRecordActivity,
  onCompleteQuiz,
  onOpenNextMission,
  onNavigate,
  onPlaySfx,
  onSpeak,
  onStopSpeak,
  isSpeaking,
}: MissionPageProps) {
  const savedMission = progress.missionProgress[mission.id];
  const [sessionActivityScore, setSessionActivityScore] = useState<number>(
    savedMission?.activityScore ?? 100
  );
  const [sessionQuizResult, setSessionQuizResult] = useState<{
    correct: number;
    total: number;
    quizScore: number;
  }>({
    correct: savedMission?.correctCount ?? 0,
    total: savedMission?.totalQuestions ?? 5,
    quizScore: savedMission?.lastScore ?? 0,
  });

  const questions = getQuestionsByMission(mission.id);
  const missionReward = REWARDS.find((r) => r.id === mission.rewardId);
  const isMissionCompleted = progress.completedMissions.includes(mission.id);

  const combinedScore = calculateCombinedMissionScore(
    sessionActivityScore,
    sessionQuizResult.quizScore
  );
  const earnedStars = calculateStarsForScore(combinedScore);
  const achievement = getAchievementCategory(combinedScore);

  const stageNavItems: Array<{
    id: MissionStage;
    label: string;
    icon: typeof BookOpen;
    asset?: string;
    enabled: boolean;
  }> = [
    { id: 'intro', label: 'Pengantar', icon: Play, enabled: true },
    { id: 'objectives', label: 'TP', icon: Target, asset: UI_BUTTON_ASSETS.tp, enabled: true },
    { id: 'materi', label: 'Materi', icon: BookOpen, asset: UI_BUTTON_ASSETS.materi, enabled: true },
    { id: 'activity', label: 'Game', icon: Gamepad2, asset: UI_BUTTON_ASSETS.game, enabled: true },
    { id: 'quiz', label: 'Kuis', icon: HelpCircle, asset: UI_BUTTON_ASSETS.kuis, enabled: true },
    {
      id: 'result',
      label: 'Hasil',
      icon: CheckCircle2,
      enabled: isMissionCompleted || sessionQuizResult.quizScore > 0,
    },
    {
      id: 'reward',
      label: 'Reward',
      icon: Award,
      asset: UI_BUTTON_ASSETS.reward,
      enabled: isMissionCompleted,
    },
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full">
      {/* Mission Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-20"
        style={{ backgroundImage: `url(${mission.backgroundUrl})` }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 bg-gradient-to-b from-slate-950/65 via-emerald-950/45 to-slate-950/80 -z-10"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Mission Header & Stage Bar */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-5 border border-emerald-200 shadow-lg space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={UI_BUTTON_ASSETS.indicatorProgres}
                alt=""
                aria-hidden="true"
                className="w-11 h-11 object-contain shrink-0 hidden sm:block"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-extrabold text-emerald-700">
                  {mission.code} · {mission.subtitle}
                </div>
                <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900">
                  {mission.title}
                </h1>
              </div>
            </div>

            <GameButton
              variant="cream"
              size="sm"
              icon={<Map className="w-4 h-4" />}
              assetSrc={UI_BUTTON_ASSETS.kembali}
              onClick={() => {
                onPlaySfx('click');
                onNavigate('map');
              }}
              className="self-start md:self-center shrink-0"
            >
              Kembali ke Peta
            </GameButton>
          </div>

          {/* 7-Stage Step Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {stageNavItems.map((item) => {
              const Icon = item.icon;
              const active = stage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!item.enabled}
                  onClick={() => {
                    onPlaySfx('click');
                    onStageChange(item.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-900'
                  }`}
                >
                  {item.asset ? (
                    <img
                      src={item.asset}
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-auto object-contain shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* STAGE A: PENGANTAR MISI */}
        {stage === 'intro' && (
          <div className="space-y-5 animate-pop-in">
            <CharacterDialogueCard
              character={mission.introSpeaker}
              pose="encouraging"
              title={`Pengantar ${mission.code}`}
              message={mission.introDialogue}
              onSpeak={() =>
                isSpeaking
                  ? onStopSpeak()
                  : onSpeak(`${mission.title}. ${mission.introDialogue}`)
              }
              isSpeaking={isSpeaking}
            />

            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-emerald-200 shadow-lg space-y-5">
              <div>
                <h2 className="font-display font-extrabold text-xl text-slate-900 mb-2">
                  Tujuan Misi Ini
                </h2>
                <p className="text-slate-700 text-base leading-relaxed">{mission.missionGoal}</p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 pt-2">
                <GameButton
                  variant="cream"
                  size="md"
                  icon={<ArrowLeft className="w-4 h-4" />}
                  assetSrc={UI_BUTTON_ASSETS.kembali}
                  onClick={() => {
                    onPlaySfx('click');
                    onNavigate('map');
                  }}
                  className="w-full sm:w-auto"
                >
                  Kembali ke Peta
                </GameButton>
                <StartBannerButton
                  onClick={() => {
                    onPlaySfx('click');
                    onStageChange('objectives');
                  }}
                  className="w-full sm:w-auto"
                >
                  Mulai Misi
                </StartBannerButton>
              </div>
            </div>
          </div>
        )}

        {/* STAGE B: TUJUAN PEMBELAJARAN MISI */}
        {stage === 'objectives' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-lg space-y-6 animate-pop-in">
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <CharacterDisplay character="luna" pose="explaining" size="sm" />
              <div>
                <div className="text-xs font-extrabold text-sky-700">
                  Target Belajar · {mission.code}
                </div>
                <h2 className="font-display font-black text-2xl text-slate-900">
                  Setelah menyelesaikan misi ini, kamu akan mampu:
                </h2>
              </div>
            </div>

            <ul className="space-y-3">
              {mission.objectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-slate-800 text-sm sm:text-base font-medium"
                >
                  <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 pt-2">
              <GameButton
                variant="cream"
                size="md"
                icon={<ArrowLeft className="w-4 h-4" />}
                assetSrc={UI_BUTTON_ASSETS.kembali}
                onClick={() => {
                  onPlaySfx('click');
                  onStageChange('intro');
                }}
                className="w-full sm:w-auto"
              >
                Kembali
              </GameButton>
              <GameButton
                variant="emerald"
                size="lg"
                icon={<BookOpen className="w-5 h-5" />}
                assetSrc={UI_BUTTON_ASSETS.materi}
                onClick={() => {
                  onPlaySfx('click');
                  onStageChange('materi');
                }}
                className="w-full sm:w-auto"
              >
                Buka Materi Pembelajaran
              </GameButton>
            </div>
          </div>
        )}

        {/* STAGE C: MATERI PEMBELAJARAN */}
        {stage === 'materi' && (
          <LearningPanel
            mission={mission}
            onBackToObjectives={() => {
              onPlaySfx('click');
              onStageChange('objectives');
            }}
            onFinishMateri={() => {
              onPlaySfx('click');
              onStageChange('activity');
            }}
            onSpeak={onSpeak}
            onStopSpeak={onStopSpeak}
            isSpeaking={isSpeaking}
            voiceAutoEnabled={progress.audio.voiceEnabled}
          />
        )}

        {/* STAGE D: AKTIVITAS INTERAKTIF */}
        {stage === 'activity' && (
          <MissionActivityRouter
            mission={mission}
            onPlaySfx={onPlaySfx}
            onCompleteActivity={(score) => {
              setSessionActivityScore(score);
              onRecordActivity(mission.id, score, mission.activityTitle);
              onPlaySfx('unlock');
              onStageChange('quiz');
            }}
          />
        )}

        {/* STAGE E: KUIS */}
        {stage === 'quiz' && (
          <QuizView
            missionTitle={mission.title}
            questions={questions}
            onPlaySfx={onPlaySfx}
            onSpeak={onSpeak}
            onCompleteQuiz={(correct, total, quizScore) => {
              setSessionQuizResult({ correct, total, quizScore });
              onCompleteQuiz(mission.id, correct, total, quizScore, mission.title);
              onPlaySfx('reward');
              onStageChange('result');
            }}
          />
        )}

        {/* STAGE F: HASIL MISI */}
        {stage === 'result' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xl space-y-6 animate-pop-in">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <CharacterDisplay character="arka" pose="celebrating" size="md" />
              <div className="flex-1 text-center md:text-left space-y-3">
                <div className="text-xs font-extrabold text-emerald-700">
                  Laporan Hasil · {mission.code}
                </div>
                <h2 className="font-display font-black text-3xl text-slate-900">
                  {achievement.label}
                </h2>
                <p className="text-slate-700 text-sm sm:text-base">{achievement.description}</p>

                {/* Stars */}
                <div className="flex items-center justify-center md:justify-start gap-2 pt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-9 h-9 ${
                        earnedStars >= s
                          ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-extrabold text-slate-700 tabular-nums">
                    {earnedStars}/3 Bintang
                  </span>
                </div>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xs font-bold text-amber-800">Nilai Akhir Misi</div>
                <div className="font-display font-black text-3xl text-amber-950 tabular-nums mt-1">
                  {combinedScore}
                  <span className="text-base font-bold text-amber-700">/100</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="text-xs font-bold text-emerald-800">Jawaban Kuis Benar</div>
                <div className="font-display font-black text-3xl text-emerald-950 tabular-nums mt-1">
                  {sessionQuizResult.correct}/{sessionQuizResult.total}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-center">
                <div className="text-xs font-bold text-sky-800">Skor Aktivitas Game</div>
                <div className="font-display font-black text-3xl text-sky-950 tabular-nums mt-1">
                  {sessionActivityScore}
                  <span className="text-base font-bold text-sky-700">/100</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 pt-2">
              <GameButton
                variant="cream"
                size="md"
                icon={<RotateCcw className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  onStageChange('activity');
                }}
                className="w-full sm:w-auto"
              >
                Ulangi Aktivitas &amp; Kuis
              </GameButton>
              <GameButton
                variant="amber"
                size="lg"
                icon={<Award className="w-5 h-5" />}
                assetSrc={UI_BUTTON_ASSETS.reward}
                onClick={() => {
                  onPlaySfx('reward');
                  onStageChange('reward');
                }}
                className="w-full sm:w-auto"
              >
                Buka Reward Misi
              </GameButton>
            </div>
          </div>
        )}

        {/* STAGE G: REWARD MISI */}
        {stage === 'reward' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xl space-y-6 animate-pop-in">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <CharacterDisplay character="luna" pose="celebrating" size="md" />
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-amber-700">
                  Penghargaan Petualang · {mission.code}
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900">
                  Selamat! Kamu Meraih Medali Misi {mission.id}!
                </h2>
                <p className="text-sm sm:text-base text-slate-700">
                  Progres dan penghargaanmu telah tersimpan otomatis. Ayo lanjutkan perjalananmu!
                </p>
              </div>
            </div>

            {missionReward && (
              <RewardCard reward={missionReward} unlocked={true} highlight={true} />
            )}

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 pt-2">
              <GameButton
                variant="cream"
                size="md"
                icon={<Map className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  onNavigate('map');
                }}
                className="w-full sm:w-auto"
              >
                Lihat Peta Petualangan
              </GameButton>

              {mission.id < 5 ? (
                <GameButton
                  variant="emerald"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  assetSrc={UI_BUTTON_ASSETS.lanjut}
                  onClick={() => {
                    onPlaySfx('unlock');
                    onOpenNextMission(mission.id + 1);
                  }}
                  className="w-full sm:w-auto"
                >
                  Lanjut ke Misi {mission.id + 1}
                </GameButton>
              ) : (
                <GameButton
                  variant="amber"
                  size="lg"
                  icon={<Flag className="w-5 h-5" />}
                  disabled={!isPeakUnlocked}
                  onClick={() => {
                    onPlaySfx('reward');
                    onNavigate('finale');
                  }}
                  className="w-full sm:w-auto"
                >
                  Menuju Puncak Petualangan!
                </GameButton>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
