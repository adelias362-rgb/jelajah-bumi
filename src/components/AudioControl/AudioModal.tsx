import { Music, Sparkles, Volume2, VolumeX, X, Mic } from 'lucide-react';
import type { AudioSettings } from '../../types/game';
import { GameButton } from '../GameButton/GameButton';

interface AudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AudioSettings;
  speechSupported: boolean;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onToggleVoice: () => void;
  onVolumeChange: (val: number) => void;
  onPlayTestSfx: () => void;
}

export function AudioModal({
  isOpen,
  onClose,
  settings,
  speechSupported,
  onToggleMusic,
  onToggleSfx,
  onToggleVoice,
  onVolumeChange,
  onPlayTestSfx,
}: AudioModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-modal-title"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-emerald-200 shadow-2xl p-6 animate-pop-in">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Volume2 className="w-5 h-5" />
            </span>
            <div>
              <h2 id="audio-modal-title" className="font-display font-extrabold text-xl text-slate-900">
                Pengaturan Audio
              </h2>
              <p className="text-xs text-slate-500">Atur musik, efek suara, dan narasi</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan audio"
            className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 my-5">
          {/* Musik Latar */}
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-3">
              <Music className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <div className="font-bold text-slate-800 text-sm">Musik Latar</div>
                <div className="text-xs text-slate-500">Melodi petualangan lembut</div>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleMusic}
              className={`min-w-[84px] px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                settings.musicEnabled
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {settings.musicEnabled ? 'AKTIF' : 'MATI'}
            </button>
          </div>

          {/* Efek Suara */}
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <div className="font-bold text-slate-800 text-sm">Efek Suara</div>
                <div className="text-xs text-slate-500">Suara tombol, benar/salah, dan hadiah</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onToggleSfx();
                if (!settings.sfxEnabled) {
                  window.setTimeout(onPlayTestSfx, 60);
                }
              }}
              className={`min-w-[84px] px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                settings.sfxEnabled
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {settings.sfxEnabled ? 'AKTIF' : 'MATI'}
            </button>
          </div>

          {/* Narasi Suara */}
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-3">
              <Mic className="w-5 h-5 text-sky-600 shrink-0" />
              <div>
                <div className="font-bold text-slate-800 text-sm">Narasi Bahasa Indonesia</div>
                <div className="text-xs text-slate-500">
                  {speechSupported
                    ? 'Membacakan teks materi secara otomatis'
                    : 'Browser tidak mendukung pembacaan suara'}
                </div>
              </div>
            </div>
            <button
              type="button"
              disabled={!speechSupported}
              onClick={onToggleVoice}
              className={`min-w-[84px] px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors disabled:opacity-50 ${
                settings.voiceEnabled
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {settings.voiceEnabled ? 'AKTIF' : 'MATI'}
            </button>
          </div>

          {/* Kontrol Volume */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="volume-slider" className="font-bold text-slate-800 text-sm flex items-center gap-2">
                {settings.volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-slate-500" />
                ) : (
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                )}
                <span>Volume Suara</span>
              </label>
              <span className="text-xs font-extrabold text-emerald-700 tabular-nums">
                {Math.round(settings.volume * 100)}%
              </span>
            </div>
            <input
              id="volume-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer h-2"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <GameButton variant="emerald" size="md" onClick={onClose} className="w-full">
            Simpan &amp; Tutup
          </GameButton>
        </div>
      </div>
    </div>
  );
}
