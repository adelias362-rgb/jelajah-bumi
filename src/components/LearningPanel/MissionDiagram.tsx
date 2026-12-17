import type { LearningSlide } from '../../types/game';

interface MissionDiagramProps {
  type: LearningSlide['diagramType'];
}

export function MissionDiagram({ type }: MissionDiagramProps) {
  if (type === 'earth-ratio') {
    return (
      <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="text-xs font-extrabold text-sky-900">
          Diagram Perbandingan Permukaan Bumi
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0" aria-label="Diagram 71% air dan 29% daratan">
            <circle cx="60" cy="60" r="52" fill="#0284c7" />
            {/* ~29% slice arc */}
            <path
              d="M 60 60 L 60 8 A 52 52 0 0 1 110.3 73.1 Z"
              fill="#10b981"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <circle cx="60" cy="60" r="22" fill="#ffffff" />
            <text x="60" y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">
              100%
            </text>
          </svg>
          <div className="flex-1 space-y-2 w-full">
            <div className="flex items-center justify-between text-xs font-bold text-sky-950">
              <span>Perairan (Laut, Samudra, Sungai, Danau)</span>
              <span className="tabular-nums">~71%</span>
            </div>
            <div className="w-full h-3.5 bg-white rounded-full overflow-hidden border border-sky-200">
              <div className="h-full bg-sky-500 rounded-full" style={{ width: '71%' }} />
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-emerald-950 pt-1">
              <span>Daratan (Pulau, Gunung, Dataran)</span>
              <span className="tabular-nums">~29%</span>
            </div>
            <div className="w-full h-3.5 bg-white rounded-full overflow-hidden border border-emerald-200">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '29%' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'land-vs-water') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
          <div className="font-display font-extrabold text-sm text-emerald-900 mb-2">
            Contoh Bagian Daratan
          </div>
          <ul className="text-xs text-emerald-950 space-y-1.5 font-medium">
            <li>• Gunung &amp; Pegunungan (menjulang tinggi)</li>
            <li>• Dataran Tinggi &amp; Dataran Rendah</li>
            <li>• Lembah (cekungan di antara bukit/gunung)</li>
            <li>• Pantai (tepi daratan berbatasan laut)</li>
          </ul>
        </div>
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
          <div className="font-display font-extrabold text-sm text-sky-900 mb-2">
            Contoh Bagian Perairan
          </div>
          <ul className="text-xs text-sky-950 space-y-1.5 font-medium">
            <li>• Samudra &amp; Laut (perairan asin luas)</li>
            <li>• Selat (laut sempit di antara dua pulau)</li>
            <li>• Sungai (aliran air tawar dari hulu ke hilir)</li>
            <li>• Danau (genangan air luas di daratan)</li>
          </ul>
        </div>
      </div>
    );
  }

  if (type === 'fast-vs-slow') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
          <div className="font-display font-extrabold text-sm text-orange-900 mb-1.5">
            Perubahan Cepat (Hitungan Detik–Hari)
          </div>
          <p className="text-xs text-orange-950 leading-relaxed">
            Gempa bumi menggeser tanah, letusan gunung api membentuk kawah atau bukit abu baru, serta banjir bandang dan tanah longsor mengubah lereng dengan segera.
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <div className="font-display font-extrabold text-sm text-amber-900 mb-1.5">
            Perubahan Lambat (Bertahun-tahun)
          </div>
          <p className="text-xs text-amber-950 leading-relaxed">
            Pelapukan memecah batu menjadi tanah, erosi air &amp; angin mengikis tebing secara bertahap, dan sedimentasi membentuk daratan baru di muara sungai.
          </p>
        </div>
      </div>
    );
  }

  if (type === 'human-nature') {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-white rounded-xl p-3 border border-emerald-200">
          <div className="text-xs font-extrabold text-emerald-800 mb-1">Perubahan Positif (Menjaga)</div>
          <p className="text-xs text-slate-700">
            Reboisasi hutan gundul, pembuatan sawah terasering, penanaman mangrove pantai, dan pembuatan biopori resapan air.
          </p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-rose-200">
          <div className="text-xs font-extrabold text-rose-800 mb-1">Perubahan Merugikan</div>
          <p className="text-xs text-slate-700">
            Penebangan pohon liar, membuang sampah ke sungai, dan penambangan tanpa pemulihan lahan yang memicu banjir dan longsor.
          </p>
        </div>
      </div>
    );
  }

  if (type === 'earth-layers' || type === 'layer-details') {
    return (
      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-5">
        <svg viewBox="0 0 180 180" className="w-36 h-36 shrink-0" aria-label="Diagram Penampang 4 Lapisan Bumi">
          <circle cx="90" cy="90" r="82" fill="#0ea5e9" />
          <circle cx="90" cy="90" r="78" fill="#78350f" />
          <circle cx="90" cy="90" r="68" fill="#ea580c" />
          <circle cx="90" cy="90" r="40" fill="#f59e0b" />
          <circle cx="90" cy="90" r="20" fill="#fef08a" />
          <text x="90" y="94" textAnchor="middle" fontSize="9" fontWeight="800" fill="#78350f">
            Inti Dalam
          </text>
        </svg>
        <div className="flex-1 grid grid-cols-2 gap-2 w-full text-xs">
          <div className="p-2.5 rounded-xl bg-amber-900 text-amber-50">
            <div className="font-extrabold">1. Kerak Bumi</div>
            <div className="opacity-90">Tipis, padat, tempat kita hidup</div>
          </div>
          <div className="p-2.5 rounded-xl bg-orange-600 text-white">
            <div className="font-extrabold">2. Mantel Bumi</div>
            <div className="opacity-90">Tertebal, batuan panas &amp; magma</div>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-500 text-amber-950">
            <div className="font-extrabold">3. Inti Luar</div>
            <div className="opacity-90">Logam besi-nikel cair panas</div>
          </div>
          <div className="p-2.5 rounded-xl bg-yellow-200 text-amber-950 border border-amber-400">
            <div className="font-extrabold">4. Inti Dalam</div>
            <div className="opacity-90">Logam padat paling panas</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'water-cycle-overview' || type === 'water-states') {
    return (
      <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
        <div className="text-xs font-extrabold text-sky-900 mb-3">
          Alur Siklus Air yang Berulang Terus-Menerus
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center text-xs">
          <div className="bg-white rounded-xl p-3 border border-amber-200">
            <div className="font-display font-extrabold text-amber-700">1. Evaporasi</div>
            <p className="text-slate-600 mt-1">Air menguap karena panas Matahari (Cair → Gas)</p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-sky-200">
            <div className="font-display font-extrabold text-sky-700">2. Kondensasi</div>
            <p className="text-slate-600 mt-1">Uap air mengembun menjadi awan (Gas → Cair)</p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-indigo-200">
            <div className="font-display font-extrabold text-indigo-700">3. Presipitasi</div>
            <p className="text-slate-600 mt-1">Titik air awan jatuh menjadi hujan</p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-emerald-200">
            <div className="font-display font-extrabold text-emerald-700">4. Infiltrasi</div>
            <p className="text-slate-600 mt-1">Air hujan meresap ke tanah &amp; mengalir ke laut</p>
          </div>
        </div>
      </div>
    );
  }

  // landform-elevation & landform-benefits
  return (
    <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2.5">
      <div className="text-xs font-extrabold text-teal-900">
        Profil Ketinggian Bentang Alam Indonesia
      </div>
      <svg viewBox="0 0 400 110" className="w-full h-24 rounded-xl bg-gradient-to-b from-sky-100 to-sky-50 border border-teal-100" aria-label="Profil Gunung, Dataran Tinggi, Dataran Rendah, dan Pantai">
        <path
          d="M 0 95 L 45 22 L 95 62 L 175 62 L 220 82 L 325 82 L 350 92 L 400 92 L 400 110 L 0 110 Z"
          fill="#10b981"
        />
        <rect x="345" y="92" width="55" height="18" fill="#0284c7" />
        <text x="48" y="16" fontSize="10" fontWeight="700" fill="#065f46" textAnchor="middle">
          Gunung
        </text>
        <text x="135" y="55" fontSize="10" fontWeight="700" fill="#065f46" textAnchor="middle">
          Dataran Tinggi
        </text>
        <text x="270" y="75" fontSize="10" fontWeight="700" fill="#065f46" textAnchor="middle">
          Dataran Rendah
        </text>
        <text x="368" y="84" fontSize="10" fontWeight="700" fill="#0369a1" textAnchor="middle">
          Pantai
        </text>
      </svg>
    </div>
  );
}
