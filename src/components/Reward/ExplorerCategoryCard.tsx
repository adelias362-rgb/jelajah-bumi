import type { ExplorerCategoryId, ExplorerCategoryInfo } from '../../types/game';
import { EXPLORER_CATEGORIES } from '../../utils/scoring';

export function ExplorerCategoryEmblem({
  categoryId,
  size = 'md',
}: {
  categoryId: ExplorerCategoryId;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dim = size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16';

  if (categoryId === 'agung') {
    return (
      <svg viewBox="0 0 96 96" className={dim} aria-hidden="true">
        <defs>
          <radialGradient id="agung-bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="65%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </radialGradient>
        </defs>
        <circle cx="48" cy="48" r="44" fill="url(#agung-bg)" stroke="#fef9c3" strokeWidth="4" />
        <path
          d="M20 56 C18 70, 30 82, 48 84 C66 82, 78 70, 76 56"
          fill="none"
          stroke="#fef9c3"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <polygon
          points="48,17 55,34 73,35 59,47 64,65 48,55 32,65 37,47 23,35 41,34"
          fill="#ffffff"
          stroke="#b45309"
          strokeWidth="2.5"
        />
        <circle cx="48" cy="44" r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
      </svg>
    );
  }

  if (categoryId === 'tangguh') {
    return (
      <svg viewBox="0 0 96 96" className={dim} aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#ea580c" stroke="#fed7aa" strokeWidth="4" />
        <path d="M48 16 L74 28 V48 C74 64, 62 76, 48 82 C34 76, 22 64, 22 48 V28 Z" fill="#fff7ed" />
        <path d="M30 60 L44 38 L54 52 L60 44 L68 60 Z" fill="#0f766e" />
        <circle cx="62" cy="33" r="5" fill="#f59e0b" />
      </svg>
    );
  }

  if (categoryId === 'muda') {
    return (
      <svg viewBox="0 0 96 96" className={dim} aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#0284c7" stroke="#bae6fd" strokeWidth="4" />
        <circle cx="48" cy="48" r="28" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />
        <polygon points="48,22 54,48 48,44 42,48" fill="#ef4444" />
        <polygon points="48,74 54,48 48,52 42,48" fill="#0284c7" />
        <circle cx="48" cy="48" r="5" fill="#f59e0b" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 96" className={dim} aria-hidden="true">
      <circle cx="48" cy="48" r="44" fill="#059669" stroke="#a7f3d0" strokeWidth="4" />
      <circle cx="48" cy="48" r="26" fill="#ecfdf5" />
      <path d="M48 68 V42" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
      <path d="M48 52 C36 52, 32 42, 34 33 C44 33, 50 40, 48 52 Z" fill="#10b981" />
      <path d="M48 46 C60 46, 64 36, 62 27 C52 27, 46 34, 48 46 Z" fill="#34d399" />
    </svg>
  );
}

interface ExplorerCategoryCardProps {
  badgeCount: number;
  category: ExplorerCategoryInfo;
  showAllTiers?: boolean;
}

const CARD_TONE: Record<string, string> = {
  pemula: 'from-emerald-50 to-teal-50 border-emerald-300 text-emerald-950',
  muda: 'from-sky-50 to-cyan-50 border-sky-300 text-sky-950',
  tangguh: 'from-orange-50 to-amber-50 border-orange-300 text-orange-950',
  agung: 'from-yellow-50 via-amber-50 to-amber-100 border-amber-400 text-amber-950',
};

export function ExplorerCategoryCard({
  badgeCount,
  category,
  showAllTiers = false,
}: ExplorerCategoryCardProps) {
  const pct = Math.min(100, Math.round((badgeCount / 15) * 100));

  return (
    <div
      className={`rounded-3xl p-5 sm:p-6 border-2 bg-gradient-to-br shadow-md space-y-4 ${
        CARD_TONE[category.id] ?? CARD_TONE.pemula
      }`}
    >
      <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <div className="shrink-0 drop-shadow-md">
          <ExplorerCategoryEmblem categoryId={category.id} size="md" />
        </div>

        <div className="flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider opacity-80">
              Kategori Penjelajah Saat Ini ({category.rangeLabel})
            </span>
            <span className="px-3 py-1 rounded-xl bg-white/90 border border-current/20 text-xs font-black tabular-nums shadow-xs">
              {badgeCount}/15 Lencana
            </span>
          </div>

          <h2 className="font-display font-black text-xl sm:text-2xl tracking-tight">
            {category.title}
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed opacity-90">{category.description}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="w-full h-3 rounded-full bg-white/80 border border-current/15 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-amber-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] font-bold opacity-75">
          <span>0 Lencana</span>
          <span>5 Lencana</span>
          <span>10 Lencana</span>
          <span>15 Lencana</span>
        </div>
      </div>

      {showAllTiers && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          {EXPLORER_CATEGORIES.map((tier) => {
            const isCurrent = tier.id === category.id;
            const reached = badgeCount >= tier.minBadges;
            return (
              <div
                key={tier.id}
                className={`p-3 rounded-2xl border flex items-center gap-2.5 ${
                  isCurrent
                    ? 'bg-white border-amber-400 ring-2 ring-amber-300 shadow-sm'
                    : reached
                      ? 'bg-white/80 border-emerald-200'
                      : 'bg-white/45 border-slate-200 opacity-75'
                }`}
              >
                <ExplorerCategoryEmblem categoryId={tier.id} size="sm" />
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-xs leading-tight">
                    {tier.title}
                  </div>
                  <div className="text-[11px] font-bold opacity-75 mt-0.5">{tier.rangeLabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
