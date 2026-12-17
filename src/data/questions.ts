import type { QuizQuestion } from '../types/game';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // MISI 1 - Mengenal Wajah Bumi
  {
    id: 'q1-1',
    missionId: 1,
    type: 'multiple-choice',
    prompt: 'Berapa kira-kira perbandingan wilayah perairan dan daratan di permukaan Bumi?',
    options: [
      'Perairan sekitar 71% dan daratan sekitar 29%',
      'Perairan sekitar 29% dan daratan sekitar 71%',
      'Perairan dan daratan sama luasnya, masing-masing 50%',
      'Daratan sekitar 90% dan perairan hanya 10%',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Tepat sekali! Sekitar 71% permukaan Bumi ditutupi oleh perairan seperti samudra, laut, dan sungai, sehingga Bumi sering dijuluki Planet Biru.',
    explanationWrong:
      'Coba ingat kembali! Sebagian besar permukaan Bumi adalah perairan (sekitar 71%), sedangkan daratan hanya sekitar 29%.',
  },
  {
    id: 'q1-2',
    missionId: 1,
    type: 'multiple-choice',
    prompt: 'Manakah kelompok kenampakan alam berikut yang seluruhnya termasuk wilayah PERAIRAN?',
    options: [
      'Gunung, lembah, dan dataran rendah',
      'Sungai, danau, dan selat',
      'Bukit, laut, dan pantai',
      'Dataran tinggi, rawa, dan bukit',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Benar! Sungai, danau, dan selat seluruhnya adalah bagian permukaan Bumi yang berupa perairan.',
    explanationWrong:
      'Perhatikan pilihan lainnya: gunung, lembah, bukit, dan dataran tinggi termasuk wilayah daratan.',
  },
  {
    id: 'q1-3',
    missionId: 1,
    type: 'true-false',
    prompt: 'Pernyataan: Selat adalah laut sempit yang berada di antara dua pulau, seperti Selat Sunda di antara Pulau Jawa dan Sumatera.',
    options: ['Benar', 'Salah'],
    correctIndex: 0,
    explanationCorrect:
      'Benar! Selat merupakan perairan laut sempit yang memisahkan sekaligus menghubungkan dua pulau.',
    explanationWrong:
      'Pernyataan tersebut benar. Selat Sunda memang laut sempit di antara Pulau Jawa dan Pulau Sumatera.',
  },
  {
    id: 'q1-4',
    missionId: 1,
    type: 'multiple-choice',
    prompt: 'Mengapa Bumi menjadi tempat yang sangat baik bagi kehidupan makhluk hidup?',
    options: [
      'Karena Bumi tidak memiliki atmosfer sama sekali',
      'Karena seluruh permukaan Bumi hanya terdiri atas es',
      'Karena memiliki air cair, udara beroksigen, dan suhu yang sesuai',
      'Karena Bumi adalah planet paling dekat dengan Matahari',
    ],
    correctIndex: 2,
    explanationCorrect:
      'Hebat! Air cair, atmosfer yang mengandung oksigen, serta jarak yang pas dari Matahari membuat suhu Bumi nyaman bagi makhluk hidup.',
    explanationWrong:
      'Bumi adalah planet ketiga dari Matahari dan memiliki air cair serta udara yang kaya oksigen untuk bernapas.',
  },
  {
    id: 'q1-5',
    missionId: 1,
    type: 'multiple-choice',
    prompt: 'Cekungan luas di daratan yang dikelilingi perbukitan atau pegunungan dan terisi air tawar disebut...',
    options: ['Samudra', 'Danau', 'Lembah kering', 'Selat'],
    correctIndex: 1,
    explanationCorrect:
      'Tepat! Danau adalah genangan air tawar luas di cekungan daratan, contohnya Danau Toba di Sumatera Utara.',
    explanationWrong:
      'Samudra dan selat berada di wilayah laut, sedangkan cekungan air tawar di daratan disebut danau.',
  },

  // MISI 2 - Perubahan Wajah Bumi
  {
    id: 'q2-1',
    missionId: 2,
    type: 'multiple-choice',
    prompt: 'Contoh perubahan permukaan Bumi yang berlangsung secara CEPAT adalah...',
    options: [
      'Pelapukan batu karang oleh lumut selama ratusan tahun',
      'Pembentukan delta di muara sungai',
      'Gempa bumi dan letusan gunung api',
      'Pengikisan tebing batu oleh angin gurun',
    ],
    correctIndex: 2,
    explanationCorrect:
      'Benar! Gempa bumi dan letusan gunung api dapat mengubah bentuk permukaan Bumi dalam hitungan detik hingga jam.',
    explanationWrong:
      'Pelapukan batuan, pembentukan delta, dan kikisan angin berlangsung sangat lambat hingga bertahun-tahun.',
  },
  {
    id: 'q2-2',
    missionId: 2,
    type: 'multiple-choice',
    prompt: 'Proses pengikisan tanah atau batuan secara perlahan oleh aliran air sungai, ombak laut, atau angin disebut...',
    options: ['Erosi', 'Evaporasi', 'Kondensasi', 'Reboisasi'],
    correctIndex: 0,
    explanationCorrect:
      'Tepat sekali! Erosi adalah pengikisan lapisan tanah atau batuan oleh tenaga air, angin, atau es.',
    explanationWrong:
      'Evaporasi dan kondensasi berkaitan dengan siklus air, reboisasi adalah penanaman kembali hutan, sedangkan pengikisan disebut erosi.',
  },
  {
    id: 'q2-3',
    missionId: 2,
    type: 'true-false',
    prompt: 'Pernyataan: Menanam kembali hutan yang gundul (reboisasi) dan membuat sawah terasering dapat membantu mencegah tanah longsor dan erosi.',
    options: ['Benar', 'Salah'],
    correctIndex: 0,
    explanationCorrect:
      'Benar! Akar pohon mengikat tanah dengan kuat, sedangkan terasering memperlambat aliran air hujan di lereng bukit.',
    explanationWrong:
      'Sebenarnya pernyataan tersebut benar. Reboisasi dan terasering adalah tindakan bijak untuk menjaga kestabilan tanah.',
  },
  {
    id: 'q2-4',
    missionId: 2,
    type: 'multiple-choice',
    prompt: 'Jika hutan di daerah perbukitan ditebang secara liar tanpa ditanami kembali, perubahan apa yang berisiko terjadi saat hujan deras?',
    options: [
      'Air hujan meresap sempurna sehingga tidak ada genangan',
      'Terjadi banjir dan tanah longsor karena tidak ada akar penahan tanah',
      'Gunung di sekitar langsung menjadi danau beku',
      'Tanah menjadi semakin subur dan kokoh',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Betul! Tanpa akar pohon, air hujan langsung menghanyutkan tanah permukaan dan memicu banjir maupun longsor.',
    explanationWrong:
      'Tanpa pepohonan, tanah di lereng mudah tergerus air hujan sehingga berisiko tinggi menimbulkan banjir dan longsor.',
  },
  {
    id: 'q2-5',
    missionId: 2,
    type: 'multiple-choice',
    prompt: 'Pengendapan lumpur dan pasir yang dibawa aliran sungai hingga membentuk daratan baru di muara disebut...',
    options: ['Sedimentasi', 'Abrasi', 'Erupsi', 'Sublimasi'],
    correctIndex: 0,
    explanationCorrect:
      'Hebat! Sedimentasi adalah pengendapan material tanah, pasir, atau kerikil yang terbawa air atau angin.',
    explanationWrong:
      'Proses pengendapan material yang terbawa aliran air maupun angin disebut sedimentasi.',
  },

  // MISI 3 - Rahasia di Dalam Bumi
  {
    id: 'q3-1',
    missionId: 3,
    type: 'multiple-choice',
    prompt: 'Urutan lapisan struktur bagian dalam Bumi dari yang paling LUAR hingga paling DALAM adalah...',
    options: [
      'Inti dalam → Inti luar → Mantel → Kerak Bumi',
      'Kerak Bumi → Mantel → Inti luar → Inti dalam',
      'Mantel → Kerak Bumi → Inti dalam → Inti luar',
      'Kerak Bumi → Inti luar → Mantel → Inti dalam',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Sempurna! Dari luar ke dalam, urutannya adalah Kerak Bumi, Mantel Bumi, Inti Luar, dan Inti Dalam.',
    explanationWrong:
      'Ingat urutannya seperti mengupas buah: bagian terluar tempat kita berpijak adalah Kerak Bumi, lalu Mantel, Inti Luar, dan terdalam adalah Inti Dalam.',
  },
  {
    id: 'q3-2',
    missionId: 3,
    type: 'multiple-choice',
    prompt: 'Lapisan Bumi yang paling tipis dan merupakan tempat makhluk hidup tinggal serta beraktivitas adalah...',
    options: ['Inti dalam', 'Inti luar', 'Mantel Bumi', 'Kerak Bumi'],
    correctIndex: 3,
    explanationCorrect:
      'Benar! Kerak Bumi adalah kulit terluar Bumi berupa batuan padat yang menjadi tempat tinggal kita.',
    explanationWrong:
      'Kita tinggal di bagian terluar yang suhunya sejuk dan padat, yaitu Kerak Bumi.',
  },
  {
    id: 'q3-3',
    missionId: 3,
    type: 'multiple-choice',
    prompt: 'Lapisan Bumi manakah yang paling tebal dan tersusun atas batuan sangat panas yang menjadi sumber magma?',
    options: ['Mantel Bumi', 'Kerak Bumi', 'Atmosfer', 'Inti dalam'],
    correctIndex: 0,
    explanationCorrect:
      'Tepat! Mantel Bumi memiliki ketebalan sekitar 2.900 km dan merupakan lapisan tertebal penyusun bagian dalam Bumi.',
    explanationWrong:
      'Lapisan paling tebal di antara kerak dan inti adalah Mantel Bumi.',
  },
  {
    id: 'q3-4',
    missionId: 3,
    type: 'true-false',
    prompt: 'Pernyataan: Inti luar Bumi berbentuk logam cair yang sangat panas, sedangkan inti dalam berbentuk logam padat karena tekanan yang sangat besar.',
    options: ['Benar', 'Salah'],
    correctIndex: 0,
    explanationCorrect:
      'Hebat! Meski inti dalam bersuhu paling panas, tekanan luar biasa di pusat Bumi memadatkan logam besi dan nikel di sana.',
    explanationWrong:
      'Pernyataan tersebut benar. Inti luar berwujud cair, sedangkan inti dalam berwujud padat akibat tekanan ekstrem.',
  },
  {
    id: 'q3-5',
    missionId: 3,
    type: 'multiple-choice',
    prompt: 'Bagaimana kondisi suhu lapisan Bumi jika kita bergerak semakin dalam menuju pusat Bumi?',
    options: [
      'Semakin dingin hingga membeku',
      'Suhunya selalu sama seperti udara luar',
      'Semakin panas hingga mencapai ribuan derajat Celsius',
      'Panas di kerak, lalu dingin di inti Bumi',
    ],
    correctIndex: 2,
    explanationCorrect:
      'Betul! Semakin mendekati pusat Bumi, suhu dan tekanannya semakin meningkat drastis.',
    explanationWrong:
      'Bagian dalam Bumi menyimpan panas luar biasa, sehingga makin ke dalam suhunya semakin panas.',
  },

  // MISI 4 - Petualangan Siklus Air
  {
    id: 'q4-1',
    missionId: 4,
    type: 'multiple-choice',
    prompt: 'Tahap penguapan air dari laut, sungai, dan danau akibat panas sinar Matahari disebut...',
    options: ['Kondensasi', 'Evaporasi', 'Presipitasi', 'Infiltrasi'],
    correctIndex: 1,
    explanationCorrect:
      'Tepat! Evaporasi adalah proses penguapan air permukaan menjadi uap air karena energi panas Matahari.',
    explanationWrong:
      'Penguapan air karena panas Matahari disebut evaporasi. Kondensasi adalah pengembunan, presipitasi adalah hujan.',
  },
  {
    id: 'q4-2',
    missionId: 4,
    type: 'multiple-choice',
    prompt: 'Ketika uap air naik ke lapisan udara yang dingin lalu berubah menjadi titik-titik air pembentuk awan, proses ini disebut...',
    options: ['Kondensasi', 'Infiltrasi', 'Evaporasi', 'Transpirasi'],
    correctIndex: 0,
    explanationCorrect:
      'Benar! Kondensasi adalah perubahan wujud dari gas (uap air) menjadi cair (titik-titik air awan).',
    explanationWrong:
      'Perubahan uap air menjadi titik-titik air yang berkumpul membentuk awan disebut kondensasi (pengembunan).',
  },
  {
    id: 'q4-3',
    missionId: 4,
    type: 'multiple-choice',
    prompt: 'Mengapa hutan dan tanah yang gembur sangat penting dalam tahap infiltrasi pada siklus air?',
    options: [
      'Karena akar pohon membantu air hujan meresap ke dalam tanah menjadi air tanah',
      'Karena pohon menghentikan turunnya hujan sama sekali',
      'Karena pohon mengubah air tawar menjadi air laut yang asin',
      'Karena tanah yang dibeton menyerap air lebih cepat daripada tanah hutan',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Cerdas! Akar tanaman membuka rongga tanah sehingga air hujan mudah meresap (infiltrasi) dan tersimpan sebagai cadangan air bersih.',
    explanationWrong:
      'Hutan dan tanah gembur membantu proses infiltrasi, yaitu meresapnya air hujan ke dalam tanah.',
  },
  {
    id: 'q4-4',
    missionId: 4,
    type: 'true-false',
    prompt: 'Pernyataan: Pada tahap presipitasi, titik-titik air di awan yang sudah terlalu berat akan jatuh kembali ke permukaan Bumi sebagai hujan.',
    options: ['Benar', 'Salah'],
    correctIndex: 0,
    explanationCorrect:
      'Benar! Presipitasi adalah turunnya air dari atmosfer ke permukaan Bumi, terutama dalam bentuk hujan di wilayah tropis seperti Indonesia.',
    explanationWrong:
      'Pernyataan tersebut benar. Hujan adalah bentuk presipitasi yang paling sering kita jumpai.',
  },
  {
    id: 'q4-5',
    missionId: 4,
    type: 'multiple-choice',
    prompt: 'Perubahan wujud air yang terjadi saat proses EVAPORASI adalah...',
    options: [
      'Padat menjadi cair',
      'Gas menjadi padat',
      'Cair menjadi gas',
      'Gas menjadi cair',
    ],
    correctIndex: 2,
    explanationCorrect:
      'Betul! Saat evaporasi, air yang berwujud cair berubah menjadi uap air yang berwujud gas.',
    explanationWrong:
      'Evaporasi berarti penguapan, yaitu perubahan wujud air dari cair menjadi gas (uap air).',
  },

  // MISI 5 - Arsitek Bentang Alam
  {
    id: 'q5-1',
    missionId: 5,
    type: 'multiple-choice',
    prompt: 'Bentang alam datar yang berada di ketinggian 0–200 meter di atas permukaan laut dan banyak dimanfaatkan untuk permukiman serta sawah padi adalah...',
    options: ['Gunung', 'Dataran tinggi', 'Dataran rendah', 'Lembah curam'],
    correctIndex: 2,
    explanationCorrect:
      'Benar! Dataran rendah mudah dijangkau, relatif rata, dan cocok untuk permukiman, industri, maupun persawahan.',
    explanationWrong:
      'Ketinggian 0–200 mdpl yang datar dan banyak dijadikan pusat kota serta persawahan padi adalah dataran rendah.',
  },
  {
    id: 'q5-2',
    missionId: 5,
    type: 'multiple-choice',
    prompt: 'Daerah seperti Puncak (Bogor) atau Dieng berada di ketinggian dan berudara sejuk sehingga banyak dimanfaatkan untuk...',
    options: [
      'Pelabuhan kapal pesiar besar',
      'Perkebunan teh, kopi, dan sayuran',
      'Tambak garam laut',
      'Penangkapan ikan tuna laut dalam',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Tepat! Dataran tinggi berudara sejuk dan tanahnya subur untuk tanaman teh, stroberi, kentang, dan sayuran.',
    explanationWrong:
      'Pelabuhan dan tambak garam berada di wilayah pantai/pesisir, sedangkan dataran tinggi cocok untuk teh dan sayuran.',
  },
  {
    id: 'q5-3',
    missionId: 5,
    type: 'multiple-choice',
    prompt: 'Dari manakah air sungai pada umumnya berasal (bagian hulu) dan ke manakah airnya mengalir (bagian hilir)?',
    options: [
      'Dari laut mengalir ke puncak gunung',
      'Dari dataran tinggi/pegunungan mengalir menuju daerah lebih rendah dan bermuara di laut atau danau',
      'Dari bawah tanah naik ke puncak gunung tanpa mengalir',
      'Hanya berputar di tengah gurun pasir',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Hebat! Air selalu mengalir dari tempat tinggi (hulu di pegunungan) ke tempat yang lebih rendah hingga muara di laut atau danau.',
    explanationWrong:
      'Mengikuti gravitasi, aliran sungai berawal dari mata air pegunungan (hulu) dan mengalir menuju laut atau danau (hilir).',
  },
  {
    id: 'q5-4',
    missionId: 5,
    type: 'true-false',
    prompt: 'Pernyataan: Menanam pohon bakau (mangrove) di kawasan pantai dapat membantu melindungi pantai dari pengikisan oleh ombak laut (abrasi).',
    options: ['Benar', 'Salah'],
    correctIndex: 0,
    explanationCorrect:
      'Benar! Akar-akar mangrove yang rapat memecah energi ombak laut sehingga pantai tetap terjaga dan menjadi rumah bagi kepiting serta ikan kecil.',
    explanationWrong:
      'Pernyataan tersebut benar. Hutan mangrove adalah pelindung alami garis pantai dari abrasi.',
  },
  {
    id: 'q5-5',
    missionId: 5,
    type: 'multiple-choice',
    prompt: 'Salah satu pemanfaatan sungai besar yang dibendung (seperti Waduk Jatiluhur atau Saguling) adalah...',
    options: [
      'Sebagai Pembangkit Listrik Tenaga Air (PLTA) dan pengairan sawah',
      'Untuk mengeringkan seluruh air sungai agar hilang',
      'Untuk membuat gelombang tsunami di daratan',
      'Untuk mengubah air tawar menjadi lava pijar',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Sempurna! Bendungan/waduk menampung air sungai untuk irigasi pertanian, pasokan air bersih, dan menggerakkan turbin PLTA.',
    explanationWrong:
      'Bendungan memanfaatkan aliran air sungai untuk pengairan (irigasi), penyediaan air baku, dan PLTA.',
  },
];

export function getQuestionsByMission(missionId: number): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.missionId === missionId);
}
