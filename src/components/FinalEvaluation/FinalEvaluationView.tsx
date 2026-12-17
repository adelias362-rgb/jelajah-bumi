import { ArrowRight, CheckCircle2, Compass, Volume2, XCircle } from 'lucide-react';
import { FINAL_EVALUATION_QUESTIONS } from '../../data/finalEvaluation';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import type { FinalEvaluationProgress } from '../../types/game';
import { CharacterDisplay } from '../Character/CharacterDisplay';
import { GameButton } from '../GameButton/GameButton';

interface FinalEvaluationViewProps {
  evaluation: FinalEvaluationProgress;
  onSaveAnswer: (questionId: string, optionIndex: number, currentIndex: number) => void;
  onChangeIndex: (nextIndex: number) => void;
  onComplete: () => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong' | 'reward') => void;
  onSpeak: (text: string) => void;
}

export function FinalEvaluationView({
  evaluation,
  onSaveAnswer,
  onChangeIndex,
  onComplete,
  onPlaySfx,
  onSpeak,
}: FinalEvaluationViewProps) {
  const total = FINAL_EVALUATION_QUESTIONS.length;
  const safeIndex = Math.min(Math.max(0, evaluation.currentIndex || 0), total - 1);
  const currentQuestion = FINAL_EVALUATION_QUESTIONS[safeIndex];

  const selectedOption =
    typeof evaluation.answers[currentQuestion.id] === 'number'
      ? evaluation.answers[currentQuestion.id]
      : null;
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;

  const answeredCount = FINAL_EVALUATION_QUESTIONS.filter(
    (q) => typeof evaluation.answers[q.id] === 'number'
  ).length;

  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered) return;
    const right = optionIdx === currentQuestion.correctIndex;
    onPlaySfx(right ? 'correct' : 'wrong');
    onSaveAnswer(currentQuestion.id, optionIdx, safeIndex);
  };

  const handleNext = () => {
    if (!isAnswered) return;
    if (safeIndex < total - 1) {
      onPlaySfx('click');
      onChangeIndex(safeIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onPlaySfx('reward');
      onComplete();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-8 border-2 border-amber-300 shadow-2xl space-y-6 animate-pop-in">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 flex items-center justify-center shadow-sm shrink-0">
            <Compass className="w-6 h-6" />
          </span>
          <div>
            <div className="text-xs font-extrabold text-amber-700">
              {currentQuestion.missionLabel} · {currentQuestion.cognitiveLevel}
            </div>
            <h2 className="font-display font-black text-lg sm:text-xl text-slate-900 tabular-nums">
              Evaluasi Akhir · Soal {safeIndex + 1}/{total}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-extrabold">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 tabular-nums">
            Terjawab: {answeredCount}/{total}
          </span>
        </div>
      </div>

      {/* 10-Step Progress Dots */}
      <div className="grid grid-cols-10 gap-1.5" aria-label={`Progres soal ${safeIndex + 1} dari ${total}`}>
        {FINAL_EVALUATION_QUESTIONS.map((q, idx) => {
          const ans = evaluation.answers[q.id];
          const hasAns = typeof ans === 'number';
          const right = hasAns && ans === q.correctIndex;
          return (
            <div
              key={q.id}
              className={`h-2.5 rounded-full transition-colors ${
                idx === safeIndex
                  ? 'bg-amber-400 ring-2 ring-amber-200'
                  : hasAns
                    ? right
                      ? 'bg-emerald-500'
                      : 'bg-rose-400'
                    : 'bg-slate-200'
              }`}
            />
          );
        })}
      </div>

      {/* Question Prompt */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display font-extrabold text-lg sm:text-2xl text-slate-900 leading-snug">
            {currentQuestion.prompt}
          </h3>
          <button
            type="button"
            onClick={() => onSpeak(currentQuestion.prompt)}
            aria-label="Bacakan soal evaluasi akhir"
            title="Bacakan soal"
            className="w-10 h-10 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Multiple Choice Options */}
        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isChosen = selectedOption === idx;
            const isOptionCorrect = idx === currentQuestion.correctIndex;

            let optionClasses =
              'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-400 text-slate-800';

            if (isAnswered) {
              if (isOptionCorrect) {
                optionClasses = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
              } else if (isChosen && !isOptionCorrect) {
                optionClasses = 'bg-rose-50 border-rose-400 text-rose-950';
              } else {
                optionClasses = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default min-h-[58px] ${optionClasses}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-extrabold text-sm flex items-center justify-center shrink-0 ${
                      isAnswered && isOptionCorrect
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isChosen && !isOptionCorrect
                          ? 'bg-rose-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base">{opt}</span>
                </div>

                {isAnswered && isOptionCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {isAnswered && isChosen && !isOptionCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {!isAnswered && (
          <p className="text-xs font-bold text-slate-500 text-center sm:text-left">
            Pilih salah satu jawaban (A, B, C, atau D) terlebih dahulu untuk melanjutkan ke soal berikutnya.
          </p>
        )}
      </div>

      {/* Educational Feedback */}
      {isAnswered && (
        <div
          role="status"
          className={`rounded-2xl p-4 sm:p-5 border-2 flex flex-col md:flex-row items-center gap-4 animate-pop-in ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-orange-50 border-orange-300 text-orange-950'
          }`}
        >
          <CharacterDisplay
            character={isCorrect ? 'arka' : 'bumi'}
            pose={isCorrect ? 'celebrating' : 'thinking'}
            size="sm"
            className="h-20 sm:h-24 shrink-0"
          />
          <div className="flex-1 text-center md:text-left">
            <div className="font-display font-extrabold text-base mb-1">
              {isCorrect ? 'Hebat! Jawabanmu Benar!' : 'Belum Tepat, Ayo Simak Penjelasannya!'}
            </div>
            <p className="text-sm leading-relaxed">
              {isCorrect ? currentQuestion.explanationCorrect : currentQuestion.explanationWrong}
            </p>
          </div>
          <GameButton
            variant={isCorrect ? 'emerald' : 'amber'}
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            assetSrc={UI_BUTTON_ASSETS.lanjut}
            onClick={handleNext}
            className="w-full md:w-auto shrink-0"
          >
            {safeIndex < total - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Evaluasi Akhir'}
          </GameButton>
        </div>
      )}
    </div>
  );
}
