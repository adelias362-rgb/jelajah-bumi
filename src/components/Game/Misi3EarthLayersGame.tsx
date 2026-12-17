import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, RotateCcw } from 'lucide-react';
import { calculateScoreScale100 } from '../../utils/scoring';
import { GameButton } from '../GameButton/GameButton';

interface EarthLayerDef {
  id: 'kerak' | 'mantel' | 'inti_luar' | 'inti_dalam';
  order: number;
  name: string;
  characteristic: string;
  color: string;
}

const LAYERS: EarthLayerDef[] = [
  {
    id: 'kerak',
    order: 1,
    name: 'Kerak Bumi',
    characteristic: 'Lapisan terluar paling tipis (5–70 km), berupa batuan padat tempat kita tinggal.',
    color: 'bg-amber-800 text-amber-50 border-amber-950',
  },
  {
    id: 'mantel',
    order: 2,
    name: 'Mantel Bumi',
    characteristic: 'Lapisan paling tebal (~2.900 km) berisi batuan panas kental penghasil magma.',
    color: 'bg-orange-600 text-white border-orange-800',
  },
  {
    id: 'inti_luar',
    order: 3,
    name: 'Inti Luar',
    characteristic: 'Tersusun atas logam besi dan nikel berbentuk cair sangat panas.',
    color: 'bg-amber-500 text-amber-950 border-amber-700',
  },
  {
    id: 'inti_dalam',
    order: 4,
    name: 'Inti Dalam',
    characteristic: 'Pusat Bumi paling panas, berupa logam besi-nikel padat akibat tekanan ekstrem.',
    color: 'bg-yellow-200 text-amber-950 border-amber-400',
  },
];

interface Misi3EarthLayersGameProps {
  onComplete: (score: number) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong') => void;
}

export function Misi3EarthLayersGame({ onComplete, onPlaySfx }: Misi3EarthLayersGameProps) {
  const [step, setStep] = useState<'sequence' | 'match'>('sequence');
  const [placedOrder, setPlacedOrder] = useState<EarthLayerDef['id'][]>([]);
  const [selectedLayer, setSelectedLayer] = useState<EarthLayerDef['id'] | null>(null);
  const [matchedLayers, setMatchedLayers] = useState<EarthLayerDef['id'][]>([]);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  // Shuffled buttons for sequence
  const sequenceOptions = [LAYERS[2], LAYERS[0], LAYERS[3], LAYERS[1]];
  // Shuffled descriptions for matching
  const descOptions = [LAYERS[3], LAYERS[1], LAYERS[0], LAYERS[2]];

  const handlePickSequence = (layer: EarthLayerDef) => {
    if (placedOrder.includes(layer.id)) return;
    const nextExpectedOrder = placedOrder.length + 1;
    if (layer.order === nextExpectedOrder) {
      onPlaySfx('correct');
      setPlacedOrder((prev) => [...prev, layer.id]);
      setFeedback({
        text: `Benar! Urutan ke-${nextExpectedOrder} dari luar ke dalam adalah ${layer.name}.`,
        ok: true,
      });
    } else {
      onPlaySfx('wrong');
      setMistakes((m) => m + 1);
      setFeedback({
        text: `Bukan ${layer.name} dulu! Ingat urutan dari lapisan paling luar tempat kita berpijak hingga ke pusat Bumi.`,
        ok: false,
      });
    }
  };

  const handleMatchCharacteristic = (targetId: EarthLayerDef['id']) => {
    if (!selectedLayer || matchedLayers.includes(targetId)) return;
    if (selectedLayer === targetId) {
      onPlaySfx('correct');
      setMatchedLayers((prev) => [...prev, targetId]);
      setSelectedLayer(null);
      setFeedback({ text: 'Tepat! Karakteristik lapisan Bumi tersebut sudah benar.', ok: true });
    } else {
      onPlaySfx('wrong');
      setMistakes((m) => m + 1);
      setFeedback({ text: 'Karakteristik tersebut milik lapisan yang lain. Coba baca sekali lagi!', ok: false });
    }
  };

  const handleReset = () => {
    onPlaySfx('click');
    setStep('sequence');
    setPlacedOrder([]);
    setSelectedLayer(null);
    setMatchedLayers([]);
    setFeedback(null);
    setMistakes(0);
  };

  const totalItems = 8;
  const score = calculateScoreScale100(Math.max(1, totalItems - mistakes), totalItems);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className={step === 'sequence' ? 'text-amber-700' : 'text-emerald-700'}>
            Tahap 1: Susun Urutan Lapisan
          </span>
          <span className="text-slate-400">→</span>
          <span className={step === 'match' ? 'text-amber-700' : 'text-slate-400'}>
            Tahap 2: Cocokkan Karakteristik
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

      {step === 'sequence' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          {/* Interactive Cross-Section SVG */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-5 flex flex-col items-center">
            <div className="text-xs font-extrabold text-amber-950 mb-3">
              Penampang Bagian Dalam Bumi (Luar → Dalam)
            </div>
            <svg viewBox="0 0 240 240" className="w-56 h-56" aria-label="Penampang Interaktif Lapisan Bumi">
              {/* Kerak */}
              <circle
                cx="120"
                cy="120"
                r="108"
                fill={placedOrder.includes('kerak') ? '#78350f' : '#e2e8f0'}
                stroke="#ffffff"
                strokeWidth="3"
              />
              {/* Mantel */}
              <circle
                cx="120"
                cy="120"
                r="92"
                fill={placedOrder.includes('mantel') ? '#ea580c' : '#cbd5e1'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              {/* Inti Luar */}
              <circle
                cx="120"
                cy="120"
                r="54"
                fill={placedOrder.includes('inti_luar') ? '#f59e0b' : '#94a3b8'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              {/* Inti Dalam */}
              <circle
                cx="120"
                cy="120"
                r="26"
                fill={placedOrder.includes('inti_dalam') ? '#fef08a' : '#64748b'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text x="120" y="124" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e293b">
                {placedOrder.includes('inti_dalam') ? 'Inti Dalam' : '?'}
              </text>
            </svg>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              {placedOrder.map((id, i) => {
                const l = LAYERS.find((x) => x.id === id)!;
                return (
                  <span key={id} className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-xs font-extrabold text-slate-800">
                    {i + 1}. {l.name}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Choice Buttons */}
          <div className="space-y-3">
            <p className="text-sm font-bold text-slate-700">
              Ketuk nama lapisan secara berurutan dari lapisan PALING LUAR ke PALING DALAM:
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {sequenceOptions.map((layer) => {
                const done = placedOrder.includes(layer.id);
                return (
                  <button
                    key={layer.id}
                    type="button"
                    disabled={done}
                    onClick={() => handlePickSequence(layer)}
                    className={`p-4 rounded-2xl border-2 text-left font-display font-extrabold text-base flex items-center justify-between cursor-pointer disabled:cursor-default transition-all min-h-[54px] ${
                      done
                        ? `${layer.color} opacity-95`
                        : 'bg-white border-slate-200 hover:border-amber-500 text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Layers className="w-5 h-5" />
                      {layer.name}
                    </span>
                    {done && <CheckCircle2 className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>

            {placedOrder.length === 4 && (
              <GameButton
                variant="emerald"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  setFeedback(null);
                  setStep('match');
                }}
                className="w-full mt-2"
              >
                Lanjut Tahap 2: Cocokkan Karakteristik
              </GameButton>
            )}
          </div>
        </div>
      )}

      {step === 'match' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 font-medium">
            Ketuk nama <strong>Lapisan Bumi</strong> di kiri, lalu ketuk <strong>Karakteristiknya</strong> di kanan:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              {LAYERS.map((layer) => {
                const matched = matchedLayers.includes(layer.id);
                const selected = selectedLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    disabled={matched}
                    onClick={() => {
                      onPlaySfx('click');
                      setSelectedLayer(layer.id);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border-2 font-display font-extrabold text-sm sm:text-base transition-all cursor-pointer disabled:cursor-default min-h-[54px] ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75'
                        : selected
                          ? 'bg-amber-100 border-amber-500 text-amber-950 shadow-md'
                          : 'bg-white border-slate-200 hover:border-amber-400 text-slate-900'
                    }`}
                  >
                    {layer.order}. {layer.name}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {descOptions.map((layer) => {
                const matched = matchedLayers.includes(layer.id);
                return (
                  <button
                    key={layer.id}
                    type="button"
                    disabled={matched || !selectedLayer}
                    onClick={() => handleMatchCharacteristic(layer.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-medium transition-all cursor-pointer disabled:cursor-default min-h-[54px] ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                        : selectedLayer
                          ? 'bg-sky-50 border-sky-300 hover:border-sky-500 text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    {layer.characteristic}
                  </button>
                );
              })}
            </div>
          </div>

          {matchedLayers.length === 4 && (
            <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
              <div>
                <div className="font-display font-extrabold text-lg text-emerald-950">
                  Rahasia Struktur Bumi Terungkap! Skor: {score}/100
                </div>
                <p className="text-sm text-emerald-800">
                  Kamu berhasil menyusun dan mengenali sifat kerak, mantel, inti luar, dan inti dalam.
                </p>
              </div>
              <GameButton
                variant="amber"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => onComplete(score)}
              >
                Lanjut ke Kuis Misi 3
              </GameButton>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
