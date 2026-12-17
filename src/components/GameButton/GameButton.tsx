import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { UI_BUTTON_ASSETS } from '../../data/assets';

export type GameButtonVariant =
  | 'emerald'
  | 'amber'
  | 'orange'
  | 'sky'
  | 'earth'
  | 'cream'
  | 'danger'
  | 'ghost';

export type GameButtonSize = 'sm' | 'md' | 'lg';

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GameButtonVariant;
  size?: GameButtonSize;
  icon?: ReactNode;
  assetSrc?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<GameButtonVariant, string> = {
  emerald:
    'bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 text-white border-b-4 border-emerald-800 shadow-[0_6px_16px_rgba(5,150,105,0.32)]',
  amber:
    'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-amber-950 border-b-4 border-amber-700 shadow-[0_6px_16px_rgba(245,158,11,0.32)]',
  orange:
    'bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 text-white border-b-4 border-orange-800 shadow-[0_6px_16px_rgba(234,88,12,0.32)]',
  sky:
    'bg-gradient-to-b from-sky-400 via-sky-500 to-sky-600 text-white border-b-4 border-sky-800 shadow-[0_6px_16px_rgba(2,132,199,0.32)]',
  earth:
    'bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 text-amber-50 border-b-4 border-amber-950 shadow-[0_6px_16px_rgba(120,53,15,0.3)]',
  cream:
    'bg-gradient-to-b from-white via-amber-50 to-amber-100 text-emerald-950 border border-amber-300 border-b-4 border-b-amber-400 shadow-sm',
  danger:
    'bg-gradient-to-b from-rose-500 to-rose-600 text-white border-b-4 border-rose-800 shadow-md',
  ghost:
    'bg-white/85 hover:bg-white text-slate-800 border border-slate-200 border-b-4 border-b-slate-300 shadow-sm',
};

const SIZE_CLASSES: Record<GameButtonSize, string> = {
  sm: 'min-h-[44px] px-3.5 py-2 text-sm rounded-xl gap-2',
  md: 'min-h-[48px] px-5 py-2.5 text-base rounded-2xl gap-2.5',
  lg: 'min-h-[54px] px-6 py-3 text-base sm:text-lg rounded-2xl gap-3',
};

export function GameButton({
  variant = 'emerald',
  size = 'md',
  icon,
  assetSrc,
  children,
  className = '',
  disabled,
  type = 'button',
  ...rest
}: GameButtonProps) {
  const [assetFailed, setAssetFailed] = useState(false);
  const iconHeight = size === 'sm' ? 'h-5' : size === 'lg' ? 'h-7' : 'h-6';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`game-btn-3d inline-flex items-center justify-center font-display font-extrabold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {assetSrc && !assetFailed ? (
        <img
          src={assetSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setAssetFailed(true)}
          className={`${iconHeight} w-auto object-contain shrink-0 rounded-md drop-shadow-xs`}
        />
      ) : (
        icon && <span className="shrink-0 flex items-center">{icon}</span>
      )}
      <span>{children}</span>
    </button>
  );
}

interface StartBannerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * Uses the dedicated wide glossy green btn_mulai asset with crisp centered HTML/CSS text.
 */
export function StartBannerButton({
  children,
  className = '',
  type = 'button',
  disabled,
  ...rest
}: StartBannerButtonProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <GameButton variant="amber" size="lg" type={type} disabled={disabled} className={className} {...rest}>
        {children}
      </GameButton>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`game-btn-3d relative inline-flex items-center justify-center max-w-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 rounded-full disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      <img
        src={UI_BUTTON_ASSETS.mulai}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full max-w-[360px] sm:max-w-[410px] h-auto object-contain select-none drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)]"
      />
      <span className="absolute inset-0 flex items-center justify-center px-[21%] pb-0.5 font-display font-black text-sm sm:text-base md:text-lg text-white text-center leading-tight drop-shadow-[0_2px_4px_rgba(6,78,59,0.95)] tracking-tight">
        {children}
      </span>
    </button>
  );
}
