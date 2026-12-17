import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Droplets,
  Flag,
  Flame,
  Globe2,
  Layers,
  Lock,
  Medal,
  Mountain,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Trophy,
} from 'lucide-react';
import type { RewardItem } from '../../types/game';

interface RewardCardProps {
  reward: RewardItem;
  unlocked: boolean;
  highlight?: boolean;
}

function getRewardIcon(key: string) {
  switch (key) {
    case 'compass':
      return Compass;
    case 'globe':
      return Globe2;
    case 'flame':
      return Flame;
    case 'layers':
      return Layers;
    case 'droplets':
      return Droplets;
    case 'mountain':
      return Mountain;
    case 'star':
      return Star;
    case 'sparkles':
      return Sparkles;
    case 'trophy':
      return Trophy;
    case 'shield':
      return ShieldCheck;
    case 'sun':
      return Sun;
    case 'book':
      return BookOpen;
    case 'flag':
      return Flag;
    case 'check':
      return CheckCircle2;
    case 'medal':
      return Medal;
    default:
      return Award;
  }
}

const THEME_STYLES: Record<RewardItem['colorTheme'], string> = {
  emerald: 'from-emerald-400 to-emerald-600 text-white border-emerald-300',
  sky: 'from-sky-400 to-sky-600 text-white border-sky-300',
  amber: 'from-amber-300 to-amber-500 text-amber-950 border-amber-300',
  orange: 'from-orange-400 to-orange-600 text-white border-orange-300',
  gold: 'from-yellow-300 via-amber-400 to-amber-500 text-amber-950 border-yellow-300',
};

export function RewardCard({ reward, unlocked, highlight = false }: RewardCardProps) {
  const Icon = getRewardIcon(reward.iconKey);

  return (
    <article
      className={`rounded-3xl p-5 border-2 transition-all flex items-start gap-4 ${
        unlocked
          ? `bg-white border-amber-300 shadow-md ${highlight ? 'ring-4 ring-amber-200 animate-pop-in' : ''}`
          : 'bg-slate-50 border-slate-200 opacity-70'
      }`}
    >
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 shadow-sm ${
          unlocked
            ? `bg-gradient-to-b ${THEME_STYLES[reward.colorTheme]}`
            : 'bg-slate-200 border-slate-300 text-slate-500'
        }`}
      >
        {unlocked ? <Icon className="w-7 h-7" /> : <Lock className="w-6 h-6" />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wide">
            {reward.category === 'utama'
              ? 'Penghargaan Utama'
              : reward.category === 'medali'
                ? 'Medali Misi'
                : 'Lencana'}
          </span>
          <span
            className={`inline-flex items-center gap-1 text-xs font-extrabold ${
              unlocked ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            {unlocked ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                Diperoleh
              </>
            ) : (
              'Terkunci'
            )}
          </span>
        </div>

        <h3 className="font-display font-extrabold text-base text-slate-900 leading-snug">
          {reward.title}
        </h3>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{reward.description}</p>
      </div>
    </article>
  );
}
