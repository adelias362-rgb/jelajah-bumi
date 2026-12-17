import { Award, Compass, Download, Map, Printer, RotateCcw } from 'lucide-react';
import { GameButton } from '../GameButton/GameButton';
import { ExplorerCategoryEmblem } from '../Reward/ExplorerCategoryCard';
import type { CertificateData } from '../../utils/certificatePdf';

interface CertificateViewProps {
  data: CertificateData;
  onDownloadPdf: () => void;
  onPrint: () => void;
  onBackToMap: () => void;
  onBackToResults?: () => void;
}

export function CertificateView({
  data,
  onDownloadPdf,
  onPrint,
  onBackToMap,
  onBackToResults,
}: CertificateViewProps) {
  const displayName = data.studentName.trim() || 'Penjelajah Hebat';

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Action Buttons (hidden when printing) */}
      <div className="print:hidden bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-5 border border-amber-200 shadow-lg flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-black text-lg sm:text-xl text-slate-900">
            Sertifikat Digital Penjelajah Bumi
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Simpan sebagai PDF berformat landscape atau cetak sebagai kenang-kenangan belajar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <GameButton
            variant="emerald"
            size="md"
            icon={<Download className="w-4 h-4" />}
            onClick={onDownloadPdf}
          >
            Unduh Sertifikat PDF
          </GameButton>
          <GameButton
            variant="amber"
            size="md"
            icon={<Printer className="w-4 h-4" />}
            onClick={onPrint}
          >
            Cetak Sertifikat
          </GameButton>
          {onBackToResults && (
            <GameButton
              variant="cream"
              size="md"
              icon={<RotateCcw className="w-4 h-4" />}
              onClick={onBackToResults}
            >
              Lihat Hasil Evaluasi
            </GameButton>
          )}
          <GameButton
            variant="sky"
            size="md"
            icon={<Map className="w-4 h-4" />}
            onClick={onBackToMap}
          >
            Kembali ke Peta Petualangan
          </GameButton>
        </div>
      </div>

      {/* Landscape Certificate Canvas Preview (Print Target) */}
      <div
        id="printable-certificate"
        className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden border-[6px] border-emerald-800 shadow-2xl bg-gradient-to-b from-sky-50 via-amber-50/90 to-emerald-50 p-4 sm:p-6 print:max-w-none print:rounded-none print:shadow-none print:border-[6px]"
      >
        {/* Inner Golden Frame */}
        <div className="relative rounded-2xl border-4 border-amber-400 bg-white/75 backdrop-blur-xs px-5 py-7 sm:px-10 sm:py-10 overflow-hidden">
          {/* Decorative Nature Backdrop SVG */}
          <svg
            viewBox="0 0 1200 320"
            className="absolute inset-x-0 bottom-0 w-full h-44 sm:h-56 pointer-events-none opacity-25"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Mountains */}
            <path
              d="M0 320 L180 110 L360 240 L540 120 L740 250 L940 100 L1120 230 L1200 170 L1200 320 Z"
              fill="#10b981"
            />
            {/* Winding River */}
            <path
              d="M60 310 C340 220, 620 330, 920 240 C1050 205, 1140 255, 1200 280 L1200 320 L60 320 Z"
              fill="#0ea5e9"
            />
          </svg>

          {/* Top Row: Globe SVG, App Banner, Compass Icon */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            {/* Stylized Globe SVG */}
            <svg viewBox="0 0 80 80" className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 drop-shadow-sm" aria-hidden="true">
              <circle cx="40" cy="40" r="34" fill="#0284c7" stroke="#f59e0b" strokeWidth="4" />
              <ellipse cx="29" cy="34" rx="13" ry="18" fill="#22c55e" />
              <ellipse cx="52" cy="48" rx="12" ry="15" fill="#22c55e" />
            </svg>

            <div className="px-4 sm:px-6 py-2 rounded-full bg-emerald-900 border-2 border-amber-400 text-amber-100 text-[10px] sm:text-xs font-black tracking-wider text-center shadow-sm">
              JELAJAH BUMI · PETUALANGAN MENGENAL BUMI
            </div>

            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-amber-50 border-4 border-amber-500 flex items-center justify-center text-amber-700 shrink-0 shadow-sm">
              <Compass className="w-7 h-7 sm:w-9 sm:h-9" />
            </div>
          </div>

          {/* Main Certificate Body */}
          <div className="relative z-10 text-center space-y-4 mt-5 sm:mt-6">
            <div>
              <h3 className="font-display font-black text-2xl sm:text-4xl text-emerald-950 tracking-tight">
                SERTIFIKAT PENGHARGAAN
              </h3>
              <p className="font-display font-black text-lg sm:text-2xl text-amber-700 mt-1">
                PENJELAJAH AGUNG BUMI
              </p>
              <div className="w-48 sm:w-72 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-3" />
            </div>

            <div className="space-y-1.5 pt-1">
              <p className="text-xs sm:text-sm font-bold text-slate-600">
                Diberikan dengan bangga kepada:
              </p>
              <div className="font-display font-black text-3xl sm:text-5xl text-slate-900 border-b-4 border-emerald-500 inline-block px-6 pb-2">
                {displayName}
              </div>
            </div>

            <div className="pt-1">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-100 border-2 border-amber-400 text-amber-950 font-display font-black text-xs sm:text-base shadow-xs">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0" />
                <span>GELAR PENJELAJAH: {data.category.title}</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
              Telah berhasil menyelesaikan seluruh lima misi pembelajaran IPAS (Mengenal Wajah Bumi,
              Perubahan Wajah Bumi, Rahasia di Dalam Bumi, Petualangan Siklus Air, dan Arsitek Bentang
              Alam) serta menuntaskan Evaluasi Akhir 10 Soal di Puncak Petualangan.
            </p>

            {/* 3 Summary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto pt-2">
              <div className="p-3.5 rounded-2xl bg-emerald-50/95 border-2 border-emerald-300">
                <div className="text-[11px] font-extrabold text-emerald-800">NILAI EVALUASI AKHIR</div>
                <div className="font-display font-black text-2xl text-emerald-950 tabular-nums mt-0.5">
                  {data.evaluationScore} / 100
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50/95 border-2 border-amber-300">
                <div className="text-[11px] font-extrabold text-amber-800">KOLEKSI LENCANA</div>
                <div className="font-display font-black text-2xl text-amber-950 tabular-nums mt-0.5">
                  {data.badgeCount} / {data.totalBadges} Lencana
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-sky-50/95 border-2 border-sky-300">
                <div className="text-[11px] font-extrabold text-sky-800">TANGGAL PENYELESAIAN</div>
                <div className="font-display font-black text-base sm:text-lg text-sky-950 mt-1">
                  {data.completedDateText}
                </div>
              </div>
            </div>

            {/* Bottom Emblem & Signatures */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-amber-200/80">
              <div className="text-center">
                <div className="text-xs font-extrabold text-emerald-900">
                  Media Pembelajaran IPAS Kelas V SD
                </div>
                <div className="text-[11px] text-slate-500">Kurikulum Petualangan Mengenal Bumi</div>
              </div>

              <div className="flex flex-col items-center">
                <ExplorerCategoryEmblem categoryId={data.category.id} size="sm" />
                <span className="text-[10px] font-black text-amber-800 mt-1">
                  SEGEL RESMI JELAJAH BUMI
                </span>
              </div>

              <div className="text-center">
                <div className="text-xs font-extrabold text-emerald-900">Pemandu Petualangan</div>
                <div className="text-[11px] text-slate-500">Arka, Luna, dan Bumi</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
