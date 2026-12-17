export interface OverallObjective {
  id: number;
  missionLabel: string;
  title: string;
  description: string;
  color: 'emerald' | 'amber' | 'orange' | 'sky' | 'teal';
}

export const OVERALL_LEARNING_GOALS = {
  subject: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)',
  grade: 'Kelas V Sekolah Dasar',
  capaian:
    'Peserta didik mampu mengenali karakteristik permukaan Bumi, memahami perubahan alami maupun akibat aktivitas manusia, mengidentifikasi struktur lapisan dalam Bumi, menjelaskan proses siklus air, serta menganalisis ragam bentang alam Indonesia beserta pemanfaatannya.',
  items: [
    {
      id: 1,
      missionLabel: 'Misi 1 · Mengenal Wajah Bumi',
      title: 'Mengenal Bagian Permukaan Bumi',
      description:
        'Memahami Bumi sebagai tempat kehidupan serta membedakan wilayah daratan dan perairan di permukaan Bumi.',
      color: 'emerald',
    },
    {
      id: 2,
      missionLabel: 'Misi 2 · Perubahan Wajah Bumi',
      title: 'Memahami Perubahan Permukaan Bumi',
      description:
        'Mengidentifikasi perubahan Bumi akibat proses alam (cepat dan lambat) serta pengaruh aktivitas manusia.',
      color: 'orange',
    },
    {
      id: 3,
      missionLabel: 'Misi 3 · Rahasia di Dalam Bumi',
      title: 'Mengenal Struktur Bagian Dalam Bumi',
      description:
        'Mengurutkan dan menjelaskan karakteristik kerak Bumi, mantel, inti luar, dan inti dalam Bumi.',
      color: 'amber',
    },
    {
      id: 4,
      missionLabel: 'Misi 4 · Petualangan Siklus Air',
      title: 'Menjelaskan Proses Siklus Air',
      description:
        'Memahami tahapan evaporasi, kondensasi, presipitasi, dan infiltrasi serta peran matahari dan tumbuhan.',
      color: 'sky',
    },
    {
      id: 5,
      missionLabel: 'Misi 5 · Arsitek Bentang Alam',
      title: 'Mengenal Bentang Alam Indonesia',
      description:
        'Membandingkan ciri gunung, dataran tinggi, dataran rendah, sungai, dan pantai beserta proses pembentukannya.',
      color: 'teal',
    },
  ] as OverallObjective[],
};
