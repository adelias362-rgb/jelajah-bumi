import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Gamepad2, MapPin } from 'lucide-react';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import type { MissionData } from '../../types/game';
import { CharacterDialogueCard } from '../Character/CharacterDisplay';
import { GameButton } from '../GameButton/GameButton';
import { MissionDiagram } from './MissionDiagram';

interface LearningPanelProps {
  mission: MissionData;
  onFinishMateri: () => void;
  onBackToObjectives: () => void;
  onSpeak: (text: string) => void;
  onStopSpeak: () => void;
  isSpeaking: boolean;
  voiceAutoEnabled: boolean;
}

export function LearningPanel({
  mission,
  onFinishMateri,
  onBackToObjectives,
  onSpeak,
  onStopSpeak,
  isSpeaking,
  voiceAutoEnabled,
}: LearningPanelProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = mission.slides[slideIdx];
  const isLast = slideIdx === mission.slides.length - 1;

  const fullSlideSpeech = `${slide.title}. ${slide.summary} ${slide.keyPoints.join(' ')} Contoh di Indonesia: ${slide.exampleIndonesia}`;

  useEffect(() => {
    if (voiceAutoEnabled) {
      onSpeak(fullSlideSpeech);
    }
    return () => {
      onStopSpeak();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideIdx, mission.id]);

  return (
    <div className="space-y-5">
      {/* Slide Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/95 rounded-2xl px-5 py-3 border border-emerald-200 shadow-sm">
        <span className="text-xs sm:text-sm font-extrabold text-emerald-900">
          Kartu Materi {slideIdx + 1} dari {mission.slides.length}
        </span>
        <div className="flex items-center gap-2">
          {mission.slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Buka materi ${idx + 1}`}
              className={`h-3 rounded-full transition-all cursor-pointer ${
                idx === slideIdx
                  ? 'w-8 bg-emerald-600'
                  : idx < slideIdx
                    ? 'w-3 bg-emerald-400'
                    : 'w-3 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Character Speaker Card */}
      <CharacterDialogueCard
        character={slide.speaker}
        pose={slide.pose}
        title={`${mission.code} · Materi Pembelajaran`}
        message={slide.summary}
        onSpeak={() => (isSpeaking ? onStopSpeak() : onSpeak(fullSlideSpeech))}
        isSpeaking={isSpeaking}
      />

      {/* Structured Content Card */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-emerald-200 shadow-lg space-y-5">
        <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900">
          {slide.title}
        </h2>

        <MissionDiagram type={slide.diagramType} />

        <div className="space-y-2.5">
          <h3 className="font-display font-extrabold text-sm text-emerald-900">
            Poin Penting untuk Diingat:
          </h3>
          <ul className="space-y-2">
            {slide.keyPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
          <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950 leading-relaxed">
            <strong className="font-extrabold">Contoh di Indonesia: </strong>
            {slide.exampleIndonesia}
          </div>
        </div>

        {/* Navigation Controls: KEMBALI & LANJUT */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <GameButton
            variant="cream"
            size="md"
            icon={<ArrowLeft className="w-4 h-4" />}
            assetSrc={UI_BUTTON_ASSETS.kembali}
            onClick={() => {
              if (slideIdx > 0) {
                setSlideIdx((i) => i - 1);
              } else {
                onBackToObjectives();
              }
            }}
            className="w-full sm:w-auto"
          >
            Kembali
          </GameButton>

          {!isLast ? (
            <GameButton
              variant="emerald"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              assetSrc={UI_BUTTON_ASSETS.lanjut}
              onClick={() => setSlideIdx((i) => i + 1)}
              className="w-full sm:w-auto"
            >
              Lanjut Materi
            </GameButton>
          ) : (
            <GameButton
              variant="amber"
              size="lg"
              icon={<Gamepad2 className="w-5 h-5" />}
              assetSrc={UI_BUTTON_ASSETS.game}
              onClick={onFinishMateri}
              className="w-full sm:w-auto"
            >
              Lanjut ke Aktivitas Game
            </GameButton>
          )}
        </div>
      </div>
    </div>
  );
}
