import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mountain, RotateCcw } from 'lucide-react';
import { calculateScoreScale100 } from '../../utils/scoring';
import { GameButton } from '../GameButton/GameButton';

interface LandformMatch {
  id: string;
  name: string;
  feature: string;
  slotIndex: number; // 0 = Gunung, 1 = Dataran Tinggi, 2 = Dataran Rendah, 3 = Sungai, 4 = Pantai
}

const LANDFORMS: LandformMatch[] = [
  {
    id: 'lf1',
    name: 'Gunung',
    feature: 'Menjulang lebih dari 600 mdpl dengan puncak dan lereng curam.',
    slotIndex: 0,
  },
  {
    id: 'lf2',
    name: 'Dataran Tinggi',
    feature: 'Wilayah datar di ketinggian sejuk (>200–500 mdpl), cocok untuk kebun teh.',
    slotIndex: 1,
  },
  {
    id: 'lf3',
    name: 'Dataran Rendah',
    feature: 'Wilayah datar luas (0–200 mdpl), ideal untuk kota dan sawah padi.',
    slotIndex: 2,
  },
  {
    id: 'lf4',
    name: 'Sungai',
    feature: 'Aliran air tawar dari hulu pegunungan menuju hilir atau muara.',
    slotIndex: 3,
  },
  {
    id: 'lf5',
    name: 'Pantai',
    feature: 'Batas antara daratan dan lautan yang dipengaruhi ombak dan pasang surut.',
    slotIndex: 4,
  },
];

interface Misi5LandformArchitectGameProps {
  onComplete: (score: number) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong') => void;
}

export function Misi5LandformArchitectGame({
  onComplete,
  onPlaySfx,
}: Misi5LandformArchitectGameProps) {
  const [phase, setPhase] = useState<'match' | 'architect'>('match');
  const [selectedLandform, setSelectedLandform] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [placedSlots, setPlacedSlots] = useState<Record<number, string>>({});
  const [selectedBuildItem, setSelectedBuildItem] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const featurePool = [LANDFORMS[2], LANDFORMS[4], LANDFORMS[0], LANDFORMS[3], LANDFORMS[1]];
  const architectPool = LANDFORMS.filter((lf) => !Object.values(placedSlots).includes(lf.name));

  const handleMatchFeature = (targetId: string) => {
    if (!selectedLandform || matchedIds.includes(targetId)) return;
    if (selectedLandform === targetId) {
      onPlaySfx('correct');
      setMatchedIds((prev) => [...prev, targetId]);
      setSelectedLandform(null);
      setFeedback({ text: 'Cocok! Karakteristik bentang alamnya sangat tepat.', ok: true });
    } else {
      onPlaySfx('wrong');
      setMistakes((m) => m + 1);
      setFeedback({ text: 'Belum cocok. Perhatikan ketinggian dan ciri khas bentang alamnya ya.', ok: false });
    }
  };

  const handlePlaceSlot = (slotIdx: number, slotLabel: string) => {
    if (!selectedBuildItem || placedSlots[slotIdx]) return;
    const item = LANDFORMS.find((l) => l.name === selectedBuildItem);
    if (!item) return;

    if (item.slotIndex === slotIdx) {
      onPlaySfx('correct');
      setPlacedSlots((prev) => ({ ...prev, [slotIdx]: item.name }));
      setSelectedBuildItem(null);
      setFeedback({
        text: `Hebat! ${item.name} tepat ditempatkan pada zona ${slotLabel}.`,
        ok: true,
      });
    } else {
      onPlaySfx('wrong');
      setMistakes((m) => m + 1);
      setFeedback({
        text: `${item.name} kurang pas di posisi ${slotLabel}. Coba lihat ketinggian dan letaknya dari pegunungan ke laut!`,
        ok: false,
      });
    }
  };

  const handleReset = () => {
    onPlaySfx('click');
    setPhase('match');
    setSelectedLandform(null);
    setMatchedIds([]);
    setPlacedSlots({});
    setSelectedBuildItem(null);
    setFeedback(null);
    setMistakes(0);
  };

  const score = calculateScoreScale100(Math.max(1, 10 - mistakes), 10);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className={phase === 'match' ? 'text-teal-700' : 'text-emerald-700'}>
            Tahap 1: Pasangkan Ciri Bentang Alam
          </span>
          <span className="text-slate-400">→</span>
          <span className={phase === 'architect' ? 'text-teal-700' : 'text-slate-400'}>
            Tahap 2: Rancang Profil Bentang Alam
          </span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Ulangi</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`p-3.5 rounded-2xl border text-sm font-bold animate-pop-in ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-orange-50 border-orange-300 text-orange-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {phase === 'match' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 font-medium">
            Ketuk nama <strong>Bentang Alam</strong> di kiri, lalu ketuk <strong>Karakteristiknya</strong> di kanan:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              {LANDFORMS.map((lf) => {
                const matched = matchedIds.includes(lf.id);
                const selected = selectedLandform === lf.id;
                return (
                  <button
                    key={lf.id}
                    type="button"
                    disabled={matched}
                    onClick={() => {
                      onPlaySfx('click');
                      setSelectedLandform(lf.id);
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 font-display font-extrabold text-sm sm:text-base transition-all cursor-pointer disabled:cursor-default min-h-[50px] ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75'
                        : selected
                          ? 'bg-amber-100 border-amber-500 text-amber-950 shadow-md'
                          : 'bg-white border-slate-200 hover:border-teal-400 text-slate-900'
                    }`}
                  >
                    {lf.name}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {featurePool.map((lf) => {
                const matched = matchedIds.includes(lf.id);
                return (
                  <button
                    key={lf.id}
                    type="button"
                    disabled={matched || !selectedLandform}
                    onClick={() => handleMatchFeature(lf.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-medium transition-all cursor-pointer disabled:cursor-default min-h-[50px] ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                        : selectedLandform
                          ? 'bg-teal-50 border-teal-300 hover:border-teal-500 text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    {lf.feature}
                  </button>
                );
              })}
            </div>
          </div>

          {matchedIds.length === LANDFORMS.length && (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="font-display font-extrabold text-emerald-950 text-sm sm:text-base">
                Tahap 1 Selesai! Sekarang susun bentang alam dari hulu hingga pesisir.
              </div>
              <GameButton
                variant="emerald"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  setFeedback(null);
                  setPhase('architect');
                }}
              >
                Lanjut Tahap 2
              </GameButton>
            </div>
          )}
        </div>
      )}

      {phase === 'architect' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 font-medium">
            Ketuk kartu bentang alam di bawah, lalu ketuk posisinya pada profil peta dari dataran tertinggi hingga tepi laut:
          </p>

          {/* Selectable Tiles */}
          {architectPool.length > 0 && (
            <div className="flex flex-wrap gap-2.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              {architectPool.map((lf) => {
                const selected = selectedBuildItem === lf.name;
                return (
                  <button
                    key={lf.id}
                    type="button"
                    onClick={() => {
                      onPlaySfx('click');
                      setSelectedBuildItem(lf.name);
                    }}
                    className={`px-4 py-2.5 rounded-2xl border-2 font-display font-extrabold text-sm cursor-pointer transition-all min-h-[44px] ${
                      selected
                        ? 'bg-amber-100 border-amber-500 text-amber-950 shadow-md'
                        : 'bg-white border-teal-200 hover:border-teal-500 text-slate-900'
                    }`}
                  >
                    {lf.name}
                  </button>
                );
              })}
            </div>
          )}

          {/* Landscape Elevation Slots */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 bg-gradient-to-b from-sky-100 via-emerald-50 to-sky-100 p-4 rounded-3xl border-2 border-teal-200">
            {[
              { idx: 0, label: 'Puncak >600 mdpl', desc: 'Titik tertinggi' },
              { idx: 1, label: 'Sejuk >200 mdpl', desc: 'Datar tinggi' },
              { idx: 2, label: '0–200 mdpl', desc: 'Datar luas' },
              { idx: 3, label: 'Aliran Hulu→Hilir', desc: 'Jalur air tawar' },
              { idx: 4, label: 'Batas Laut', desc: 'Garis pesisir' },
            ].map((slot) => {
              const placed = placedSlots[slot.idx];
              return (
                <button
                  key={slot.idx}
                  type="button"
                  disabled={Boolean(placed)}
                  onClick={() => handlePlaceSlot(slot.idx, slot.label)}
                  className={`p-3.5 rounded-2xl border-2 text-center flex flex-col items-center justify-center min-h-[115px] transition-all cursor-pointer disabled:cursor-default ${
                    placed
                      ? 'bg-white border-emerald-500 text-emerald-950 shadow-sm'
                      : selectedBuildItem
                        ? 'bg-white/90 border-dashed border-teal-500 hover:bg-teal-50 text-teal-900'
                        : 'bg-white/70 border-dashed border-slate-300 text-slate-600'
                  }`}
                >
                  <Mountain className="w-5 h-5 mb-1.5 text-teal-700" />
                  <span className="text-[11px] font-extrabold opacity-80">{slot.label}</span>
                  <span className="font-display font-extrabold text-sm mt-1">
                    {placed ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        {placed}
                      </span>
                    ) : (
                      slot.desc
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {Object.keys(placedSlots).length === 5 && (
            <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
              <div>
                <div className="font-display font-extrabold text-lg text-emerald-950">
                  Rancangan Bentang Alam Sempurna! Skor: {score}/100
                </div>
                <p className="text-sm text-emerald-800">
                  Sekarang ayo selesaikan kuis terakhir pada Misi 5!
                </p>
              </div>
              <GameButton
                variant="amber"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => onComplete(score)}
              >
                Lanjut ke Kuis Misi 5
              </GameButton>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
