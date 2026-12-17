import {
  Award,
  BookOpen,
  Compass,
  HelpCircle,
  Home,
  Map,
  Pause,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import type { AudioSettings, PageId } from '../../types/game';

interface TopNavBarProps {
  currentPage: PageId;
  totalStars: number;
  completedCount: number;
  audio: AudioSettings;
  onNavigate: (page: PageId) => void;
  onOpenAudio: () => void;
  onOpenPause: () => void;
}

export function TopNavBar({
  currentPage,
  totalStars,
  completedCount,
  audio,
  onNavigate,
  onOpenAudio,
  onOpenPause,
}: TopNavBarProps) {
  const isMuted = !audio.musicEnabled && !audio.sfxEnabled && !audio.voiceEnabled;

  const navItems: Array<{
    id: PageId;
    label: string;
    icon: typeof Home;
    asset?: string;
    roundAsset?: boolean;
  }> = [
    { id: 'home', label: 'Beranda', icon: Home, asset: UI_BUTTON_ASSETS.home, roundAsset: true },
    { id: 'map', label: 'Peta', icon: Map },
    { id: 'petunjuk', label: 'Petunjuk', icon: HelpCircle, asset: UI_BUTTON_ASSETS.petunjuk },
    { id: 'tp', label: 'Tujuan', icon: BookOpen, asset: UI_BUTTON_ASSETS.tp },
    { id: 'rewards', label: 'Reward', icon: Award, asset: UI_BUTTON_ASSETS.reward },
  ];

  return (
    <header className="sticky top-0 z-40 print:hidden bg-emerald-950/92 backdrop-blur-md border-b border-emerald-800/70 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-xl px-1"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-emerald-950 flex items-center justify-center shadow-sm">
            <Compass className="w-5 h-5" />
          </span>
          <span className="font-display font-black text-lg sm:text-xl tracking-tight text-white">
            Jelajah Bumi
          </span>
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-amber-400 text-emerald-950 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/70 hover:text-white'
                }`}
              >
                {item.asset ? (
                  <img
                    src={item.asset}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className={`h-5 w-auto object-contain shrink-0 ${
                      item.roundAsset ? 'rounded-md bg-white/90 p-0.5' : ''
                    }`}
                  />
                ) : (
                  <Icon className="w-4 h-4 shrink-0" />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Progress Summary & Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-emerald-100 mr-1 whitespace-nowrap">
            <img
              src={UI_BUTTON_ASSETS.indicatorProgres}
              alt=""
              aria-hidden="true"
              className="w-6 h-6 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              {totalStars}/15
            </span>
            <span aria-hidden="true" className="hidden xl:inline text-emerald-600">
              ·
            </span>
            <span className="hidden xl:inline tabular-nums">{completedCount}/5 Misi</span>
          </div>

          <button
            type="button"
            onClick={onOpenAudio}
            aria-label="Pengaturan Audio"
            title="Pengaturan Audio"
            className="w-10 h-10 rounded-xl bg-emerald-800/90 hover:bg-emerald-700 text-white flex items-center justify-center cursor-pointer transition-colors border border-emerald-600/50 shrink-0"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-amber-300" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onOpenPause}
            aria-label="Jeda Permainan"
            title="Jeda Permainan"
            className="w-10 h-10 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 flex items-center justify-center cursor-pointer transition-colors shadow-sm shrink-0"
          >
            <Pause className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tablet/Mobile Compact Nav Row inside Header (< lg) */}
      <nav
        className="flex lg:hidden flex-wrap items-center justify-center gap-1.5 px-3 py-2 border-t border-emerald-800/60 bg-emerald-950/95"
        aria-label="Navigasi Seluler"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                active ? 'bg-amber-400 text-emerald-950' : 'text-emerald-100 hover:bg-emerald-800/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
