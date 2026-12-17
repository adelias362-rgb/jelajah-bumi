import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Crown,
  Download,
  FileCheck2,
  Lock,
  Map,
  Printer,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { BACKGROUND_ASSETS, UI_BUTTON_ASSETS } from '../../data/assets';
import { MISSIONS } from '../../data/missions';
import { REWARDS } from '../../data/rewards';
import type { ExplorerCategoryInfo, PageId, StudentProgress } from '../../types/game';
import { downloadCertificatePdf, formatIndonesianDate } from '../../utils/certificatePdf';
import { getFinalEvaluationFeedback } from '../../utils/scoring';
import { CertificateView } from '../../components/Certificate/CertificateView';
import { CharacterDisplay } from '../../components/Character/CharacterDisplay';
import { FinalEvaluationView } from '../../components/FinalEvaluation/FinalEvaluationView';
import { GameButton, StartBannerButton } from '../../components/GameButton/GameButton';
import { ExplorerCategoryCard } from '../../components/Reward/ExplorerCategoryCard';
import { RewardCard } from '../../components/Reward/RewardCard';

interface FinalePageProps {
  progress: StudentProgress;
  totalStars: number;
  badgeCount: number;
  explorerCategory: ExplorerCategoryInfo;
  isPeakUnlocked: boolean;
  onSaveAnswer: (questionId: string, optionIndex: number, currentIndex: number) => void;
  onChangeEvalIndex: (nextIndex: number) => void;
  onCompleteEvaluation: () => void;
  onRestartEvaluation: () => void;
  onNavigate: (page: PageId) => void;
  onPlaySfx: (type: 'reward' | 'click' | 'correct' | 'wrong') => void;
  onSpeak: (text: string) => void;
}

type FinaleStage = 'welcome' | 'evaluation' | 'result' | 'certificate';

export function FinalePage({
  progress,
  totalStars,
  badgeCount,
  explorerCategory,
  isPeakUnlocked,
  onSaveAnswer,
  onChangeEvalIndex,
  onCompleteEvaluation,
  onRestartEvaluation,
  onNavigate,
  onPlaySfx,
  onSpeak,
}: FinalePageProps) {
  const hasMidProgress =
    !progress.finalEvaluation.completed &&
    Object.keys(progress.finalEvaluation.answers).length > 0;

  const [stage, setStage] = useState<FinaleStage>(
    progress.finalEvaluation.completed ? 'result' : hasMidProgress ? 'evaluation' : 'welcome'
  );

  const trophy = REWARDS.find((r) => r.id === 'trophy_puncak_bumi');
  const avgScore =
    MISSIONS.reduce((acc, m) => acc + (progress.missionProgress[m.id]?.bestScore ?? 0), 0) /
    MISSIONS.length;

  const evalData = progress.finalEvaluation;
  const evalFeedback = getFinalEvaluationFeedback(evalData.score);
  const completedDateText = formatIndonesianDate(
    evalData.certificateIssuedAt ?? evalData.completedAt
  );

  const certificateData = {
    studentName: progress.studentName,
    category: explorerCategory,
    evaluationScore: evalData.score,
    badgeCount,
    totalBadges: REWARDS.length,
    completedDateText,
  };

  const handleDownloadPdf = () => {
    onPlaySfx('click');
    downloadCertificatePdf(certificateData);
  };

  const handlePrint = () => {
    onPlaySfx('click');
    window.print();
  };

  if (!isPeakUnlocked) {
    return (
      <div className="relative min-h-[calc(100vh-4rem)] w-full py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div
          className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-20"
          style={{ backgroundImage: `url(${BACKGROUND_ASSETS.worldMap})` }}
          aria-hidden="true"
        />
        <div
          className="fixed inset-0 bg-gradient-to-b from-slate-950/75 via-emerald-950/80 to-slate-950/90 -z-10"
          aria-hidden="true"
        />
        <div className="max-w-lg w-full bg-white/95 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-2xl text-center space-y-5">
          <span className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </span>
          <h1 className="font-display font-black text-2xl text-slate-900">
            Pos Akhir Masih Terkunci
          </h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Selesaikan seluruh lima misi (Misi 1 hingga Misi 5) di peta petualangan terlebih dahulu
            untuk membuka gerbang Puncak Petualangan!
          </p>
          <GameButton
            variant="emerald"
            size="lg"
            icon={<Map className="w-5 h-5" />}
            onClick={() => onNavigate('map')}
          >
            Kembali ke Peta Petualangan
          </GameButton>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full py-8 px-4 sm:px-6 lg:px-8">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-20 print:hidden"
        style={{ backgroundImage: `url(${BACKGROUND_ASSETS.worldMap})` }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 bg-gradient-to-b from-amber-950/70 via-emerald-950/75 to-slate-950/90 -z-10 print:hidden"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto space-y-6">
        {/* STAGE 1: WELCOME TO POS AKHIR / PUNCAK PETUALANGAN */}
        {stage === 'welcome' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-2xl space-y-7 animate-pop-in">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-black tracking-wide">
                <Crown className="w-4 h-4 text-amber-600" />
                <span>POS AKHIR · PUNCAK PETUALANGAN</span>
              </div>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900">
                Selamat{progress.studentName ? `, ${progress.studentName}` : ''}! Kamu Telah Menyelesaikan 5 Misi!
              </h1>
              <p className="text-slate-700 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                Luar biasa! Kamu berhasil menaklukkan perjalanan dari Base Camp hingga Misi 5.
                Sekarang, selesaikan <strong>Tantangan Evaluasi Akhir (10 Soal Gabungan)</strong> untuk
                membuktikan keahlianmu dan meraih <strong>Sertifikat Digital Penjelajah Bumi</strong>!
              </p>
            </div>

            {/* Trio Characters */}
            <div className="flex items-end justify-center gap-2 sm:gap-5 py-1">
              <CharacterDisplay character="arka" pose="celebrating" size="md" className="h-36 sm:h-48" />
              <CharacterDisplay character="bumi" pose="idle" size="sm" float className="h-28 sm:h-36 mb-2" />
              <CharacterDisplay character="luna" pose="celebrating" size="md" className="h-36 sm:h-48" />
            </div>

            {/* Quick Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="text-xs font-bold text-emerald-800">Misi Dituntaskan</div>
                <div className="font-display font-black text-3xl text-emerald-950 tabular-nums mt-1">
                  {progress.completedMissions.length} / 5
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-xs font-bold text-amber-800">Total Bintang</div>
                <div className="font-display font-black text-3xl text-amber-950 tabular-nums mt-1 flex items-center justify-center gap-1.5">
                  <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
                  {totalStars} / 15
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-center">
                <div className="text-xs font-bold text-sky-800">Koleksi Lencana</div>
                <div className="font-display font-black text-3xl text-sky-950 tabular-nums mt-1">
                  {badgeCount} / 15
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 pt-2">
              <StartBannerButton
                onClick={() => {
                  onPlaySfx('click');
                  setStage('evaluation');
                }}
              >
                Mulai Tantangan Akhir
              </StartBannerButton>

              <GameButton
                variant="cream"
                size="md"
                icon={<Map className="w-4 h-4" />}
                assetSrc={UI_BUTTON_ASSETS.kembali}
                onClick={() => {
                  onPlaySfx('click');
                  onNavigate('map');
                }}
              >
                Kembali ke Peta
              </GameButton>
            </div>
          </div>
        )}

        {/* STAGE 2: EVALUASI AKHIR 10 SOAL */}
        {stage === 'evaluation' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-950/80 backdrop-blur-md text-white px-5 py-3 rounded-2xl border border-emerald-700/70">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Pos Akhir · Tantangan Evaluasi Akhir (10 Soal Gabungan Misi 1–5)</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  onNavigate('map');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <Map className="w-4 h-4" />
                <span>Kembali ke Peta</span>
              </button>
            </div>

            <FinalEvaluationView
              evaluation={evalData}
              onSaveAnswer={onSaveAnswer}
              onChangeIndex={onChangeEvalIndex}
              onComplete={() => {
                onCompleteEvaluation();
                setStage('result');
              }}
              onPlaySfx={onPlaySfx}
              onSpeak={onSpeak}
            />
          </div>
        )}

        {/* STAGE 3: HASIL EVALUASI AKHIR & PENGHARGAAN */}
        {stage === 'result' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-2xl space-y-7 animate-pop-in">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-b from-yellow-300 to-amber-500 text-amber-950 shadow-lg mx-auto">
                <Trophy className="w-9 h-9" />
              </div>
              <p className="text-sm font-extrabold text-amber-700">
                Puncak Petualangan Tercapai · Evaluasi Akhir Selesai!
              </p>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900">
                {evalFeedback.headline}{' '}
                {progress.studentName ? `(${progress.studentName})` : ''}
              </h1>

              {badgeCount >= 15 && (
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 border-2 border-amber-500 text-amber-950 font-display font-black text-sm sm:text-base shadow-md">
                  <Sparkles className="w-5 h-5 text-amber-700 shrink-0" />
                  <span>SELAMAT! KAMU TELAH MENJADI PENJELAJAH AGUNG BUMI!</span>
                </div>
              )}
            </div>

            {/* Evaluation Score Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-center">
                <div className="text-xs font-extrabold text-amber-800">Nilai Akhir Evaluasi</div>
                <div className="font-display font-black text-3xl text-amber-950 tabular-nums mt-1">
                  {evalData.score}
                  <span className="text-base font-bold text-amber-700">/100</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="text-xs font-bold text-emerald-800 flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Jawaban Benar
                </div>
                <div className="font-display font-black text-3xl text-emerald-950 tabular-nums mt-1">
                  {evalData.correctCount}
                  <span className="text-base font-bold text-emerald-700">/10</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-center">
                <div className="text-xs font-bold text-rose-800 flex items-center justify-center gap-1">
                  <XCircle className="w-4 h-4" /> Jawaban Salah
                </div>
                <div className="font-display font-black text-3xl text-rose-950 tabular-nums mt-1">
                  {evalData.wrongCount}
                  <span className="text-base font-bold text-rose-700">/10</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-center">
                <div className="text-xs font-bold text-sky-800">Rata-rata 5 Misi</div>
                <div className="font-display font-black text-3xl text-sky-950 tabular-nums mt-1">
                  {Math.round(avgScore)}
                </div>
              </div>
            </div>

            {/* Learning Feedback & Motivation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <div className="font-display font-extrabold text-base text-emerald-950">
                  Umpan Balik Hasil Belajar
                </div>
                <p className="text-sm text-emerald-900 leading-relaxed">
                  {evalFeedback.learningFeedback}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 space-y-1.5">
                <div className="font-display font-extrabold text-base text-sky-950">
                  Pesan Motivasi Penjelajah
                </div>
                <p className="text-sm text-sky-900 leading-relaxed">{evalFeedback.motivation}</p>
              </div>
            </div>

            {/* Explorer Category Card */}
            <ExplorerCategoryCard
              badgeCount={badgeCount}
              category={explorerCategory}
              showAllTiers={true}
            />

            {trophy && <RewardCard reward={trophy} unlocked={true} highlight={true} />}

            {/* Certificate & Navigation Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              <GameButton
                variant="emerald"
                size="lg"
                icon={<FileCheck2 className="w-5 h-5" />}
                onClick={() => {
                  onPlaySfx('reward');
                  setStage('certificate');
                }}
                className="w-full sm:w-auto"
              >
                Lihat Sertifikat
              </GameButton>

              <GameButton
                variant="amber"
                size="lg"
                icon={<Download className="w-5 h-5" />}
                onClick={handleDownloadPdf}
                className="w-full sm:w-auto"
              >
                Unduh Sertifikat PDF
              </GameButton>

              <GameButton
                variant="sky"
                size="md"
                icon={<Printer className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  setStage('certificate');
                  window.setTimeout(() => window.print(), 250);
                }}
                className="w-full sm:w-auto"
              >
                Cetak Sertifikat
              </GameButton>

              <GameButton
                variant="cream"
                size="md"
                icon={<RotateCcw className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  onRestartEvaluation();
                  setStage('evaluation');
                }}
                className="w-full sm:w-auto"
              >
                Ulangi Tantangan Akhir
              </GameButton>

              <GameButton
                variant="ghost"
                size="md"
                icon={<Award className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  onNavigate('rewards');
                }}
                className="w-full sm:w-auto"
              >
                Koleksi Lencana
              </GameButton>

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
                Kembali ke Peta Petualangan
              </GameButton>
            </div>
          </div>
        )}

        {/* STAGE 4: SERTIFIKAT DIGITAL LANDSCAPE */}
        {stage === 'certificate' && (
          <CertificateView
            data={certificateData}
            onDownloadPdf={handleDownloadPdf}
            onPrint={handlePrint}
            onBackToResults={() => {
              onPlaySfx('click');
              setStage('result');
            }}
            onBackToMap={() => {
              onPlaySfx('click');
              onNavigate('map');
            }}
          />
        )}
      </div>
    </div>
  );
}

