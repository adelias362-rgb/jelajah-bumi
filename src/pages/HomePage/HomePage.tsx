import { Award, BookOpen, Compass, HelpCircle, Volume2, VolumeX } from 'lucide-react';
import {
  BACKGROUND_ASSETS,
  CHARACTER_ASSETS,
  CHARACTER_MARKER_ASSETS,
  UI_BUTTON_ASSETS,
} from '../../data/assets';
import type { AudioSettings, CharacterId, PageId, StudentProgress } from '../../types/game';
import { CharacterDisplay } from '../../components/Character/CharacterDisplay';
import { GameButton, StartBannerButton } from '../../components/GameButton/GameButton';

interface HomePageProps {
  progress: StudentProgress;
  totalStars: number;
  audio: AudioSettings;
  onStartAdventure: () => void;
  onNavigate: (page: PageId) => void;
  onOpenAudio: () => void;
  onSetName: (name: string) => void;
  onSelectCharacter: (char: CharacterId) => void;
}

export function HomePage({
  progress,
  totalStars,
  audio,
  onStartAdventure,
  onNavigate,
  onOpenAudio,
  onSetName,
  onSelectCharacter,
}: HomePageProps) {
  const isMuted = !audio.musicEnabled && !audio.sfxEnabled && !audio.voiceEnabled;
  const hasExistingProgress = progress.completedMissions.length > 0;

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col">
      {/* Background Homepage Asset */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.01]"
        style={{ backgroundImage: `url(${BACKGROUND_ASSETS.home})` }}
        aria-hidden="true"
      />
      {/* Measured scrim for crisp text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-sky-950/60 via-emerald-950/35 to-emerald-950/85"
        aria-hidden="true"
      />

      {/* Top Utility Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-emerald-950 flex items-center justify-center shadow-lg">
            <Compass className="w-6 h-6" />
          </span>
          <div className="text-white">
            <div className="font-display font-black text-xl leading-none tracking-tight">
              Jelajah Bumi
            </div>
            <div className="text-xs font-medium text-amber-200 mt-0.5">
              IPAS Kelas V SD · Petualangan Edukatif
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {hasExistingProgress && (
            <button
              type="button"
              onClick={() => onNavigate('rewards')}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 hover:bg-white text-emerald-950 text-xs font-extrabold shadow-md cursor-pointer transition-colors"
            >
              <img
                src={UI_BUTTON_ASSETS.indicatorProgres}
                alt=""
                aria-hidden="true"
                className="w-6 h-6 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="tabular-nums">
                {progress.completedMissions.length}/5 Misi · {totalStars} Bintang
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAudio}
            aria-label="Kontrol Audio"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white/92 hover:bg-white text-emerald-950 font-bold text-sm shadow-md cursor-pointer transition-colors min-h-[44px]"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-rose-600" />
            ) : (
              <Volume2 className="w-5 h-5 text-emerald-700" />
            )}
            <span className="hidden sm:inline">Audio</span>
          </button>
        </div>
      </header>

      {/* Main Hero Content */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Column: Title, Intro, Player Setup, Primary CTA */}
        <section className="w-full lg:w-[54%] space-y-6 text-center lg:text-left">
          <div className="space-y-3">
            <p className="text-sm sm:text-base font-bold text-amber-300 tracking-wide">
              Media Pembelajaran Interaktif · Kelas V Sekolah Dasar
            </p>
            <h1
              className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
              style={{ textWrap: 'balance' }}
            >
              Jelajah Bumi: Petualangan Mengenal Bumi
            </h1>
            <p className="text-base sm:text-lg text-emerald-50 max-w-xl mx-auto lg:mx-0 leading-relaxed drop-shadow-sm">
              Ikuti perjalanan seru bersama Arka, Luna, dan Bumi! Jelajahi wajah Bumi, temukan rahasia di dalam perut Bumi, ikuti perjalanan siklus air, dan rancang bentang alam Indonesia.
            </p>
          </div>

          {/* Optional Nickname & Companion Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-5 border border-emerald-100 shadow-xl max-w-xl mx-auto lg:mx-0 text-left space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
              <div>
                <label
                  htmlFor="explorer-name"
                  className="block text-xs font-extrabold text-emerald-900 mb-1.5"
                >
                  Nama Panggilan Penjelajah (Opsional)
                </label>
                <input
                  id="explorer-name"
                  type="text"
                  maxLength={32}
                  value={progress.studentName}
                  onChange={(e) => onSetName(e.target.value)}
                  placeholder="Contoh: Bintang atau Naya"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-slate-900 text-sm font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <span className="block text-xs font-extrabold text-emerald-900 mb-1.5">
                  Pilih Pemandu Peta
                </span>
                <div className="grid grid-cols-3 gap-1.5 bg-emerald-50 p-1 rounded-xl border border-emerald-200">
                  {(['arka', 'luna', 'bumi'] as CharacterId[]).map((charId) => {
                    const active = progress.activeCharacter === charId;
                    return (
                      <button
                        key={charId}
                        type="button"
                        onClick={() => onSelectCharacter(charId)}
                        className={`min-w-0 py-1.5 px-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors flex flex-col sm:flex-row items-center justify-center gap-1 ${
                          active
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'text-emerald-900 hover:bg-emerald-100'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full overflow-hidden bg-white shrink-0">
                          <img
                            src={CHARACTER_MARKER_ASSETS[charId]}
                            alt=""
                            aria-hidden="true"
                            className="w-full h-full object-cover object-top scale-110"
                            referrerPolicy="no-referrer"
                          />
                        </span>
                        <span className="truncate">{CHARACTER_ASSETS[charId].name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-stretch gap-2.5 pt-1">
              <GameButton
                variant="cream"
                size="sm"
                icon={<HelpCircle className="w-4 h-4 text-sky-700" />}
                assetSrc={UI_BUTTON_ASSETS.petunjuk}
                onClick={() => onNavigate('petunjuk')}
                className="flex-1 min-w-[130px]"
              >
                Petunjuk
              </GameButton>
              <GameButton
                variant="cream"
                size="sm"
                icon={<BookOpen className="w-4 h-4 text-emerald-700" />}
                assetSrc={UI_BUTTON_ASSETS.tp}
                onClick={() => onNavigate('tp')}
                className="flex-1 min-w-[165px]"
              >
                Tujuan Belajar
              </GameButton>
              <GameButton
                variant="cream"
                size="sm"
                icon={<Award className="w-4 h-4 text-amber-600" />}
                assetSrc={UI_BUTTON_ASSETS.reward}
                onClick={() => onNavigate('rewards')}
                className="flex-1 min-w-[130px]"
              >
                Reward
              </GameButton>
            </div>
          </div>

          {/* Primary CTA: Moved outside directly below the white card */}
          <div className="max-w-xl mx-auto lg:mx-0 flex justify-center lg:justify-start pt-1">
            <StartBannerButton onClick={onStartAdventure} className="w-full sm:w-auto">
              {hasExistingProgress ? 'Lanjutkan Petualangan' : 'Mulai Petualangan'}
            </StartBannerButton>
          </div>
        </section>

        {/* Right Column: Three Main Characters Trio */}
        <section
          className="w-full lg:w-[46%] flex items-end justify-center pt-2 lg:pt-8"
          aria-label="Karakter Utama Petualangan"
        >
          <div className="relative flex items-end justify-center gap-1 sm:gap-2 max-w-lg w-full">
            <div className="relative z-10 -mr-4 sm:-mr-6">
              <CharacterDisplay
                character="arka"
                pose="encouraging"
                size="lg"
                className="h-48 sm:h-64 lg:h-72"
              />
            </div>
            <div className="relative z-20 mb-2">
              <CharacterDisplay
                character="bumi"
                pose="idle"
                size="md"
                float
                className="h-36 sm:h-48 lg:h-56"
              />
            </div>
            <div className="relative z-10 -ml-4 sm:-ml-6">
              <CharacterDisplay
                character="luna"
                pose="encouraging"
                size="lg"
                className="h-48 sm:h-64 lg:h-72"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer Info */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pb-5 text-center lg:text-left">
        <p className="text-xs sm:text-sm text-emerald-100/90 font-medium">
          5 Misi Petualangan · Simulasi &amp; Permainan Interaktif · Kuis dengan Pembahasan · Progres Tersimpan Otomatis
        </p>
      </footer>
    </div>
  );
}
