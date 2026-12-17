import { Sparkles, X } from 'lucide-react';
import type { ExplorerCategoryInfo } from '../../types/game';
import { GameButton } from '../GameButton/GameButton';
import { ExplorerCategoryEmblem } from '../Reward/ExplorerCategoryCard';

interface CelebrationOverlayProps {
  isOpen: boolean;
  category: ExplorerCategoryInfo | null;
  badgeCount: number;
  isGrandFinal?: boolean;
  onClose: () => void;
}

export function CelebrationOverlay({
  isOpen,
  category,
  badgeCount,
  isGrandFinal = false,
  onClose,
}: CelebrationOverlayProps) {
  if (!isOpen || !category) return null;

  const isSupreme = category.id === 'agung' || badgeCount >= 15;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
    >
      <div className="relative w-full max-w-lg rounded-3xl border-4 border-amber-300 bg-gradient-to-b from-amber-50 via-white to-emerald-50 p-6 sm:p-8 shadow-[0_0_60px_rgba(251,191,36,0.45)] text-center space-y-5 animate-pop-in overflow-hidden">
        {/* Golden radiant glow */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-amber-300/35 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Skip / Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Lewati animasi penghargaan"
          className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-amber-100 text-slate-700 text-xs font-bold border border-slate-200 cursor-pointer"
        >
          <span>Lewati</span>
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="relative z-10 flex flex-col items-center space-y-4 pt-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-200/90 text-amber-950 text-xs font-black tracking-wide">
            <Sparkles className="w-4 h-4 text-amber-700" />
            <span>
              {isSupreme
                ? 'PENCAPAIAN TERTINGGI · 15/15 LENCANA'
                : isGrandFinal
                  ? 'SELAMAT MENYELESAIKAN PETUALANGAN!'
                  : 'KATEGORI PENGHARGAAN BARU TERBUKA!'}
            </span>
          </div>

          <div className="animate-float drop-shadow-[0_10px_24px_rgba(245,158,11,0.45)]">
            <ExplorerCategoryEmblem categoryId={category.id} size="lg" />
          </div>

          {isSupreme ? (
            <h2
              id="celebration-title"
              className="font-display font-black text-2xl sm:text-3xl text-amber-950 leading-tight"
            >
              SELAMAT! KAMU TELAH MENJADI PENJELAJAH AGUNG BUMI!
            </h2>
          ) : (
            <h2
              id="celebration-title"
              className="font-display font-black text-2xl sm:text-3xl text-slate-900 leading-tight"
            >
              Selamat! Kamu Meraih Gelar {category.title}!
            </h2>
          )}

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-md">
            {category.description}
          </p>

          <div className="px-4 py-2 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-display font-extrabold text-sm tabular-nums">
            Koleksi Lencana: {badgeCount} / 15 Lencana
          </div>

          <GameButton variant="amber" size="lg" onClick={onClose} className="w-full sm:w-auto">
            Lanjutkan Petualangan
          </GameButton>
        </div>
      </div>
    </div>
  );
}
