import { BACKGROUND_ASSETS } from './assets';
import type { MissionData } from '../types/game';

export const MISSIONS: MissionData[] = [
  {
    id: 1,
    code: 'MISI 1',
    title: 'Mengenal Wajah Bumi',
    subtitle: 'Daratan, Perairan, dan Tempat Kehidupan',
    backgroundUrl: BACKGROUND_ASSETS.misi1,
    themeColor: 'emerald',
    accentColor: '#059669',
    mapCoords: { x: 25, y: 50 },
    introSpeaker: 'arka',
    introDialogue:
      'Selamat datang di pos pertama! Lihat pemandangan indah ini. Ada air terjun, danau, gunung, dan lembah hijau. Ayo kita selidiki bagaimana wajah Bumi terbentuk dan bagian apa saja yang menyusunnya!',
    missionGoal:
      'Mengenal Bumi sebagai tempat kehidupan serta membedakan berbagai bentuk daratan dan perairan di permukaan Bumi.',
    objectives: [
      'Menjelaskan mengapa Bumi cocok menjadi tempat hidup makhluk hidup.',
      'Membandingkan luas wilayah perairan (sekitar 71%) dan daratan (sekitar 29%).',
      'Mengidentifikasi contoh kenampakan daratan dan perairan di Indonesia.',
    ],
    slides: [
      {
        id: 'm1-s1',
        title: 'Bumi, Rumah Bagi Semua Makhluk Hidup',
        speaker: 'bumi',
        pose: 'idle',
        summary:
          'Bumi adalah planet ketiga dari Matahari dan satu-satunya planet yang diketahui memiliki air cair melimpah serta atmosfer yang kaya oksigen.',
        keyPoints: [
          'Memiliki suhu yang hangat dan sesuai untuk kehidupan manusia, hewan, dan tumbuhan.',
          'Sekitar 71% permukaan Bumi tertutup perairan (laut, samudra, sungai, danau).',
          'Sekitar 29% sisanya berupa daratan (benua, pulau, gunung, dan dataran).',
        ],
        exampleIndonesia:
          'Indonesia disebut negara maritim dan kepulauan karena memiliki lebih dari 17.000 pulau yang dikelilingi lautan luas.',
        diagramType: 'earth-ratio',
      },
      {
        id: 'm1-s2',
        title: 'Mengenal Bagian Daratan dan Perairan',
        speaker: 'luna',
        pose: 'explaining',
        summary:
          'Permukaan Bumi tidak rata seperti bola kaca. Ada bagian daratan yang menjulang tinggi maupun datar, dan ada cekungan yang terisi air.',
        keyPoints: [
          'Wilayah Daratan: Gunung, pegunungan, bukit, lembah, dataran tinggi, dataran rendah, dan pantai.',
          'Wilayah Perairan: Samudra, laut, selat, teluk, sungai, danau, dan rawa.',
          'Daratan dan perairan saling terhubung dan mendukung kehidupan sehari-hari.',
        ],
        exampleIndonesia:
          'Sungai Kapuas di Kalimantan Barat adalah sungai terpanjang di Indonesia, sedangkan Danau Toba di Sumatera Utara adalah danau vulkanik terbesar.',
        diagramType: 'land-vs-water',
      },
    ],
    activityTitle: 'Sortir Wajah Bumi: Daratan atau Perairan?',
    activityInstruction:
      'Seret atau ketuk setiap kartu kenampakan alam Indonesia ke dalam kotak Daratan atau Perairan yang tepat!',
    rewardId: 'medal_misi_1',
  },
  {
    id: 2,
    code: 'MISI 2',
    title: 'Perubahan Wajah Bumi',
    subtitle: 'Perubahan Cepat, Lambat, dan Peran Manusia',
    backgroundUrl: BACKGROUND_ASSETS.misi2,
    themeColor: 'orange',
    accentColor: '#ea580c',
    mapCoords: { x: 31, y: 39 },
    introSpeaker: 'luna',
    introDialogue:
      'Lihat asap di puncak gunung api itu dan tebing yang terkikis air sungai! Ternyata wajah Bumi selalu berubah dari waktu ke waktu. Ada yang terjadi dalam hitungan detik, ada pula yang memakan waktu ribuan tahun!',
    missionGoal:
      'Memahami penyebab perubahan permukaan Bumi secara alami (cepat dan lambat) serta pengaruh aktivitas manusia.',
    objectives: [
      'Membedakan perubahan permukaan Bumi yang berlangsung cepat dan lambat.',
      'Menjelaskan pengaruh air, angin, dan suhu dalam proses pelapukan dan erosi.',
      'Mengidentifikasi dampak positif dan negatif aktivitas manusia terhadap permukaan Bumi.',
    ],
    slides: [
      {
        id: 'm2-s1',
        title: 'Perubahan Cepat dan Perubahan Lambat',
        speaker: 'arka',
        pose: 'explaining',
        summary:
          'Permukaan Bumi terus mengalami perubahan bentuk. Berdasarkan kecepatannya, perubahan dibagi menjadi perubahan cepat dan perubahan lambat.',
        keyPoints: [
          'Perubahan Cepat: Terjadi tiba-tiba dalam waktu singkat, seperti letusan gunung api, gempa bumi, tsunami, banjir bandang, dan tanah longsor.',
          'Perubahan Lambat: Terjadi bertahap selama puluhan hingga jutaan tahun, seperti pelapukan batuan, pengikisan (erosi) oleh air/angin, dan pengendapan (sedimentasi).',
          'Air hujan, aliran sungai, ombak laut, dan tiupan angin perlahan mengikis batu dan tanah.',
        ],
        exampleIndonesia:
          'Letusan Gunung Merapi atau Gunung Semeru mengubah bentuk lereng gunung dengan cepat, sedangkan ngarai Sianok di Sumatera Barat terbentuk dari kikisan sungai selama ribuan tahun.',
        diagramType: 'fast-vs-slow',
      },
      {
        id: 'm2-s2',
        title: 'Pengaruh Aktivitas Manusia',
        speaker: 'bumi',
        pose: 'thinking',
        summary:
          'Manusia juga ikut mengubah wajah Bumi untuk memenuhi kebutuhan hidupnya. Kita harus bijak agar perubahan tersebut tidak merusak alam.',
        keyPoints: [
          'Tindakan menjaga alam: Menanam pohon (reboisasi), membuat terasering di lereng miring untuk mencegah longsor, dan menanam mangrove di pantai.',
          'Tindakan merusak: Penebangan hutan liar dan pembuangan sampah ke sungai yang memicu banjir dan erosi.',
          'Pembangunan bendungan, jalan, dan persawahan juga mengubah bentuk permukaan Bumi.',
        ],
        exampleIndonesia:
          'Sawah terasering di Bali dan Jawa membantu menahan laju air hujan di perbukitan agar tanah subur tidak hanyut terbawa erosi.',
        diagramType: 'human-nature',
      },
    ],
    activityTitle: 'Tantangan Perubahan Wajah Bumi',
    activityInstruction:
      'Kelompokkan peristiwa alam berdasarkan kecepatannya, lalu pasangkan penyebab dengan akibat yang ditimbulkannya!',
    rewardId: 'medal_misi_2',
  },
  {
    id: 3,
    code: 'MISI 3',
    title: 'Rahasia di Dalam Bumi',
    subtitle: 'Kerak, Mantel, Inti Luar, dan Inti Dalam',
    backgroundUrl: BACKGROUND_ASSETS.misi3,
    themeColor: 'amber',
    accentColor: '#d97706',
    mapCoords: { x: 39, y: 26 },
    introSpeaker: 'bumi',
    introDialogue:
      'Kita memasuki gua kristal rahasia! Pernahkah kamu membayangkan apa yang ada jauh di bawah kaki kita? Ternyata bagian dalam tubuhku berlapis-lapis seperti buah alpukat atau telur rebus lho!',
    missionGoal:
      'Mengenal struktur lapisan bagian dalam Bumi beserta karakteristik suhu, ketebalan, dan wujud materinya.',
    objectives: [
      'Menyebutkan 4 lapisan utama penyusun bagian dalam Bumi secara berurutan.',
      'Membedakan karakteristik kerak Bumi, mantel Bumi, inti luar, dan inti dalam.',
      'Memahami hubungan panas di dalam Bumi dengan aktivitas gunung api.',
    ],
    slides: [
      {
        id: 'm3-s1',
        title: 'Empat Lapisan Struktur Bagian Dalam Bumi',
        speaker: 'bumi',
        pose: 'idle',
        summary:
          'Jika Bumi dibelah dari permukaan hingga pusatnya, terdapat empat lapisan utama yang memiliki suhu dan sifat berbeda-beda.',
        keyPoints: [
          '1. Kerak Bumi: Lapisan paling luar dan paling tipis (sekitar 5–70 km), berupa batuan padat tempat manusia hidup.',
          '2. Mantel Bumi: Lapisan paling tebal (sekitar 2.900 km), tersusun atas batuan sangat panas yang sebagian bersifat kental/plastis dan menghasilkan magma.',
          '3. Inti Luar: Terbuat dari logam besi dan nikel berbentuk cair sangat panas.',
          '4. Inti Dalam: Pusat Bumi berupa logam besi dan nikel padat karena tekanan sangat besar, suhunya paling panas (sekitar 5.000–6.000 °C).',
        ],
        exampleIndonesia:
          'Panas dari mantel Bumi mendorong magma naik ke permukaan melalui gunung api di Indonesia seperti Gunung Bromo dan Gunung Rinjani.',
        diagramType: 'earth-layers',
      },
      {
        id: 'm3-s2',
        title: 'Mengapa Suhu Makin ke Dalam Makin Panas?',
        speaker: 'luna',
        pose: 'explaining',
        summary:
          'Semakin dalam kita menuju pusat Bumi, tekanan dan suhunya semakin tinggi. Lapisan kerak yang sejuk melindungi makhluk hidup di permukaan.',
        keyPoints: [
          'Kerak Bumi terbagi menjadi kerak benua (lebih tebal) dan kerak samudra (lebih tipis namun padat).',
          'Pergerakan panas di mantel membuat lempeng kerak Bumi bergerak perlahan dan dapat memicu gempa bumi.',
          'Putaran logam cair di inti luar menghasilkan medan magnet Bumi yang melindungi kita dari radiasi Matahari.',
        ],
        exampleIndonesia:
          'Indonesia terletak di pertemuan beberapa lempeng kerak Bumi, sehingga memiliki banyak gunung berapi dan tanah yang subur.',
        diagramType: 'layer-details',
      },
    ],
    activityTitle: 'Susun & Kenali Penampang Dalam Bumi',
    activityInstruction:
      'Susun 4 lapisan Bumi secara berurutan dari lapisan terluar hingga terdalam, lalu cocokkan sifat setiap lapisan!',
    rewardId: 'medal_misi_3',
  },
  {
    id: 4,
    code: 'MISI 4',
    title: 'Petualangan Siklus Air',
    subtitle: 'Evaporasi, Kondensasi, Presipitasi, dan Infiltrasi',
    backgroundUrl: BACKGROUND_ASSETS.misi4,
    themeColor: 'sky',
    accentColor: '#0284c7',
    mapCoords: { x: 64, y: 37 },
    introSpeaker: 'arka',
    introDialogue:
      'Wah, lihat sinar Matahari menguapkan air laut, lalu muncul awan, hujan, dan pelangi! Mengapa air di Bumi tidak pernah habis meski kita gunakan setiap hari? Ayo jalankan simulasi siklus air untuk menemukan jawabannya!',
    missionGoal:
      'Memahami tahapan siklus air, perubahan wujud air yang terjadi, serta pentingnya menjaga daerah resapan air.',
    objectives: [
      'Menjelaskan proses evaporasi, transpirasi, kondensasi, presipitasi, dan infiltrasi.',
      'Mengidentifikasi perubahan wujud air (menguap dan mengembun) dalam siklus air.',
      'Menganalisis pengaruh pepohonan dan panas Matahari terhadap keseimbangan air.',
    ],
    slides: [
      {
        id: 'm4-s1',
        title: 'Perjalanan Air yang Terus Berputar',
        speaker: 'luna',
        pose: 'explaining',
        summary:
          'Siklus air (daur hidrologi) adalah perputaran air secara terus-menerus dari permukaan Bumi ke atmosfer lalu kembali lagi ke Bumi.',
        keyPoints: [
          'Evaporasi: Air laut, sungai, dan danau menguap menjadi uap air karena panas Matahari. (Transpirasi terjadi saat tumbuhan ikut melepaskan uap air).',
          'Kondensasi: Uap air naik ke langit yang dingin lalu mengembun menjadi titik-titik air halus membentuk awan.',
          'Presipitasi: Titik-titik air di awan makin berat lalu jatuh sebagai hujan.',
          'Infiltrasi: Air hujan meresap ke pori-pori tanah menjadi cadangan air tanah, sementara sisanya mengalir kembali ke sungai dan laut.',
        ],
        exampleIndonesia:
          'Hutan tropis di Indonesia berperan penting membantu proses infiltrasi sehingga mata air tetap mengalir saat musim kemarau.',
        diagramType: 'water-cycle-overview',
      },
      {
        id: 'm4-s2',
        title: 'Perubahan Wujud Air & Menjaga Keseimbangan',
        speaker: 'bumi',
        pose: 'idle',
        summary:
          'Dalam siklus air, air berubah wujud dari cair menjadi gas, lalu kembali menjadi cair (atau padat berupa es di puncak gunung tinggi).',
        keyPoints: [
          'Menguap (Cair → Gas): Terjadi saat evaporasi karena menyerap panas Matahari.',
          'Mengembun (Gas → Cair): Terjadi saat kondensasi karena uap air bertemu udara dingin.',
          'Jika lahan dipenuhi beton tanpa pohon, proses infiltrasi terganggu dan air hujan lebih mudah menyebabkan genangan atau banjir.',
        ],
        exampleIndonesia:
          'Membuat lubang biopori dan menanam pohon di halaman sekolah membantu mempercepat infiltrasi air hujan ke dalam tanah.',
        diagramType: 'water-states',
      },
    ],
    activityTitle: 'Simulasi Interaktif & Urutan Siklus Air',
    activityInstruction:
      'Atur panas Matahari dan tutupan pohon untuk mengamati siklus air secara langsung, lalu susun 4 tahapan siklus air secara berurutan!',
    rewardId: 'medal_misi_4',
  },
  {
    id: 5,
    code: 'MISI 5',
    title: 'Arsitek Bentang Alam',
    subtitle: 'Gunung, Dataran Tinggi, Dataran Rendah, Sungai, dan Pantai',
    backgroundUrl: BACKGROUND_ASSETS.misi5,
    themeColor: 'teal',
    accentColor: '#0d9488',
    mapCoords: { x: 79, y: 42 },
    introSpeaker: 'luna',
    introDialogue:
      'Di pos terakhir sebelum Puncak Petualangan, kita akan menjadi Arsitek Bentang Alam! Lihat bagaimana pegunungan, sawah terasering, bendungan, sungai, dan permukiman tertata sesuai ketinggian dan kondisi alamnya.',
    missionGoal:
      'Mengenal berbagai bentuk bentang alam di Indonesia, ciri ketinggiannya, proses pembentukannya, serta pemanfaatannya oleh masyarakat.',
    objectives: [
      'Membedakan ciri gunung, dataran tinggi, dataran rendah, sungai, dan pantai.',
      'Menghubungkan kondisi bentang alam dengan mata pencaharian dan kehidupan masyarakat.',
      'Menjelaskan proses alam yang membentuk bentang alam tersebut.',
    ],
    slides: [
      {
        id: 'm5-s1',
        title: 'Mengenal Bentang Alam dari Puncak ke Pesisir',
        speaker: 'arka',
        pose: 'explaining',
        summary:
          'Bentang alam adalah hamparan permukaan Bumi dengan bentuk, ketinggian, dan ciri alam yang khas.',
        keyPoints: [
          'Gunung: Bagian daratan yang menjulang tinggi (lebih dari 600 meter di atas permukaan laut/mdpl) dengan puncak dan lereng curam.',
          'Dataran Tinggi: Wilayah datar di ketinggian (umumnya di atas 200–500 mdpl) yang berudara sejuk.',
          'Dataran Rendah: Wilayah datar yang luas dengan ketinggian 0–200 mdpl, cocok untuk permukiman dan persawahan.',
        ],
        exampleIndonesia:
          'Dataran Tinggi Dieng di Jawa Tengah terkenal dengan udara sejuk dan perkebunan sayuran, sedangkan Dataran Rendah Pantura menjadi pusat pertanian padi dan kota besar.',
        diagramType: 'landform-elevation',
      },
      {
        id: 'm5-s2',
        title: 'Sungai dan Pantai yang Penuh Manfaat',
        speaker: 'bumi',
        pose: 'idle',
        summary:
          'Aliran air dan pertemuan darat-laut membentuk bentang alam perairan yang sangat bermanfaat bagi kehidupan manusia.',
        keyPoints: [
          'Sungai: Aliran air tawar alami dari hulu (pegunungan) menuju hilir/muara (laut atau danau). Digunakan untuk irigasi, transportasi, dan pembangkit listrik (PLTA).',
          'Pantai: Daerah perbatasan antara daratan dan lautan. Terbentuk akibat gelombang air laut dan pengendapan pasir/batuan.',
          'Menjaga hutan mangrove di pantai membantu melindungi garis pantai dari pengikisan ombak (abrasi).',
        ],
        exampleIndonesia:
          'Bendungan Jatiluhur di Jawa Barat memanfaatkan aliran Sungai Citarum untuk mengairi sawah dan menghasilkan listrik bagi jutaan rumah.',
        diagramType: 'landform-benefits',
      },
    ],
    activityTitle: 'Arsitek Bentang Alam Indonesia',
    activityInstruction:
      'Pasangkan 5 bentang alam dengan karakteristiknya, lalu rancang tata letak bentang alam dari pegunungan hingga pesisir pantai!',
    rewardId: 'medal_misi_5',
  },
];

export const BASE_CAMP_COORDS = { x: 14, y: 74 };
export const PEAK_COORDS = { x: 87, y: 18 };
