import type { FinalEvaluationQuestion } from '../types/game';

export const FINAL_EVALUATION_QUESTIONS: FinalEvaluationQuestion[] = [
  // MISI 1 — Mengenal Wajah Bumi (2 soal)
  {
    id: 'fe-1',
    missionId: 1,
    missionLabel: 'Misi 1 · Mengenal Wajah Bumi',
    cognitiveLevel: 'Memahami',
    prompt:
      'Jika dilihat dari luar angkasa, Bumi tampak dominan berwarna biru karena sebagian besar permukaannya berupa perairan. Berapakah perbandingan luas perairan dan daratan di permukaan Bumi?',
    options: [
      'Sekitar 71% perairan dan 29% daratan',
      'Sekitar 29% perairan dan 71% daratan',
      'Sekitar 50% perairan dan 50% daratan',
      'Sekitar 85% daratan dan 15% perairan',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Benar! Sekitar 71% permukaan Bumi ditutupi perairan (samudra, laut, sungai, danau), sedangkan sekitar 29% berupa daratan.',
    explanationWrong:
      'Perlu diingat kembali: sekitar 71% permukaan Bumi adalah wilayah perairan dan 29% sisanya berupa daratan.',
  },
  {
    id: 'fe-2',
    missionId: 1,
    missionLabel: 'Misi 1 · Mengenal Wajah Bumi',
    cognitiveLevel: 'Menganalisis',
    prompt:
      'Raka melakukan perjalanan laut dari Pulau Jawa menuju Pulau Sumatera dengan menyeberangi Selat Sunda, lalu melanjutkan ke Danau Toba di daratan Sumatera. Pasangan kategori kenampakan alam yang tepat dari dua tempat tersebut adalah...',
    options: [
      'Selat Sunda = wilayah daratan; Danau Toba = wilayah daratan',
      'Selat Sunda = laut sempit antar pulau; Danau Toba = cekungan air tawar di daratan',
      'Selat Sunda = aliran air tawar pegunungan; Danau Toba = perairan laut asin',
      'Keduanya merupakan puncak pegunungan yang selalu tertutup salju',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Tepat! Selat Sunda adalah perairan laut sempit di antara dua pulau, sedangkan Danau Toba adalah cekungan luas berisi air tawar di daratan.',
    explanationWrong:
      'Selat Sunda adalah laut sempit yang memisahkan Pulau Jawa dan Sumatera, sedangkan Danau Toba adalah danau air tawar di cekungan daratan.',
  },

  // MISI 2 — Perubahan Wajah Bumi (2 soal)
  {
    id: 'fe-3',
    missionId: 2,
    missionLabel: 'Misi 2 · Perubahan Wajah Bumi',
    cognitiveLevel: 'Memahami',
    prompt:
      'Ngarai Sianok yang indah di Sumatera Barat terbentuk karena kikisan aliran air sungai selama ribuan tahun. Peristiwa pengikisan tanah atau batuan secara perlahan oleh air maupun angin disebut...',
    options: ['Letusan gunung api', 'Erosi', 'Gempa bumi', 'Tsunami'],
    correctIndex: 1,
    explanationCorrect:
      'Benar! Pengikisan tanah atau batuan secara bertahap oleh air sungai, hujan, ombak, atau angin disebut erosi dan termasuk perubahan lambat.',
    explanationWrong:
      'Letusan gunung api, gempa bumi, dan tsunami berlangsung sangat cepat, sedangkan pengikisan perlahan oleh air atau angin disebut erosi.',
  },
  {
    id: 'fe-4',
    missionId: 2,
    missionLabel: 'Misi 2 · Perubahan Wajah Bumi',
    cognitiveLevel: 'Menerapkan',
    prompt:
      'Desa Sukamaju berada di lereng perbukitan yang miring dan sering diguyur hujan deras. Cara paling tepat untuk menjaga kestabilan tanah sekaligus mencegah erosi dan longsor di lahan pertanian desa tersebut adalah...',
    options: [
      'Menebang seluruh pohon besar agar lahan menjadi sangat terbuka',
      'Membuang sampah plastik ke aliran sungai di kaki bukit',
      'Membuat sawah bertingkat (terasering) dan menanam pohon berakar kuat',
      'Mengeruk seluruh tanah di lereng bukit dengan alat berat',
    ],
    correctIndex: 2,
    explanationCorrect:
      'Hebat! Terasering memperlambat aliran air hujan di lereng miring, sedangkan akar pepohonan mengikat tanah sehingga mencegah erosi dan longsor.',
    explanationWrong:
      'Menebang pohon dan membuang sampah justru memperparah erosi dan banjir. Terasering serta penanaman pohon adalah langkah tepat menjaga lereng bukit.',
  },

  // MISI 3 — Rahasia di Dalam Bumi (2 soal)
  {
    id: 'fe-5',
    missionId: 3,
    missionLabel: 'Misi 3 · Rahasia di Dalam Bumi',
    cognitiveLevel: 'Memahami',
    prompt:
      'Jika bagian dalam Bumi diamati dari lapisan tempat kita berpijak hingga ke pusat Bumi, urutan keempat lapisan Bumi yang benar adalah...',
    options: [
      'Mantel Bumi → Kerak Bumi → Inti Luar → Inti Dalam',
      'Kerak Bumi → Inti Luar → Mantel Bumi → Inti Dalam',
      'Inti Dalam → Inti Luar → Mantel Bumi → Kerak Bumi',
      'Kerak Bumi → Mantel Bumi → Inti Luar → Inti Dalam',
    ],
    correctIndex: 3,
    explanationCorrect:
      'Sempurna! Dari permukaan paling luar ke pusat Bumi urutannya adalah Kerak Bumi, Mantel Bumi, Inti Luar, lalu Inti Dalam.',
    explanationWrong:
      'Ingat urutan dari luar ke dalam: Kerak Bumi paling luar, diikuti Mantel Bumi yang tebal, Inti Luar yang cair, dan Inti Dalam yang padat.',
  },
  {
    id: 'fe-6',
    missionId: 3,
    missionLabel: 'Misi 3 · Rahasia di Dalam Bumi',
    cognitiveLevel: 'Menganalisis',
    prompt:
      'Indonesia memiliki banyak gunung berapi aktif dan sesekali mengalami gempa bumi. Berdasarkan struktur dalam Bumi, mengapa peristiwa tersebut sering terjadi di wilayah Indonesia?',
    options: [
      'Karena Indonesia berada di pertemuan beberapa lempeng kerak Bumi yang bergerak akibat panas mantel',
      'Karena inti dalam Bumi di bawah Indonesia berbentuk es yang mudah retak',
      'Karena seluruh wilayah Indonesia tidak memiliki lapisan kerak Bumi',
      'Karena angin laut langsung mendorong inti dalam Bumi setiap malam',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Tepat sekali! Panas dari mantel Bumi menggerakkan lempeng-lempeng kerak Bumi secara perlahan dan mendorong magma naik melalui gunung api.',
    explanationWrong:
      'Pergerakan panas di lapisan mantel menggerakkan lempeng kerak Bumi. Indonesia berada di pertemuan beberapa lempeng tersebut sehingga kaya gunung api.',
  },

  // MISI 4 — Petualangan Siklus Air (2 soal)
  {
    id: 'fe-7',
    missionId: 4,
    missionLabel: 'Misi 4 · Petualangan Siklus Air',
    cognitiveLevel: 'Memahami',
    prompt:
      'Pada siang hari yang terik, air laut menguap menjadi uap air lalu naik ke langit yang dingin hingga membentuk titik-titik air awan. Dua tahapan siklus air yang terjadi secara berurutan tersebut adalah...',
    options: [
      'Infiltrasi lalu presipitasi',
      'Evaporasi lalu kondensasi',
      'Presipitasi lalu evaporasi',
      'Kondensasi lalu abrasi',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Benar! Air menguap karena panas Matahari disebut evaporasi, lalu uap air mendingin menjadi titik air awan disebut kondensasi.',
    explanationWrong:
      'Penguapan oleh panas Matahari adalah evaporasi, sedangkan perubahan uap air menjadi titik-titik air pembentuk awan adalah kondensasi.',
  },
  {
    id: 'fe-8',
    missionId: 4,
    missionLabel: 'Misi 4 · Petualangan Siklus Air',
    cognitiveLevel: 'Menganalisis',
    prompt:
      'Sebuah kota hampir seluruh halamannya ditutup beton tanpa pohon maupun lubang resapan. Ketika hujan deras turun, air cepat menggenang dan menyebabkan banjir. Tahap siklus air manakah yang paling terganggu pada kondisi tersebut?',
    options: [
      'Evaporasi dari samudra',
      'Kondensasi uap air di atmosfer',
      'Infiltrasi air hujan ke dalam tanah',
      'Pembentukan awan di atas pegunungan',
    ],
    correctIndex: 2,
    explanationCorrect:
      'Cerdas! Beton menutup pori-pori tanah sehingga tahap infiltrasi (penyerapan air ke dalam tanah) terhambat dan air meluap di permukaan.',
    explanationWrong:
      'Penutupan tanah oleh beton tanpa pohon menghambat tahap infiltrasi, yaitu meresapnya air hujan ke dalam tanah.',
  },

  // MISI 5 — Arsitek Bentang Alam (2 soal)
  {
    id: 'fe-9',
    missionId: 5,
    missionLabel: 'Misi 5 · Arsitek Bentang Alam',
    cognitiveLevel: 'Menerapkan',
    prompt:
      'Pak Budi tinggal di wilayah datar dengan ketinggian 0–200 meter di atas permukaan laut yang dilalui aliran sungai. Pekerjaan dan pemanfaatan lahan yang paling sesuai dengan ciri bentang alam tempat tinggal Pak Budi adalah...',
    options: [
      'Membuka perkebunan teh yang membutuhkan udara dingin pegunungan tinggi',
      'Bertani padi di sawah yang luas serta membangun permukiman atau pusat perdagangan',
      'Menambang belerang di kawah gunung berapi aktif',
      'Menangkap paus di tengah samudra dalam',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Tepat! Wilayah datar pada ketinggian 0–200 mdpl disebut dataran rendah yang sangat cocok untuk pertanian padi, permukiman, dan perdagangan.',
    explanationWrong:
      'Ketinggian 0–200 mdpl yang datar dan dekat sungai adalah ciri dataran rendah, ideal untuk persawahan padi dan permukiman.',
  },
  {
    id: 'fe-10',
    missionId: 5,
    missionLabel: 'Misi 5 · Arsitek Bentang Alam',
    cognitiveLevel: 'Menerapkan',
    prompt:
      'Di daerah pesisir, ombak laut yang kuat sering mengikis daratan pasir (abrasi). Tindakan ramah lingkungan yang paling efektif dilakukan warga pesisir untuk melindungi pantai tersebut adalah...',
    options: [
      'Menanam dan merawat hutan bakau (mangrove) di sepanjang garis pantai',
      'Membabat seluruh tumbuhan pantai agar ombak lewat lebih cepat',
      'Menggali pasir pantai terus-menerus di dekat bibir ombak',
      'Membuang limbah rumah tangga ke muara sungai',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Luar biasa! Akar mangrove yang rapat meredam kekuatan ombak sehingga melindungi garis pantai dari abrasi sekaligus menjadi habitat hewan laut.',
    explanationWrong:
      'Menanam hutan bakau (mangrove) adalah pelindung alami terbaik untuk menahan hantaman ombak dan mencegah abrasi pantai.',
  },
];
