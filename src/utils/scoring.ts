export interface AchievementCategory {
  label: string;
  description: string;
  badgeColor: string;
}

export function calculateScoreScale100(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function calculateCombinedMissionScore(activityScore: number, quizScore: number): number {
  // 40% aktivitas interaktif + 60% kuis evaluasi
  return Math.round(activityScore * 0.4 + quizScore * 0.6);
}

export function calculateStarsForScore(score: number): number {
  if (score >= 90) return 3;
  if (score >= 75) return 2;
  if (score >= 50) return 1;
  return 1; // Minimal 1 bintang penghargaan usaha ketika misi diselesaikan
}

export function getAchievementCategory(score: number): AchievementCategory {
  if (score >= 90) {
    return {
      label: 'Penjelajah Hebat',
      description: 'Luar biasa! Pemahamanmu tentang Bumi sangat mendalam dan teliti.',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-400',
    };
  }
  if (score >= 80) {
    return {
      label: 'Penjelajah Cerdas',
      description: 'Hebat! Kamu sudah menguasai sebagian besar materi dengan sangat baik.',
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-400',
    };
  }
  if (score >= 70) {
    return {
      label: 'Penjelajah Berkembang',
      description: 'Bagus! Terus berlatih dan baca kembali materi agar semakin mantap.',
      badgeColor: 'bg-sky-100 text-sky-900 border-sky-400',
    };
  }
  return {
    label: 'Ayo Berlatih Lagi',
    description: 'Semangat! Setiap penjelajah hebat belajar dari mencoba kembali.',
    badgeColor: 'bg-orange-100 text-orange-900 border-orange-400',
  };
}

import type { ExplorerCategoryId, ExplorerCategoryInfo } from '../types/game';

export const EXPLORER_CATEGORIES: ExplorerCategoryInfo[] = [
  {
    id: 'pemula',
    title: 'PETUALANG PEMULA',
    rangeLabel: '0–4 lencana',
    minBadges: 0,
    maxBadges: 4,
    description:
      'Penjelajah yang baru memulai perjalanan mengenal Bumi dan sedang mengembangkan rasa ingin tahu serta keberanian untuk bereksplorasi.',
    accentColor: 'emerald',
  },
  {
    id: 'muda',
    title: 'PENJELAJAH MUDA BUMI',
    rangeLabel: '5–9 lencana',
    minBadges: 5,
    maxBadges: 9,
    description:
      'Penjelajah yang menunjukkan semangat belajar, keberanian, dan usaha dalam mengumpulkan lencana petualangan.',
    accentColor: 'sky',
  },
  {
    id: 'tangguh',
    title: 'PENJELAJAH TANGGUH BUMI',
    rangeLabel: '10–14 lencana',
    minBadges: 10,
    maxBadges: 14,
    description:
      'Penjelajah yang menunjukkan ketekunan, pengetahuan, dan kemampuan menyelesaikan berbagai tantangan.',
    accentColor: 'orange',
  },
  {
    id: 'agung',
    title: 'PENJELAJAH AGUNG BUMI',
    rangeLabel: '15 lencana',
    minBadges: 15,
    maxBadges: 15,
    description:
      'Gelar tertinggi bagi penjelajah yang berhasil mengumpulkan seluruh lencana dalam perjalanan JELAJAH BUMI.',
    accentColor: 'gold',
  },
];

export const CATEGORY_RANK: Record<ExplorerCategoryId, number> = {
  pemula: 0,
  muda: 1,
  tangguh: 2,
  agung: 3,
};

export function getExplorerCategoryByBadgeCount(badgeCount: number): ExplorerCategoryInfo {
  if (badgeCount >= 15) return EXPLORER_CATEGORIES[3];
  if (badgeCount >= 10) return EXPLORER_CATEGORIES[2];
  if (badgeCount >= 5) return EXPLORER_CATEGORIES[1];
  return EXPLORER_CATEGORIES[0];
}

export function calculateFinalEvaluationScore(correctCount: number): number {
  return Math.round((correctCount / 10) * 100);
}

export function getFinalEvaluationFeedback(score: number): {
  headline: string;
  learningFeedback: string;
  motivation: string;
} {
  if (score >= 90) {
    return {
      headline: 'Sangat Mengagumkan!',
      learningFeedback:
        'Pemahamanmu tentang permukaan Bumi, perubahannya, lapisan dalam Bumi, siklus air, dan bentang alam Indonesia sudah sangat kuat dan menyeluruh.',
      motivation:
        'Pertahankan rasa ingin tahumu! Teruslah menjadi sahabat alam yang peduli menjaga kelestarian planet Bumi.',
    };
  }
  if (score >= 70) {
    return {
      headline: 'Hebat! Pemahamanmu Baik!',
      learningFeedback:
        'Sebagian besar konsep penting IPAS dari Misi 1 hingga Misi 5 sudah kamu kuasai dengan baik.',
      motivation:
        'Kamu sudah sangat tangguh! Jika ingin meningkatkan nilai atau menambah koleksi lencana, kamu boleh meninjau materi dan mengulang tantangan kapan saja.',
    };
  }
  return {
    headline: 'Bagus Sudah Menyelesaikan Tantangan!',
    learningFeedback:
      'Kamu telah berani menyelesaikan seluruh tantangan dari Misi 1 sampai Pos Akhir. Beberapa konsep masih dapat kamu pelajari kembali pada kartu materi tiap misi.',
    motivation:
      'Setiap penjelajah hebat tumbuh dari proses belajar. Terus bersemangat, baca kembali materi misi favoritmu, dan coba lagi untuk hasil lebih tinggi!',
  };
}
