import { ArrowLeft, CheckCircle2, Map, Target } from 'lucide-react';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import { OVERALL_LEARNING_GOALS } from '../../data/learningObjectives';
import { CharacterDialogueCard } from '../../components/Character/CharacterDisplay';
import { GameButton } from '../../components/GameButton/GameButton';
import type { PageId } from '../../types/game';

interface LearningObjectivesPageProps {
  onNavigate: (page: PageId) => void;
  onSpeak: (text: string) => void;
  isSpeaking: boolean;
}

const COLOR_STYLES = {
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  orange: 'bg-orange-50 border-orange-200 text-orange-900',
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
  sky: 'bg-sky-50 border-sky-200 text-sky-900',
  teal: 'bg-teal-50 border-teal-200 text-teal-900',
};

export function LearningObjectivesPage({
  onNavigate,
  onSpeak,
  isSpeaking,
}: LearningObjectivesPageProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-sky-50 via-emerald-50/40 to-amber-50/40 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-sky-700">
              {OVERALL_LEARNING_GOALS.subject} · {OVERALL_LEARNING_GOALS.grade}
            </p>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-1">
              Tujuan Pembelajaran
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <GameButton
              variant="cream"
              size="sm"
              icon={<ArrowLeft className="w-4 h-4" />}
              assetSrc={UI_BUTTON_ASSETS.kembali}
              onClick={() => onNavigate('home')}
            >
              Beranda
            </GameButton>
            <GameButton
              variant="emerald"
              size="sm"
              icon={<Map className="w-4 h-4" />}
              onClick={() => onNavigate('map')}
            >
              Buka Peta
            </GameButton>
          </div>
        </div>

        {/* Character Summary */}
        <CharacterDialogueCard
          character="luna"
          pose="explaining"
          title="Penjelasan dari Luna"
          message={OVERALL_LEARNING_GOALS.capaian}
          onSpeak={() => onSpeak(OVERALL_LEARNING_GOALS.capaian)}
          isSpeaking={isSpeaking}
        />

        {/* Mission Objectives Cards */}
        <section aria-label="Daftar Tujuan Pembelajaran per Misi" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Target className="w-6 h-6 text-emerald-700" />
            <h2 className="font-display font-extrabold text-2xl text-slate-900">
              Kemampuan yang Akan Kamu Kuasai
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {OVERALL_LEARNING_GOALS.items.map((item) => (
              <article
                key={item.id}
                className={`rounded-3xl p-6 border shadow-sm space-y-2.5 ${COLOR_STYLES[item.color]}`}
              >
                <div className="text-xs font-extrabold opacity-80">{item.missionLabel}</div>
                <h3 className="font-display font-extrabold text-xl flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-1" />
                  <span>{item.title}</span>
                </h3>
                <p className="text-sm leading-relaxed opacity-90">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="flex justify-center pt-2">
          <GameButton
            variant="amber"
            size="lg"
            icon={<Map className="w-5 h-5" />}
            onClick={() => onNavigate('map')}
          >
            Siap Belajar? Mulai dari Peta!
          </GameButton>
        </div>
      </div>
    </div>
  );
}
