import { useState } from 'react';
import { ArrowRight, CheckCircle2, Droplets, Mountain, RotateCcw } from 'lucide-react';
import { calculateScoreScale100 } from '../../utils/scoring';
import { GameButton } from '../GameButton/GameButton';

interface SurfaceItem {
  id: string;
  name: string;
  hint: string;
  category: 'daratan' | 'perairan';
}

const ITEMS: SurfaceItem[] = [
  { id: 'i1', name: 'Pegunungan Jayawijaya', hint: 'Jajaran gunung tinggi di Papua', category: 'daratan' },
  { id: 'i2', name: 'Danau Toba', hint: 'Genangan air luas di Sumatera Utara', category: 'perairan' },
  { id: 'i3', name: 'Dataran Rendah Pantura', hint: 'Wilayah datar luas di utara Jawa', category: 'daratan' },
  { id: 'i4', name: 'Sungai Kapuas', hint: 'Aliran air tawar panjang di Kalimantan', category: 'perairan' },
  { id: 'i5', name: 'Lembah Baliem', hint: 'Cekungan subur di antara pegunungan', category: 'daratan' },
  { id: 'i6', name: 'Selat Sunda', hint: 'Laut sempit antara Jawa dan Sumatera', category: 'perairan' },
  { id: 'i7', name: 'Pantai Kuta', hint: 'Tepi daratan berpasir berbatasan laut', category: 'daratan' },
  { id: 'i8', name: 'Samudra Hindia', hint: 'Perairan asin sangat luas di selatan Jawa', category: 'perairan' },
];

interface Misi1SurfaceSortingGameProps {
  onComplete: (score: number) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong') => void;
}

export function Misi1SurfaceSortingGame({ onComplete, onPlaySfx }: Misi1SurfaceSortingGameProps) {
  const [placed, setPlaced] = useState<Record<string, 'daratan' | 'perairan'>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [attemptedWrongIds, setAttemptedWrongIds] = useState<Record<string, boolean>>({});

  const remaining = ITEMS.filter((item) => !placed[item.id]);
  const isFinished = remaining.length === 0;

  const placeItem = (itemId: string, targetZone: 'daratan' | 'perairan') => {
    const item = ITEMS.find((i) => i.id === itemId);
    if (!item || placed[itemId]) return;

    if (item.category === targetZone) {
      onPlaySfx('correct');
      setPlaced((prev) => ({ ...prev, [itemId]: targetZone }));
      setSelectedItemId(null);
      setFeedback({
        text: `Benar! ${item.name} termasuk wilayah ${targetZone === 'daratan' ? 'Daratan' : 'Perairan'}.`,
        ok: true,
      });
    } else {
      onPlaySfx('wrong');
      if (!attemptedWrongIds[itemId]) {
        setMistakes((m) => m + 1);
        setAttemptedWrongIds((prev) => ({ ...prev, [itemId]: true }));
      }
      setFeedback({
        text: `Belum tepat! Petunjuk: ${item.hint}. Coba periksa kategori satunya ya.`,
        ok: false,
      });
    }
  };

  const handleReset = () => {
    onPlaySfx('click');
    setPlaced({});
    setSelectedItemId(null);
    setFeedback(null);
    setMistakes(0);
    setAttemptedWrongIds({});
  };

  const finalScore = calculateScoreScale100(Math.max(0, ITEMS.length - mistakes), ITEMS.length);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-bold text-slate-700">
          Tersisa: <span className="text-emerald-700 font-extrabold tabular-nums">{remaining.length}</span> dari {ITEMS.length} kartu
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Ulangi Permainan</span>
        </button>
      </div>

      {/* Feedback Banner */}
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

      {/* Draggable / Clickable Pool */}
      {!isFinished && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="text-xs font-extrabold text-slate-600">
            Seret kartu ke kotak di bawah, atau ketuk kartu lalu ketuk kotak tujuannya:
          </div>
          <div className="flex flex-wrap gap-2.5">
            {remaining.map((item) => {
              const selected = selectedItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id);
                    setSelectedItemId(item.id);
                  }}
                  onClick={() => {
                    onPlaySfx('click');
                    setSelectedItemId((prev) => (prev === item.id ? null : item.id));
                  }}
                  className={`px-4 py-2.5 rounded-2xl border-2 text-left transition-all cursor-grab active:cursor-grabbing min-h-[48px] ${
                    selected
                      ? 'bg-amber-100 border-amber-500 text-amber-950 shadow-md scale-[1.02]'
                      : 'bg-white border-emerald-200 hover:border-emerald-400 text-slate-800 shadow-sm'
                  }`}
                >
                  <div className="font-display font-extrabold text-sm">{item.name}</div>
                  <div className="text-[11px] text-slate-500">{item.hint}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Drop / Tap Zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Daratan Zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain') || selectedItemId;
            if (id) placeItem(id, 'daratan');
          }}
          onClick={() => {
            if (selectedItemId) placeItem(selectedItemId, 'daratan');
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && selectedItemId) {
              e.preventDefault();
              placeItem(selectedItemId, 'daratan');
            }
          }}
          aria-label="Zona Daratan"
          className={`rounded-3xl p-5 border-2 border-dashed min-h-[210px] transition-colors cursor-pointer ${
            selectedItemId
              ? 'bg-emerald-50 border-emerald-500 hover:bg-emerald-100/70'
              : 'bg-emerald-50/60 border-emerald-300'
          }`}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <Mountain className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display font-extrabold text-lg text-emerald-950">
                Wilayah Daratan
              </h3>
              <p className="text-xs text-emerald-700">Gunung, dataran, lembah, pantai</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ITEMS.filter((i) => placed[i.id] === 'daratan').map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-emerald-300 text-xs font-bold text-emerald-900 shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                {item.name}
              </span>
            ))}
          </div>
        </div>

        {/* Perairan Zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain') || selectedItemId;
            if (id) placeItem(id, 'perairan');
          }}
          onClick={() => {
            if (selectedItemId) placeItem(selectedItemId, 'perairan');
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && selectedItemId) {
              e.preventDefault();
              placeItem(selectedItemId, 'perairan');
            }
          }}
          aria-label="Zona Perairan"
          className={`rounded-3xl p-5 border-2 border-dashed min-h-[210px] transition-colors cursor-pointer ${
            selectedItemId
              ? 'bg-sky-50 border-sky-500 hover:bg-sky-100/70'
              : 'bg-sky-50/60 border-sky-300'
          }`}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center">
              <Droplets className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display font-extrabold text-lg text-sky-950">
                Wilayah Perairan
              </h3>
              <p className="text-xs text-sky-700">Samudra, laut, selat, sungai, danau</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ITEMS.filter((i) => placed[i.id] === 'perairan').map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sky-300 text-xs font-bold text-sky-900 shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Completion Bar */}
      {isFinished && (
        <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
          <div>
            <div className="font-display font-extrabold text-lg text-emerald-950">
              Aktivitas Pengelompokan Selesai! Skor Aktivitas: {finalScore}/100
            </div>
            <p className="text-sm text-emerald-800">
              Kamu berhasil membedakan seluruh wilayah daratan dan perairan di Indonesia.
            </p>
          </div>
          <GameButton
            variant="amber"
            size="lg"
            icon={<ArrowRight className="w-5 h-5" />}
            onClick={() => onComplete(finalScore)}
          >
            Lanjut ke Kuis Misi 1
          </GameButton>
        </div>
      )}
    </div>
  );
}
