import { useState } from 'react';
import { Home, Map, Play, RotateCcw, Trash2, Volume2, X } from 'lucide-react';
import { GameButton } from '../GameButton/GameButton';

interface PauseModalProps {
  isOpen: boolean;
  isInMission: boolean;
  onResume: () => void;
  onOpenAudio: () => void;
  onGoToMap: () => void;
  onGoHome: () => void;
  onRestartMission?: () => void;
  onResetAllProgress: () => void;
}

export function PauseModal({
  isOpen,
  isInMission,
  onResume,
  onOpenAudio,
  onGoToMap,
  onGoHome,
  onRestartMission,
  onResetAllProgress,
}: PauseModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-amber-300 shadow-2xl p-6 animate-pop-in">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 id="pause-modal-title" className="font-display font-extrabold text-2xl text-slate-900">
              Permainan Dijeda
            </h2>
            <p className="text-sm text-slate-500">Istirahat sejenak, progresmu tetap aman tersimpan.</p>
          </div>
          <button
            type="button"
            onClick={onResume}
            aria-label="Tutup menu jeda"
            className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!confirmReset ? (
          <div className="space-y-3 mt-5">
            <GameButton
              variant="emerald"
              size="lg"
              icon={<Play className="w-5 h-5" />}
              onClick={onResume}
              className="w-full"
            >
              Lanjutkan Bermain
            </GameButton>

            {isInMission && onRestartMission && (
              <GameButton
                variant="amber"
                size="md"
                icon={<RotateCcw className="w-5 h-5" />}
                onClick={onRestartMission}
                className="w-full"
              >
                Ulangi Misi Ini
              </GameButton>
            )}

            <GameButton
              variant="sky"
              size="md"
              icon={<Volume2 className="w-5 h-5" />}
              onClick={onOpenAudio}
              className="w-full"
            >
              Pengaturan Audio
            </GameButton>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <GameButton
                variant="cream"
                size="md"
                icon={<Map className="w-4 h-4" />}
                onClick={onGoToMap}
                className="w-full"
              >
                Ke Peta
              </GameButton>
              <GameButton
                variant="cream"
                size="md"
                icon={<Home className="w-4 h-4" />}
                onClick={onGoHome}
                className="w-full"
              >
                Beranda
              </GameButton>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 transition-colors flex items-center justify-center gap-2 cursor-pointer min-h-[42px]"
              >
                <Trash2 className="w-4 h-4" />
                <span>Mulai Ulang Semua Progres Petualangan</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-4">
            <h3 className="font-display font-extrabold text-lg text-rose-900">
              Yakin ingin menghapus semua progres?
            </h3>
            <p className="text-sm text-rose-800 leading-relaxed">
              Semua skor misi, bintang, medali, dan misi yang sudah terbuka akan kembali ke awal dari Base Camp.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <GameButton
                variant="danger"
                size="md"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="flex-1"
              >
                Ya, Mulai Ulang
              </GameButton>
              <GameButton
                variant="ghost"
                size="md"
                onClick={() => setConfirmReset(false)}
                className="flex-1"
              >
                Batal
              </GameButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
