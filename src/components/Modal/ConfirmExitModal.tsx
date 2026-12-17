import { AlertTriangle, X } from 'lucide-react';
import { GameButton } from '../GameButton/GameButton';

interface ConfirmExitModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmExitModal({ isOpen, onConfirm, onCancel }: ConfirmExitModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-confirm-title"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-orange-300 shadow-2xl p-6 animate-pop-in">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </span>
            <h2 id="exit-confirm-title" className="font-display font-extrabold text-xl text-slate-900">
              Keluar dari Tantangan?
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog"
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          Kamu sedang berada di tengah aktivitas atau kuis misi ini. Jika keluar sekarang, jawaban pada sesi ini belum tersimpan. Yakin ingin keluar?
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <GameButton variant="emerald" size="md" onClick={onCancel} className="flex-1">
            Tetap di Sini
          </GameButton>
          <GameButton variant="orange" size="md" onClick={onConfirm} className="flex-1">
            Ya, Keluar
          </GameButton>
        </div>
      </div>
    </div>
  );
}
