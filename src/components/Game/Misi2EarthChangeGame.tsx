import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Link2, RotateCcw, Zap } from 'lucide-react';
import { calculateScoreScale100 } from '../../utils/scoring';
import { GameButton } from '../GameButton/GameButton';

interface ChangeEventItem {
  id: string;
  label: string;
  speed: 'cepat' | 'lambat';
}

const CHANGE_EVENTS: ChangeEventItem[] = [
  { id: 'e1', label: 'Letusan Gunung Semeru', speed: 'cepat' },
  { id: 'e2', label: 'Pelapukan batu oleh lumut dan air hujan', speed: 'lambat' },
  { id: 'e3', label: 'Gempa bumi menggeser permukaan tanah', speed: 'cepat' },
  { id: 'e4', label: 'Pembentukan delta lumpur di muara sungai', speed: 'lambat' },
  { id: 'e5', label: 'Tanah longsor di lereng gundul', speed: 'cepat' },
  { id: 'e6', label: 'Pengikisan tebing batu oleh angin bertahun-tahun', speed: 'lambat' },
];

interface CauseEffectPair {
  id: string;
  cause: string;
  effect: string;
}

const PAIRS: CauseEffectPair[] = [
  { id: 'p1', cause: 'Penebangan hutan liar di bukit', effect: 'Tanah mudah longsor saat hujan deras' },
  { id: 'p2', cause: 'Pembuatan sawah terasering', effect: 'Aliran air melambat dan erosi berkurang' },
  { id: 'p3', cause: 'Ombak laut terus menghantam tebing pantai', effect: 'Garis pantai terkikis (abrasi)' },
  { id: 'p4', cause: 'Penanaman pohon bakau (mangrove)', effect: 'Pantai terlindung dari hantaman ombak' },
];

interface Misi2EarthChangeGameProps {
  onComplete: (score: number) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong') => void;
}

export function Misi2EarthChangeGame({ onComplete, onPlaySfx }: Misi2EarthChangeGameProps) {
  const [phase, setPhase] = useState<'sort' | 'match'>('sort');
  const [sortedMap, setSortedMap] = useState<Record<string, 'cepat' | 'lambat'>>({});
  const [selectedCause, setSelectedCause] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const remainingEvents = CHANGE_EVENTS.filter((e) => !sortedMap[e.id]);
  const sortDone = remainingEvents.length === 0;
  const matchDone = matchedIds.length === PAIRS.length;

  // Deterministic shuffled effect list
  const effectOptions = [PAIRS[2], PAIRS[0], PAIRS[3], PAIRS[1]];

  const handleSortChoice = (eventId: string, choice: 'cepat' | 'lambat') => {
    const item = CHANGE_EVENTS.find((e) => e.id === eventId);
    if (!item) return;

    if (item.speed === choice) {
      onPlaySfx('correct');
      setSortedMap((prev) => ({ ...prev, [eventId]: choice }));
      setFeedback({
        text: `Benar! "${item.label}" termasuk perubahan ${choice === 'cepat' ? 'cepat' : 'lambat'}.`,
        ok: true,
      });
    } else {
      onPlaySfx('wrong');
      setMistakes((m) => m + 1);
      setFeedback({
        text: `Kurang tepat! Pikirkan berapa lama "${item.label}" berlangsung.`,
        ok: false,
      });
    }
  };

  const handleMatchEffect = (effectPairId: string) => {
    if (!selectedCause || matchedIds.includes(effectPairId)) return;

    if (selectedCause === effectPairId) {
      onPlaySfx('correct');
      setMatchedIds((prev) => [...prev, effectPairId]);
      setSelectedCause(null);
      setFeedback({ text: 'Cocok! Hubungan sebab dan akibatnya tepat sekali!', ok: true });
    } else {
      onPlaySfx('wrong');
      setMistakes((m) => m + 1);
      setFeedback({ text: 'Pasangan akibat tersebut belum sesuai dengan penyebab yang dipilih.', ok: false });
    }
  };

  const handleReset = () => {
    onPlaySfx('click');
    setPhase('sort');
    setSortedMap({});
    setSelectedCause(null);
    setMatchedIds([]);
    setFeedback(null);
    setMistakes(0);
  };

  const totalActions = CHANGE_EVENTS.length + PAIRS.length;
  const score = calculateScoreScale100(Math.max(1, totalActions - mistakes), totalActions);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className={phase === 'sort' ? 'text-orange-700' : 'text-emerald-700'}>
            Tahap 1: Klasifikasi Cepat/Lambat
          </span>
          <span className="text-slate-400">→</span>
          <span className={phase === 'match' ? 'text-orange-700' : 'text-slate-400'}>
            Tahap 2: Sebab &amp; Akibat
          </span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Ulangi</span>
        </button>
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

      {phase === 'sort' && (
        <div className="space-y-4">
          {!sortDone ? (
            <div className="space-y-3">
              <p className="text-sm text-slate-600 font-medium">
                Pilih apakah setiap peristiwa alam berikut berlangsung <strong>Cepat</strong> atau{' '}
                <strong>Lambat</strong>:
              </p>
              {remainingEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <span className="font-display font-bold text-slate-900 text-sm sm:text-base">
                    {ev.label}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSortChoice(ev.id, 'cepat')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-100 hover:bg-orange-500 hover:text-white text-orange-900 text-xs font-extrabold border border-orange-300 cursor-pointer transition-colors min-h-[40px]"
                    >
                      <Zap className="w-4 h-4 shrink-0" />
                      Perubahan Cepat
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSortChoice(ev.id, 'lambat')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-500 hover:text-amber-950 text-amber-900 text-xs font-extrabold border border-amber-300 cursor-pointer transition-colors min-h-[40px]"
                    >
                      <Clock className="w-4 h-4 shrink-0" />
                      Perubahan Lambat
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-display font-extrabold text-emerald-950">
                    Tahap 1 Tuntas!
                  </div>
                  <p className="text-xs text-emerald-800">
                    Sekarang lanjut ke tantangan mencocokkan sebab dan akibat perubahan wajah Bumi.
                  </p>
                </div>
              </div>
              <GameButton
                variant="emerald"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  onPlaySfx('click');
                  setFeedback(null);
                  setPhase('match');
                }}
              >
                Lanjut Tahap 2
              </GameButton>
            </div>
          )}
        </div>
      )}

      {phase === 'match' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 font-medium">
            Ketuk satu kartu <strong>Penyebab</strong> di sebelah kiri, lalu ketuk kartu{' '}
            <strong>Akibat</strong> yang sesuai di sebelah kanan:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold text-orange-800 flex items-center gap-1.5">
                <Link2 className="w-4 h-4" /> Penyebab Perubahan
              </div>
              {PAIRS.map((pair) => {
                const matched = matchedIds.includes(pair.id);
                const selected = selectedCause === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={matched}
                    onClick={() => {
                      onPlaySfx('click');
                      setSelectedCause(pair.id);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-bold transition-all cursor-pointer disabled:cursor-default min-h-[56px] ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75'
                        : selected
                          ? 'bg-amber-100 border-amber-500 text-amber-950 shadow-md'
                          : 'bg-white border-slate-200 hover:border-orange-400 text-slate-800'
                    }`}
                  >
                    {pair.cause}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-extrabold text-sky-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Akibat pada Permukaan Bumi
              </div>
              {effectOptions.map((pair) => {
                const matched = matchedIds.includes(pair.id);
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={matched || !selectedCause}
                    onClick={() => handleMatchEffect(pair.id)}
                    className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-bold transition-all cursor-pointer disabled:cursor-default min-h-[56px] ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : selectedCause
                          ? 'bg-sky-50 border-sky-300 hover:border-sky-500 text-sky-950'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    {pair.effect}
                  </button>
                );
              })}
            </div>
          </div>

          {matchDone && (
            <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
              <div>
                <div className="font-display font-extrabold text-lg text-emerald-950">
                  Tantangan Perubahan Wajah Bumi Selesai! Skor: {score}/100
                </div>
                <p className="text-sm text-emerald-800">
                  Kamu memahami perbedaan perubahan cepat, lambat, dan sebab-akibatnya.
                </p>
              </div>
              <GameButton
                variant="amber"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => onComplete(score)}
              >
                Lanjut ke Kuis Misi 2
              </GameButton>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
