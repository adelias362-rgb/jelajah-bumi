import { useState } from 'react';
import { ArrowRight, CheckCircle2, CloudRain, Droplets, RotateCcw, Sun, Trees } from 'lucide-react';
import { calculateScoreScale100 } from '../../utils/scoring';
import { GameButton } from '../GameButton/GameButton';

interface WaterStage {
  id: 'evaporasi' | 'kondensasi' | 'presipitasi' | 'infiltrasi';
  order: number;
  title: string;
  desc: string;
}

const STAGES: WaterStage[] = [
  {
    id: 'evaporasi',
    order: 1,
    title: 'Evaporasi',
    desc: 'Air laut & sungai menguap menjadi gas karena panas Matahari',
  },
  {
    id: 'kondensasi',
    order: 2,
    title: 'Kondensasi',
    desc: 'Uap air mendingin di langit menjadi titik-titik air awan',
  },
  {
    id: 'presipitasi',
    order: 3,
    title: 'Presipitasi',
    desc: 'Titik air di awan jatuh ke Bumi sebagai hujan',
  },
  {
    id: 'infiltrasi',
    order: 4,
    title: 'Infiltrasi',
    desc: 'Air hujan meresap ke dalam tanah dan mengalir kembali ke laut',
  },
];

interface Misi4WaterCycleSimGameProps {
  onComplete: (score: number) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong') => void;
}

export function Misi4WaterCycleSimGame({ onComplete, onPlaySfx }: Misi4WaterCycleSimGameProps) {
  const [sunHeat, setSunHeat] = useState(70);
  const [treeCover, setTreeCover] = useState(80);
  const [exploredLowTree, setExploredLowTree] = useState(false);
  const [exploredHighHeat, setExploredHighHeat] = useState(true);
  const [sequence, setSequence] = useState<WaterStage['id'][]>([]);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const stageButtons = [STAGES[2], STAGES[0], STAGES[3], STAGES[1]];

  const evaporationRate = sunHeat >= 65 ? 'Tinggi' : sunHeat >= 35 ? 'Sedang' : 'Rendah';
  const rainIntensity = sunHeat >= 60 ? 'Hujan Deras' : sunHeat >= 30 ? 'Hujan Sedang' : 'Gerimis Ringan';
  const infiltrationStatus =
    treeCover >= 60
      ? 'Resapan Baik (Cadangan Air Tanah Terjaga)'
      : treeCover >= 30
        ? 'Resapan Sedang'
        : 'Resapan Rendah (Berisiko Genangan/Banjir)';

  const handleHeatChange = (val: number) => {
    setSunHeat(val);
    if (val >= 75) setExploredHighHeat(true);
  };

  const handleTreeChange = (val: number) => {
    setTreeCover(val);
    if (val <= 30) setExploredLowTree(true);
  };

  const handlePickStage = (stage: WaterStage) => {
    if (sequence.includes(stage.id)) return;
    const expected = sequence.length + 1;
    if (stage.order === expected) {
      onPlaySfx('correct');
      setSequence((prev) => [...prev, stage.id]);
      setFeedback({
        text: `Benar! Tahap ke-${expected} adalah ${stage.title}: ${stage.desc}.`,
        ok: true,
      });
    } else {
      onPlaySfx('wrong');
      setMistakes((m) => m + 1);
      setFeedback({
        text: `Belum tepat! Urutan ke-${expected} bukan ${stage.title}. Amati simulasi dari panas Matahari hingga air meresap ke tanah.`,
        ok: false,
      });
    }
  };

  const handleReset = () => {
    onPlaySfx('click');
    setSunHeat(70);
    setTreeCover(80);
    setSequence([]);
    setFeedback(null);
    setMistakes(0);
  };

  const simScoreBonus = exploredHighHeat && exploredLowTree ? 0 : 0;
  const score = calculateScoreScale100(Math.max(1, 4 - mistakes + simScoreBonus), 4);
  const allOrdered = sequence.length === 4;

  return (
    <div className="space-y-6">
      {/* Two-Zone Educational Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left/Top Zone: Interactive Visual Stage */}
        <div className="lg:col-span-7 bg-gradient-to-b from-sky-100 to-sky-50 border-2 border-sky-200 rounded-3xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-extrabold text-sky-900 mb-2">
            <span>Simulasi Interaktif Siklus Air</span>
            <span>Ubah pengaturan di kanan untuk mengamati perubahan!</span>
          </div>

          <svg
            viewBox="0 0 520 260"
            className="w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-100 border border-sky-200"
            aria-label="Simulasi animasi siklus air"
          >
            {/* Sun */}
            <circle
              cx="68"
              cy="52"
              r={18 + sunHeat * 0.14}
              fill="#facc15"
              opacity={0.4 + sunHeat * 0.006}
            />
            <circle cx="68" cy="52" r={15 + sunHeat * 0.07} fill="#f59e0b" />
            <text x="68" y="92" fontSize="11" fontWeight="800" fill="#92400e" textAnchor="middle">
              Matahari ({sunHeat}%)
            </text>

            {/* Evaporation Arrows */}
            {sunHeat > 15 && (
              <g opacity={0.35 + sunHeat * 0.0065} stroke="#ffffff" strokeWidth="3" fill="none">
                <path d="M 80 195 Q 72 165 82 140" strokeDasharray="5 4" />
                <path d="M 115 195 Q 125 165 112 135" strokeDasharray="5 4" />
                <path d="M 150 195 Q 142 165 154 140" strokeDasharray="5 4" />
              </g>
            )}
            <text x="115" y="132" fontSize="10" fontWeight="800" fill="#0369a1" textAnchor="middle">
              Evaporasi
            </text>

            {/* Condensation Clouds */}
            <g transform={`translate(${240}, 45) scale(${0.85 + sunHeat * 0.0035})`}>
              <ellipse cx="45" cy="24" rx="44" ry="20" fill={sunHeat > 55 ? '#94a3b8' : '#ffffff'} />
              <circle cx="24" cy="18" r="18" fill={sunHeat > 55 ? '#cbd5e1' : '#ffffff'} />
              <circle cx="52" cy="12" r="22" fill={sunHeat > 55 ? '#94a3b8' : '#ffffff'} />
              <circle cx="76" cy="20" r="16" fill={sunHeat > 55 ? '#cbd5e1' : '#ffffff'} />
            </g>
            <text x="290" y="98" fontSize="10" fontWeight="800" fill="#1e293b" textAnchor="middle">
              Kondensasi (Awan)
            </text>

            {/* Precipitation Rain */}
            {sunHeat > 20 && (
              <g stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" opacity={0.3 + sunHeat * 0.007}>
                <line x1="365" y1="88" x2="358" y2="112" />
                <line x1="390" y1="92" x2="383" y2="116" />
                <line x1="415" y1="86" x2="408" y2="110" />
                <line x1="440" y1="94" x2="433" y2="118" />
                {sunHeat > 55 && (
                  <>
                    <line x1="378" y1="120" x2="371" y2="144" />
                    <line x1="404" y1="124" x2="397" y2="148" />
                    <line x1="428" y1="118" x2="421" y2="142" />
                  </>
                )}
              </g>
            )}
            <text x="415" y="75" fontSize="10" fontWeight="800" fill="#0369a1" textAnchor="middle">
              Presipitasi (Hujan)
            </text>

            {/* Mountain / Land & Sea */}
            <path d="M 190 215 L 330 135 L 520 155 L 520 260 L 190 260 Z" fill="#16a34a" />
            <rect x="0" y="205" width="215" height="55" fill="#0284c7" />
            <text x="105" y="236" fontSize="11" fontWeight="800" fill="#ffffff" textAnchor="middle">
              Laut &amp; Sungai
            </text>

            {/* Trees based on treeCover */}
            {treeCover >= 25 && (
              <g transform="translate(345, 130)">
                <rect x="7" y="16" width="5" height="12" fill="#78350f" />
                <circle cx="9.5" cy="12" r="11" fill="#15803d" />
              </g>
            )}
            {treeCover >= 55 && (
              <g transform="translate(390, 136)">
                <rect x="7" y="16" width="5" height="12" fill="#78350f" />
                <circle cx="9.5" cy="12" r="12" fill="#166534" />
              </g>
            )}
            {treeCover >= 80 && (
              <g transform="translate(442, 142)">
                <rect x="7" y="16" width="5" height="12" fill="#78350f" />
                <circle cx="9.5" cy="12" r="11" fill="#15803d" />
              </g>
            )}

            {/* Soil Infiltration vs Surface Runoff */}
            {treeCover >= 50 ? (
              <g>
                <path d="M 380 185 L 380 222" stroke="#bae6fd" strokeWidth="3" strokeDasharray="4 3" />
                <path d="M 425 190 L 425 225" stroke="#bae6fd" strokeWidth="3" strokeDasharray="4 3" />
                <text x="405" y="244" fontSize="10" fontWeight="800" fill="#ecfdf5" textAnchor="middle">
                  Infiltrasi: Air Meresap ke Tanah
                </text>
              </g>
            ) : (
              <g>
                <ellipse cx="265" cy="208" rx="48" ry="8" fill="#38bdf8" />
                <text x="385" y="244" fontSize="10" fontWeight="800" fill="#fef08a" textAnchor="middle">
                  Minim Pohon: Air Menggenang di Permukaan!
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Right/Bottom Zone: Control & Observation Deck */}
        <div className="lg:col-span-5 bg-white border-2 border-sky-200 rounded-3xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Panel Kontrol Alam
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Sun Slider */}
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold text-amber-950">
                <label htmlFor="sun-slider" className="flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-600" />
                  <span>Panas Matahari</span>
                </label>
                <span className="tabular-nums">{sunHeat}%</span>
              </div>
              <input
                id="sun-slider"
                type="range"
                min={10}
                max={100}
                step={5}
                value={sunHeat}
                onChange={(e) => handleHeatChange(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Tree Cover Slider */}
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold text-emerald-950">
                <label htmlFor="tree-slider" className="flex items-center gap-1.5">
                  <Trees className="w-4 h-4 text-emerald-600" />
                  <span>Tutupan Pohon / Hutan</span>
                </label>
                <span className="tabular-nums">{treeCover}%</span>
              </div>
              <input
                id="tree-slider"
                type="range"
                min={0}
                max={100}
                step={10}
                value={treeCover}
                onChange={(e) => handleTreeChange(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Real-Time Observations */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
            <div className="font-extrabold text-slate-800">Hasil Pengamatan Simulasi:</div>
            <div className="flex items-center gap-2 text-sky-900">
              <Droplets className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Laju Evaporasi: <strong>{evaporationRate}</strong></span>
            </div>
            <div className="flex items-center gap-2 text-indigo-900">
              <CloudRain className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Curah Hujan (Presipitasi): <strong>{rainIntensity}</strong></span>
            </div>
            <div className="flex items-center gap-2 text-emerald-900">
              <Trees className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Infiltrasi: <strong>{infiltrationStatus}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Sequence Challenge */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-4">
        <div>
          <h3 className="font-display font-extrabold text-lg text-slate-900">
            Tantangan Urutan Siklus Air
          </h3>
          <p className="text-sm text-slate-600">
            Setelah mengamati simulasi di atas, ketuk 4 tahapan siklus air berikut secara berurutan dari tahap ke-1 sampai ke-4:
          </p>
        </div>

        {feedback && (
          <div
            role="status"
            className={`p-3.5 rounded-2xl border text-sm font-bold animate-pop-in ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-orange-50 border-orange-300 text-orange-900'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Ordered Slots */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[1, 2, 3, 4].map((num) => {
            const id = sequence[num - 1];
            const stage = STAGES.find((s) => s.id === id);
            return (
              <div
                key={num}
                className={`p-3 rounded-2xl border-2 text-center min-h-[72px] flex flex-col items-center justify-center ${
                  stage
                    ? 'bg-sky-50 border-sky-400 text-sky-950'
                    : 'bg-white border-dashed border-slate-300 text-slate-400'
                }`}
              >
                <span className="text-[11px] font-extrabold">Tahap {num}</span>
                <span className="font-display font-extrabold text-sm">
                  {stage ? stage.title : 'Belum dipilih'}
                </span>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stageButtons.map((stage) => {
            const picked = sequence.includes(stage.id);
            return (
              <button
                key={stage.id}
                type="button"
                disabled={picked}
                onClick={() => handlePickStage(stage)}
                className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default ${
                  picked
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 opacity-80'
                    : 'bg-white border-slate-200 hover:border-sky-400 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-display font-extrabold text-base">
                  <span>{stage.title}</span>
                  {picked && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                </div>
                <p className="text-xs text-slate-600 mt-1">{stage.desc}</p>
              </button>
            );
          })}
        </div>

        {allOrdered && (
          <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
            <div>
              <div className="font-display font-extrabold text-lg text-emerald-950">
                Simulasi &amp; Urutan Siklus Air Tuntas! Skor: {score}/100
              </div>
              <p className="text-sm text-emerald-800">
                Sekarang kamu siap menjawab kuis tentang perjalanan air di Bumi!
              </p>
            </div>
            <GameButton
              variant="amber"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
              onClick={() => onComplete(score)}
            >
              Lanjut ke Kuis Misi 4
            </GameButton>
          </div>
        )}
      </div>
    </div>
  );
}
