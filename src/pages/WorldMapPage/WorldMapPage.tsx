import { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Crown,
  Droplets,
  Flame,
  Flag,
  Globe2,
  Layers,
  Lock,
  Mountain,
  Play,
  Sparkles,
  Star,
  Tent,
  X,
} from 'lucide-react';
import {
  BACKGROUND_ASSETS,
  CHARACTER_ASSETS,
  CHARACTER_MARKER_ASSETS,
  STATUS_MARKER_ASSETS,
  UI_BUTTON_ASSETS,
} from '../../data/assets';
import { BASE_CAMP_COORDS, MISSIONS, PEAK_COORDS } from '../../data/missions';
import type { CharacterId, MissionStatus, PageId, StudentProgress } from '../../types/game';
import { GameButton } from '../../components/GameButton/GameButton';
import { CharacterDisplay } from '../../components/Character/CharacterDisplay';

interface WorldMapPageProps {
  progress: StudentProgress;
  isPeakUnlocked: boolean;
  getMissionStatus: (id: number) => MissionStatus;
  onSelectMission: (missionId: number) => void;
  onOpenPeak: () => void;
  onSelectCharacter: (char: CharacterId) => void;
  onNavigate: (page: PageId) => void;
  onPlaySfx: (type: 'click' | 'unlock') => void;
}

const SEGMENT_PATHS = [
  // 0: Base Camp (140, 416) -> Misi 1 (250, 281)
  'M 140 416 C 145 340, 190 305, 250 281',
  // 1: Misi 1 (250, 281) -> Misi 2 (310, 219)
  'M 250 281 C 285 265, 325 245, 310 219',
  // 2: Misi 2 (310, 219) -> Misi 3 (390, 146)
  'M 310 219 C 345 190, 338 158, 390 146',
  // 3: Misi 3 (390, 146) -> Misi 4 (640, 208)
  'M 390 146 C 470 185, 535 235, 640 208',
  // 4: Misi 4 (640, 208) -> Misi 5 (790, 236)
  'M 640 208 C 700 222, 748 238, 790 236',
  // 5: Misi 5 (790, 236) -> Puncak Petualangan (870, 101)
  'M 790 236 C 835 195, 875 150, 870 101',
];

function getMissionIcon(id: number) {
  switch (id) {
    case 1:
      return Globe2;
    case 2:
      return Flame;
    case 3:
      return Layers;
    case 4:
      return Droplets;
    case 5:
      return Mountain;
    default:
      return Compass;
  }
}

export function WorldMapPage({
  progress,
  isPeakUnlocked,
  getMissionStatus,
  onSelectMission,
  onOpenPeak,
  onSelectCharacter,
  onNavigate,
  onPlaySfx,
}: WorldMapPageProps) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [isBaseCampOpen, setIsBaseCampOpen] = useState(false);

  const explorerMarkerCoords = (() => {
    if (isPeakUnlocked) return PEAK_COORDS;
    const activeMission = MISSIONS.find((m) => {
      const st = getMissionStatus(m.id);
      return st === 'ACTIVE' || st === 'AVAILABLE';
    });
    return activeMission ? activeMission.mapCoords : BASE_CAMP_COORDS;
  })();

  const getSegmentState = (segmentIndex: number): 'completed' | 'active' | 'locked' => {
    if (segmentIndex === 0) {
      return progress.completedMissions.includes(1) ? 'completed' : 'active';
    }
    if (segmentIndex <= 4) {
      const prevMissionDone = progress.completedMissions.includes(segmentIndex);
      const nextMissionDone = progress.completedMissions.includes(segmentIndex + 1);
      if (nextMissionDone) return 'completed';
      if (prevMissionDone) return 'active';
      return 'locked';
    }
    // segmentIndex === 5: Misi 5 -> Puncak
    if (progress.finaleCompleted) return 'completed';
    if (isPeakUnlocked) return 'active';
    return 'locked';
  };

  const handleMissionClick = (missionId: number, title: string) => {
    const status = getMissionStatus(missionId);
    if (status === 'LOCKED') {
      onPlaySfx('click');
      setLockedNotice(
        `Misi ${missionId} (${title}) masih terkunci! Selesaikan Misi ${missionId - 1} terlebih dahulu ya.`
      );
      return;
    }
    onPlaySfx('unlock');
    setLockedNotice(null);
    onSelectMission(missionId);
  };

  const handlePeakClick = () => {
    if (!isPeakUnlocked) {
      onPlaySfx('click');
      setLockedNotice(
        'Puncak Petualangan terbuka setelah kamu menyelesaikan seluruh Misi 1 sampai Misi 5!'
      );
      return;
    }
    onPlaySfx('unlock');
    setLockedNotice(null);
    onOpenPeak();
  };

  const companionMarkerImage = CHARACTER_MARKER_ASSETS[progress.activeCharacter];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 py-5 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Map Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-white">
          <div>
            <p className="text-xs sm:text-sm font-bold text-amber-300">
              {progress.studentName
                ? `Penjelajah ${progress.studentName} · Pilih Tujuanmu`
                : 'Pusat Navigasi Petualangan'}
            </p>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-white">
              Peta Petualangan Jelajah Bumi
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold shrink-0">
            <img
              src={UI_BUTTON_ASSETS.indicatorProgres}
              alt="Indikator Progres Misi"
              className="w-8 h-8 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="text-emerald-100">
              Progres: <strong className="text-amber-300 tabular-nums">{progress.completedMissions.length}/5 Misi Selesai</strong>
            </span>
            <span aria-hidden="true" className="text-emerald-600">·</span>
            <button
              type="button"
              onClick={() => onNavigate('rewards')}
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer py-1"
            >
              <img
                src={UI_BUTTON_ASSETS.reward}
                alt=""
                aria-hidden="true"
                className="h-5 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span>Lihat Koleksi Reward</span>
            </button>
          </div>
        </div>

        {/* Locked feedback banner */}
        {lockedNotice && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 bg-amber-100 border-2 border-amber-400 text-amber-950 px-4 py-3 rounded-2xl shadow-md animate-pop-in"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold">
              <Lock className="w-5 h-5 text-amber-700 shrink-0" />
              <span>{lockedNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              aria-label="Tutup pemberitahuan"
              className="p-1.5 rounded-xl hover:bg-amber-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Interactive World Map Canvas */}
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-4 border-amber-300/80 shadow-[0_20px_50px_rgba(0,0,0,0.45)] bg-emerald-950">
          <img
            src={BACKGROUND_ASSETS.worldMap}
            alt="Peta Petualangan Jelajah Bumi dengan tujuh lokasi petualangan"
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />

          {/* Dynamic SVG Path Overlay (pointer-events-none so map icons remain 100% clickable) */}
          <svg
            viewBox="0 0 1000 562.5"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {SEGMENT_PATHS.map((d, idx) => {
              const segState = getSegmentState(idx);
              if (segState === 'completed') {
                return (
                  <g key={idx}>
                    <path
                      d={d}
                      fill="none"
                      stroke="#b45309"
                      strokeWidth="11"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </g>
                );
              }
              if (segState === 'active') {
                return (
                  <g key={idx} filter="url(#gold-glow)">
                    <path
                      d={d}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="9"
                      strokeLinecap="round"
                      opacity="0.45"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#fef08a"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray="12 10"
                      className="animate-path-flow"
                    />
                  </g>
                );
              }
              return (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke="rgba(30, 41, 59, 0.55)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="8 10"
                />
              );
            })}
          </svg>

          {/* Node 0: Base Camp */}
          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              setIsBaseCampOpen(true);
            }}
            style={{ left: `${BASE_CAMP_COORDS.x}%`, top: `${BASE_CAMP_COORDS.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus-visible:outline-none"
            aria-label="Base Camp - Titik Awal Petualangan"
          >
            <div className="flex flex-col items-center">
              <span className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-600 border-2 border-white text-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Tent className="w-5 h-5 sm:w-7 sm:h-7" />
              </span>
              <span className="mt-1 px-2 py-0.5 rounded-lg bg-emerald-950/90 text-white text-[10px] sm:text-xs font-extrabold whitespace-nowrap shadow">
                Base Camp
              </span>
            </div>
          </button>

          {/* Nodes 1..5: Missions */}
          {MISSIONS.map((mission) => {
            const status = getMissionStatus(mission.id);
            const Icon = getMissionIcon(mission.id);
            const mp = progress.missionProgress[mission.id];

            const nodeStyle =
              status === 'COMPLETED'
                ? 'from-emerald-400 to-emerald-600 border-amber-300 text-white'
                : status === 'ACTIVE'
                  ? 'from-amber-300 to-amber-500 border-white text-amber-950 ring-4 ring-amber-300/70'
                  : status === 'AVAILABLE'
                    ? 'from-sky-400 to-sky-600 border-white text-white ring-4 ring-sky-200/60'
                    : 'from-slate-500 to-slate-700 border-slate-300 text-slate-200 opacity-85';

            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => handleMissionClick(mission.id, mission.title)}
                style={{ left: `${mission.mapCoords.x}%`, top: `${mission.mapCoords.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus-visible:outline-none"
                aria-label={`${mission.code}: ${mission.title} (${status})`}
              >
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <span
                      className={`w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-b border-2 shadow-xl flex items-center justify-center transition-transform group-hover:scale-110 ${nodeStyle}`}
                    >
                      {status === 'LOCKED' ? (
                        <Lock className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : (
                        <Icon className="w-5 h-5 sm:w-7 sm:h-7" />
                      )}
                    </span>

                    {/* Status corner indicator using official marker PNG */}
                    <img
                      src={STATUS_MARKER_ASSETS[status]}
                      alt={`Status ${status}`}
                      className="absolute -top-2.5 -right-2.5 w-7 h-7 sm:w-8 sm:h-8 object-contain drop-shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <span className="mt-1 px-2 py-0.5 rounded-lg bg-slate-950/90 text-white text-[10px] sm:text-xs font-extrabold whitespace-nowrap shadow">
                    Misi {mission.id}
                    {mp?.stars ? ` · ★${mp.stars}` : ''}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Node 6: Pos Akhir - Puncak Petualangan */}
          <button
            type="button"
            onClick={handlePeakClick}
            style={{ left: `${PEAK_COORDS.x}%`, top: `${PEAK_COORDS.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus-visible:outline-none"
            aria-label="Pos Akhir: Puncak Petualangan"
          >
            <div className="flex flex-col items-center">
              <div className="relative">
                <span
                  className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-b border-2 shadow-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                    isPeakUnlocked
                      ? 'from-yellow-300 via-amber-400 to-amber-500 border-white text-amber-950 ring-4 ring-yellow-200/80'
                      : 'from-slate-500 to-slate-700 border-slate-300 text-slate-200 opacity-85'
                  }`}
                >
                  {isPeakUnlocked ? (
                    progress.finalEvaluation.completed ? (
                      <Crown className="w-6 h-6 sm:w-8 sm:h-8" />
                    ) : (
                      <Flag className="w-6 h-6 sm:w-8 sm:h-8" />
                    )
                  ) : (
                    <Lock className="w-5 h-5 sm:w-6 sm:h-6" />
                  )}
                </span>

                <img
                  src={
                    STATUS_MARKER_ASSETS[
                      progress.finalEvaluation.completed
                        ? 'COMPLETED'
                        : isPeakUnlocked
                          ? 'ACTIVE'
                          : 'LOCKED'
                    ]
                  }
                  alt=""
                  aria-hidden="true"
                  className="absolute -top-2.5 -right-2.5 w-7 h-7 sm:w-8 sm:h-8 object-contain drop-shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="mt-1 px-2.5 py-0.5 rounded-lg bg-amber-950/90 text-amber-200 text-[10px] sm:text-xs font-extrabold whitespace-nowrap shadow">
                Pos Akhir · Puncak Petualangan
              </span>
            </div>
          </button>

          {/* Active Character Marker on Map using official character marker asset */}
          <div
            style={{
              left: `${explorerMarkerCoords.x}%`,
              top: `${Math.max(8, explorerMarkerCoords.y - 10)}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none transition-all duration-500"
          >
            <div className="animate-float flex flex-col items-center">
              <div className="w-12 h-12 sm:w-15 sm:h-15 rounded-full bg-sky-50 border-3 border-amber-400 shadow-[0_6px_16px_rgba(0,0,0,0.45)] overflow-hidden">
                <img
                  src={companionMarkerImage}
                  alt={`Penanda ${CHARACTER_ASSETS[progress.activeCharacter].name}`}
                  className="w-full h-full object-cover object-top scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-amber-400 -mt-0.5" />
            </div>
          </div>
        </div>

        {/* Accessible Mission List Cards Below Map (great for mobile & full title visibility) */}
        <section aria-label="Daftar Pos Petualangan" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MISSIONS.map((mission) => {
            const status = getMissionStatus(mission.id);
            const mp = progress.missionProgress[mission.id];
            const Icon = getMissionIcon(mission.id);
            const locked = status === 'LOCKED';

            const statusText =
              status === 'COMPLETED'
                ? 'Selesai'
                : status === 'ACTIVE'
                  ? 'Aktif'
                  : status === 'AVAILABLE'
                    ? 'Tersedia'
                    : 'Terkunci';

            return (
              <div
                key={mission.id}
                className={`rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3 ${
                  locked
                    ? 'bg-emerald-950/60 border-emerald-800/70 text-emerald-200/75'
                    : 'bg-white border-emerald-200 text-slate-900 shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        locked
                          ? 'bg-emerald-900 text-emerald-400'
                          : status === 'COMPLETED'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold opacity-80">
                        <img
                          src={STATUS_MARKER_ASSETS[status]}
                          alt=""
                          aria-hidden="true"
                          className="w-4 h-4 object-contain"
                          referrerPolicy="no-referrer"
                        />
                        <span>
                          {mission.code} · {statusText}
                        </span>
                      </div>
                      <h2 className="font-display font-extrabold text-base leading-snug">
                        {mission.title}
                      </h2>
                      <p className={`text-xs mt-0.5 ${locked ? 'text-emerald-300/70' : 'text-slate-600'}`}>
                        {mission.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-current/10">
                  <div className="flex items-center gap-1 text-xs font-bold tabular-nums">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          (mp?.stars ?? 0) >= s
                            ? 'text-amber-400 fill-amber-400'
                            : locked
                              ? 'text-emerald-800'
                              : 'text-slate-300'
                        }`}
                      />
                    ))}
                    {mp?.bestScore ? (
                      <span className="ml-1.5">Skor Terbaik: {mp.bestScore}</span>
                    ) : (
                      <span className="ml-1.5 opacity-75">Belum dikerjakan</span>
                    )}
                  </div>

                  <GameButton
                    variant={locked ? 'ghost' : status === 'COMPLETED' ? 'emerald' : 'amber'}
                    size="sm"
                    disabled={locked}
                    onClick={() => handleMissionClick(mission.id, mission.title)}
                  >
                    {locked ? 'Terkunci' : status === 'COMPLETED' ? 'Ulangi' : 'Buka Misi'}
                  </GameButton>
                </div>
              </div>
            );
          })}

          {/* Peak Summary Card */}
          <div
            className={`rounded-2xl p-4 border flex flex-col justify-between gap-3 ${
              isPeakUnlocked
                ? 'bg-gradient-to-br from-amber-50 to-yellow-100 border-amber-300 text-amber-950 shadow-md'
                : 'bg-emerald-950/60 border-emerald-800/70 text-emerald-200/75'
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  isPeakUnlocked
                    ? 'bg-amber-400 text-amber-950'
                    : 'bg-emerald-900 text-emerald-400'
                }`}
              >
                {isPeakUnlocked ? <Flag className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              </span>
              <div>
                <div className="text-xs font-extrabold opacity-75">
                  POS AKHIR ·{' '}
                  {progress.finalEvaluation.completed
                    ? `Selesai (Nilai ${progress.finalEvaluation.score})`
                    : isPeakUnlocked
                      ? 'Terbuka'
                      : 'Terkunci'}
                </div>
                <h2 className="font-display font-extrabold text-base leading-snug">
                  Puncak Petualangan
                </h2>
                <p className={`text-xs mt-0.5 ${isPeakUnlocked ? 'text-amber-900' : 'text-emerald-300/70'}`}>
                  Selesaikan Evaluasi Akhir 10 soal untuk meraih Trofi dan Sertifikat Digital Penjelajah Bumi.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-current/10">
              <GameButton
                variant={isPeakUnlocked ? 'amber' : 'ghost'}
                size="sm"
                disabled={!isPeakUnlocked}
                onClick={handlePeakClick}
              >
                {!isPeakUnlocked
                  ? 'Selesaikan 5 Misi'
                  : progress.finalEvaluation.completed
                    ? 'Lihat Hasil & Sertifikat'
                    : 'Menuju Pos Akhir'}
              </GameButton>
            </div>
          </div>
        </section>
      </div>

      {/* Base Camp Modal */}
      {isBaseCampOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="basecamp-title"
        >
          <div className="w-full max-w-lg bg-white rounded-3xl border-2 border-emerald-300 shadow-2xl p-6 animate-pop-in space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Tent className="w-6 h-6" />
                </span>
                <div>
                  <h2 id="basecamp-title" className="font-display font-extrabold text-xl text-slate-900">
                    Base Camp Penjelajah
                  </h2>
                  <p className="text-xs text-slate-500">Titik awal persiapan sebelum menjelajah</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBaseCampOpen(false)}
                aria-label="Tutup Base Camp"
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
              <CharacterDisplay
                character={progress.activeCharacter}
                pose={progress.activeCharacter === 'bumi' ? 'idle' : 'encouraging'}
                size="sm"
              />
              <div className="text-sm text-emerald-950 space-y-1">
                <div className="font-display font-extrabold text-base">
                  Pemandu Aktif: {CHARACTER_ASSETS[progress.activeCharacter].name}
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  {CHARACTER_ASSETS[progress.activeCharacter].description}
                </p>
              </div>
            </div>

            <div>
              <span className="block text-xs font-extrabold text-slate-700 mb-2">
                Ganti Penanda Karakter di Peta:
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['arka', 'luna', 'bumi'] as CharacterId[]).map((charId) => {
                  const selected = progress.activeCharacter === charId;
                  return (
                    <button
                      key={charId}
                      type="button"
                      onClick={() => {
                        onPlaySfx('click');
                        onSelectCharacter(charId);
                      }}
                      className={`p-3 rounded-2xl border-2 text-center cursor-pointer transition-all flex flex-col items-center gap-1.5 ${
                        selected
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-sky-50 border border-emerald-200">
                        <img
                          src={CHARACTER_MARKER_ASSETS[charId]}
                          alt={CHARACTER_ASSETS[charId].name}
                          className="w-full h-full object-cover object-top scale-110"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="font-display font-extrabold text-sm">
                        {CHARACTER_ASSETS[charId].name}
                      </div>
                      <div className="text-[11px] opacity-75">{CHARACTER_ASSETS[charId].role}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <GameButton variant="emerald" size="md" onClick={() => setIsBaseCampOpen(false)}>
                Siap Melanjutkan!
              </GameButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
