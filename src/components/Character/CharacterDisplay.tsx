import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CHARACTER_ASSETS, getCharacterImage } from '../../data/assets';
import type { CharacterId, CharacterPose } from '../../types/game';

interface CharacterDisplayProps {
  character: CharacterId;
  pose?: CharacterPose;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  float?: boolean;
}

export function CharacterDisplay({
  character,
  pose = 'encouraging',
  className = '',
  size = 'md',
  float = false,
}: CharacterDisplayProps) {
  const [imgError, setImgError] = useState(false);
  const src = getCharacterImage(character, pose);
  const meta = CHARACTER_ASSETS[character];

  const sizeClass =
    size === 'sm'
      ? 'h-28 sm:h-32'
      : size === 'lg'
        ? 'h-56 sm:h-72 lg:h-80'
        : 'h-40 sm:h-52';

  if (imgError) {
    return (
      <div
        className={`${sizeClass} aspect-[3/4] rounded-3xl bg-emerald-100 border-2 border-emerald-300 flex flex-col items-center justify-center p-3 text-center ${className}`}
      >
        <span className="font-display font-extrabold text-emerald-900 text-lg">{meta.name}</span>
        <span className="text-xs text-emerald-700">{meta.role}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${meta.name} - ${meta.role}`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${sizeClass} w-auto object-contain select-none drop-shadow-[0_12px_18px_rgba(6,40,25,0.28)] ${
        float ? 'animate-float' : ''
      } ${className}`}
    />
  );
}

interface CharacterDialogueCardProps {
  character: CharacterId;
  pose?: CharacterPose;
  title?: string;
  message: string;
  onSpeak?: () => void;
  isSpeaking?: boolean;
}

export function CharacterDialogueCard({
  character,
  pose = 'explaining',
  title,
  message,
  onSpeak,
  isSpeaking = false,
}: CharacterDialogueCardProps) {
  const meta = CHARACTER_ASSETS[character];

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-emerald-200 shadow-lg">
      <div className="shrink-0">
        <CharacterDisplay character={character} pose={pose} size="md" />
      </div>
      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 mb-2">
          <div>
            <span className="font-display font-extrabold text-emerald-800 text-lg">
              {meta.name}
            </span>
            <span className="text-slate-400 mx-2" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-semibold text-slate-500">{title ?? meta.role}</span>
          </div>
          {onSpeak && (
            <button
              type="button"
              onClick={onSpeak}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer min-h-[36px] ${
                isSpeaking
                  ? 'bg-amber-500 text-amber-950'
                  : 'bg-sky-100 text-sky-900 hover:bg-sky-200'
              }`}
              aria-label={isSpeaking ? 'Hentikan narasi suara' : 'Bacakan teks ini'}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isSpeaking ? 'Hentikan Suara' : 'Bacakan'}</span>
            </button>
          )}
        </div>
        <p className="text-slate-700 text-base sm:text-lg leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
