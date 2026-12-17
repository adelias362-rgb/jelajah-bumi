import {
  ArrowLeft,
  Award,
  BookOpen,
  Compass,
  FolderCheck,
  Gamepad2,
  HelpCircle,
  Map,
} from 'lucide-react';
import { STATUS_MARKER_ASSETS, UI_BUTTON_ASSETS } from '../../data/assets';
import { CharacterDialogueCard } from '../../components/Character/CharacterDisplay';
import { GameButton } from '../../components/GameButton/GameButton';
import type { PageId } from '../../types/game';

interface InstructionPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAssetReport: () => void;
  onSpeak: (text: string) => void;
  isSpeaking: boolean;
}

const GUIDE_STEPS = [
  {
    step: '01',
    title: 'Mulai dari Base Camp',
    desc: 'Tekan tombol Mulai Petualangan pada Beranda untuk menuju Peta Petualangan. Kamu bisa mengisi nama panggilan dan memilih pemandu favoritmu.',
    icon: Compass,
    asset: UI_BUTTON_ASSETS.home,
    tone: 'bg-emerald-100 text-emerald-800',
  },
  {
    step: '02',
    title: 'Pilih Lokasi Misi di Peta',
    desc: 'Klik lokasi misi yang berstatus Tersedia atau Aktif. Misi harus diselesaikan secara berurutan agar jalur menuju Puncak Petualangan terbuka.',
    icon: Map,
    asset: UI_BUTTON_ASSETS.indicatorProgres,
    tone: 'bg-sky-100 text-sky-800',
  },
  {
    step: '03',
    title: 'Pelajari Materi & Ilustrasi',
    desc: 'Baca kartu materi singkat bersama Arka, Luna, dan Bumi. Gunakan tombol Lanjut dan Kembali, atau aktifkan narasi suara jika ingin mendengarkan.',
    icon: BookOpen,
    asset: UI_BUTTON_ASSETS.materi,
    tone: 'bg-amber-100 text-amber-800',
  },
  {
    step: '04',
    title: 'Selesaikan Aktivitas Permainan',
    desc: 'Ikuti permainan interaktif seperti mengelompokkan gambar, menyusun lapisan Bumi, mencocokkan sebab-akibat, hingga simulasi siklus air.',
    icon: Gamepad2,
    asset: UI_BUTTON_ASSETS.game,
    tone: 'bg-orange-100 text-orange-800',
  },
  {
    step: '05',
    title: 'Jawab Kuis & Baca Pembahasan',
    desc: 'Uji pemahamanmu pada soal kuis. Setiap jawaban langsung diberi umpan balik dan penjelasan ilmiahnya.',
    icon: HelpCircle,
    asset: UI_BUTTON_ASSETS.kuis,
    tone: 'bg-teal-100 text-teal-800',
  },
  {
    step: '06',
    title: 'Raih Bintang, Medali, dan Trofi',
    desc: 'Kumpulkan bintang serta medali misi. Setelah kelima misi tuntas, buka Puncak Petualangan untuk meraih Trofi Penjelajah Agung Bumi!',
    icon: Award,
    asset: UI_BUTTON_ASSETS.reward,
    tone: 'bg-yellow-100 text-yellow-800',
  },
];

export function InstructionPage({
  onNavigate,
  onOpenAssetReport,
  onSpeak,
  isSpeaking,
}: InstructionPageProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-emerald-50 via-sky-50/40 to-amber-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-emerald-700">Panduan Bermain dan Belajar</p>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-1">
              Petunjuk Petualangan Jelajah Bumi
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <GameButton
              variant="cream"
              size="sm"
              icon={<ArrowLeft className="w-4 h-4" />}
              assetSrc={UI_BUTTON_ASSETS.kembali}
              onClick={() => onNavigate('home')}
            >
              Beranda
            </GameButton>
            <GameButton
              variant="emerald"
              size="sm"
              icon={<Map className="w-4 h-4" />}
              onClick={() => onNavigate('map')}
            >
              Buka Peta
            </GameButton>
          </div>
        </div>

        {/* Character Intro */}
        <CharacterDialogueCard
          character="arka"
          pose="explaining"
          title="Panduan dari Arka"
          message="Halo penjelajah hebat! Sebelum kita menelusuri daratan, gua dalam Bumi, hingga awan hujan, yuk pahami langkah-langkah petualangan ini agar kamu siap menaklukkan setiap misi!"
          onSpeak={() =>
            onSpeak(
              'Halo penjelajah hebat! Yuk ikuti enam langkah mudah untuk menjelajahi seluruh misi di Jelajah Bumi.'
            )
          }
          isSpeaking={isSpeaking}
        />

        {/* 6 Steps Grid */}
        <section aria-label="Enam Langkah Bermain">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GUIDE_STEPS.map((item) => {
              return (
                <article
                  key={item.step}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span
                        className={`h-12 px-2 rounded-2xl flex items-center justify-center ${item.tone}`}
                      >
                        <img
                          src={item.asset}
                          alt=""
                          aria-hidden="true"
                          className="h-9 w-auto object-contain rounded-md"
                          referrerPolicy="no-referrer"
                        />
                      </span>
                      <span className="font-display font-black text-2xl text-slate-300 tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold text-lg text-slate-900 mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Status Marker Legend */}
        <section className="bg-white rounded-3xl p-6 border border-emerald-200 shadow-sm space-y-4">
          <h2 className="font-display font-extrabold text-xl text-slate-900">
            Arti Tanda Status Misi pada Peta
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 flex items-start gap-3">
              <img
                src={STATUS_MARKER_ASSETS.LOCKED}
                alt="Marker Terkunci"
                className="w-10 h-10 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="font-bold text-sm text-slate-800">Terkunci</div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Selesaikan misi sebelumnya terlebih dahulu untuk membuka misi ini.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 flex items-start gap-3">
              <img
                src={STATUS_MARKER_ASSETS.AVAILABLE}
                alt="Marker Tersedia"
                className="w-10 h-10 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="font-bold text-sm text-sky-950">Tersedia</div>
                <p className="text-xs text-sky-800 mt-0.5">
                  Misi sudah terbuka dan siap untuk kamu pilih dan mainkan.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 flex items-start gap-3">
              <img
                src={STATUS_MARKER_ASSETS.ACTIVE}
                alt="Marker Aktif"
                className="w-10 h-10 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="font-bold text-sm text-amber-950">Aktif</div>
                <p className="text-xs text-amber-800 mt-0.5">
                  Misi yang sedang kamu kerjakan atau menjadi pos petualanganmu saat ini.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <img
                src={STATUS_MARKER_ASSETS.COMPLETED}
                alt="Marker Selesai"
                className="w-10 h-10 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="font-bold text-sm text-emerald-950">Selesai</div>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Misi telah tuntas! Kamu tetap boleh mengulangnya untuk skor lebih tinggi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Actions & Teacher/Developer Asset Report Link */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={onOpenAssetReport}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-emerald-800 cursor-pointer py-2 px-3 rounded-xl hover:bg-white transition-colors"
          >
            <FolderCheck className="w-4 h-4" />
            <span>Lihat Laporan Inventaris Aset Visual</span>
          </button>

          <GameButton
            variant="amber"
            size="lg"
            icon={<Map className="w-5 h-5" />}
            onClick={() => onNavigate('map')}
          >
            Menuju Peta Petualangan
          </GameButton>
        </div>
      </div>
    </div>
  );
}
