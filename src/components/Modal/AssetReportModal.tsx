import { CheckCircle2, Info, X } from 'lucide-react';
import { ASSET_INVENTORY } from '../../data/assets';
import { GameButton } from '../GameButton/GameButton';

interface AssetReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AssetReportModal({ isOpen, onClose }: AssetReportModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-report-title"
    >
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-white rounded-3xl border-2 border-emerald-200 shadow-2xl overflow-hidden animate-pop-in">
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-emerald-50 border-b border-emerald-100">
          <div>
            <h2 id="asset-report-title" className="font-display font-extrabold text-xl text-emerald-950">
              Laporan Inventaris Aset Visual
            </h2>
            <p className="text-xs text-emerald-800">
              Pemetaan file gambar yang tersedia dan fallback UI untuk aset yang belum diunggah
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup laporan aset"
            className="w-11 h-11 rounded-2xl bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 flex items-center justify-center border border-emerald-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {ASSET_INVENTORY.map((item) => {
            const available = item.status === 'Tersedia';
            return (
              <div
                key={`${item.category}-${item.expectedName}`}
                className={`p-4 rounded-2xl border ${
                  available
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-amber-50/70 border-amber-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-500">{item.category}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                      available ? 'text-emerald-700' : 'text-amber-800'
                    }`}
                  >
                    {available ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Info className="w-4 h-4" />
                    )}
                    {item.status}
                  </span>
                </div>
                <div className="font-display font-extrabold text-slate-900 text-sm">
                  {item.expectedName}
                </div>
                {item.actualFile && (
                  <div className="text-xs text-emerald-800 mt-1 break-all">{item.actualFile}</div>
                )}
                <p className="text-xs text-slate-600 mt-1">{item.notes}</p>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <GameButton variant="emerald" size="sm" onClick={onClose}>
            Tutup Laporan
          </GameButton>
        </div>
      </div>
    </div>
  );
}
