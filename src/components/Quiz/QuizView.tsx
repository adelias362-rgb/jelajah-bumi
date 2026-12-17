import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import type { QuizQuestion } from '../../types/game';
import { calculateScoreScale100 } from '../../utils/scoring';
import { CharacterDisplay } from '../Character/CharacterDisplay';
import { GameButton } from '../GameButton/GameButton';

interface QuizViewProps {
  missionTitle: string;
  questions: QuizQuestion[];
  onCompleteQuiz: (correctCount: number, totalQuestions: number, quizScore: number) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong') => void;
  onSpeak: (text: string) => void;
}

export function QuizView({
  missionTitle,
  questions,
  onCompleteQuiz,
  onPlaySfx,
  onSpeak,
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answersRecord, setAnswersRecord] = useState<Record<string, boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAlreadyAnswered = Object.prototype.hasOwnProperty.call(answersRecord, currentQuestion.id);
  const isCorrect = isSubmitted && selectedOption === currentQuestion.correctIndex;
  const correctSoFar = Object.values(answersRecord).filter(Boolean).length;

  const handleSelectAndCheck = (optionIdx: number) => {
    if (isSubmitted) return; // Prevent double scoring on same question
    setSelectedOption(optionIdx);
    setIsSubmitted(true);

    const right = optionIdx === currentQuestion.correctIndex;
    onPlaySfx(right ? 'correct' : 'wrong');

    if (!isAlreadyAnswered) {
      setAnswersRecord((prev) => ({
        ...prev,
        [currentQuestion.id]: right,
      }));
    }
  };

  const handleNext = () => {
    onPlaySfx('click');
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      const totalRight = Object.values(answersRecord).filter(Boolean).length;
      const score = calculateScoreScale100(totalRight, questions.length);
      onCompleteQuiz(totalRight, questions.length, score);
    }
  };

  const handleResetQuiz = () => {
    onPlaySfx('click');
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswersRecord({});
    setIsSubmitted(false);
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-emerald-200 shadow-xl space-y-6">
      {/* Quiz Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <img
            src={UI_BUTTON_ASSETS.kuis}
            alt=""
            aria-hidden="true"
            className="h-7 w-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="text-xs font-bold text-slate-500">Kuis Evaluasi · {missionTitle}</div>
            <div className="font-display font-extrabold text-lg text-slate-900 tabular-nums">
              Soal {currentIndex + 1} dari {questions.length}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-extrabold text-emerald-800 tabular-nums">
            Benar: {correctSoFar}/{questions.length}
          </span>
          <button
            type="button"
            onClick={handleResetQuiz}
            title="Ulangi kuis dari awal"
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>

      {/* Progress Dots */}
      <div className="flex items-center gap-2">
        {questions.map((q, idx) => {
          const answered = answersRecord[q.id];
          return (
            <div
              key={q.id}
              className={`h-2.5 flex-1 rounded-full transition-colors ${
                idx === currentIndex
                  ? 'bg-amber-400'
                  : answered === true
                    ? 'bg-emerald-500'
                    : answered === false
                      ? 'bg-rose-400'
                      : 'bg-slate-200'
              }`}
            />
          );
        })}
      </div>

      {/* Question Prompt */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 leading-snug">
            {currentQuestion.prompt}
          </h2>
          <button
            type="button"
            onClick={() => onSpeak(currentQuestion.prompt)}
            aria-label="Bacakan soal"
            className="w-10 h-10 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isChosen = selectedOption === idx;
            const isOptionCorrect = idx === currentQuestion.correctIndex;

            let optionClasses =
              'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-400 text-slate-800';

            if (isSubmitted) {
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
                disabled={isSubmitted}
                onClick={() => handleSelectAndCheck(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default min-h-[56px] ${optionClasses}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-extrabold text-sm flex items-center justify-center shrink-0 ${
                      isSubmitted && isOptionCorrect
                        ? 'bg-emerald-600 text-white'
                        : isSubmitted && isChosen && !isOptionCorrect
                          ? 'bg-rose-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base">{opt}</span>
                </div>

                {isSubmitted && isOptionCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {isSubmitted && isChosen && !isOptionCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Immediate Feedback & Scientific Explanation (shown ONLY after answer submitted) */}
      {isSubmitted && (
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
              {isCorrect ? 'Hebat! Jawabanmu Benar!' : 'Belum Tepat, Ayo Pelajari Pembahasannya!'}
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
            {currentIndex < questions.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Misi'}
          </GameButton>
        </div>
      )}
    </div>
  );
}
