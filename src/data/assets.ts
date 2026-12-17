import type { CharacterId, CharacterPose, MissionStatus } from '../types/game';

export const BACKGROUND_ASSETS = {
  home: '/assets/aistudio/bg_home_jelajah_bumi.png_0f50afb5.png',
  worldMap: '/assets/aistudio/bg_peta_petualangan_jelajah_bumi.png_fa6ef5dd.png',
  misi1: '/assets/aistudio/bg_misi_01_mengenal_wajah_bumi.png_0f50afb5.png',
  misi2: '/assets/aistudio/bg_misi_02_perubahan_wajah_bumi.png_750412c9.png',
  misi3: '/assets/aistudio/bg_misi_03_rahasia_di_dalam_bumi.png_744d922c.png',
  misi4: '/assets/aistudio/bg_misi_04_petualangan_siklus_air.png_d681837f.png',
  misi5: '/assets/aistudio/bg_misi_05_arsitek_bentang_alam.png_fce744c8.png',
} as const;

export const CHARACTER_ASSETS = {
  arka: {
    name: 'Arka',
    role: 'Penjelajah Tangguh',
    description: 'Suka mengamati alam sekitar dengan teropong dan kompas.',
    encouraging: '/assets/aistudio/arka_encouraging.png_408fd9da.png',
    explaining: '/assets/aistudio/arka_explaining.png_26d9601c.png',
    celebrating: '/assets/aistudio/arka_celebrating.png_2ab404df.png',
  },
  luna: {
    name: 'Luna',
    role: 'Peneliti Cermat',
    description: 'Suka meneliti bebatuan, air, dan peta menggunakan kaca pembesar.',
    explaining: '/assets/aistudio/luna_explaining.png_9acac4d0.png',
    celebrating: '/assets/aistudio/luna_celebrating.png_eb1133c0.png',
    encouraging: '/assets/aistudio/luna_encouraging.png_25308aaa.png',
  },
  bumi: {
    name: 'Bumi',
    role: 'Sahabat Planet Kita',
    description: 'Maskot Bumi yang ceria dan menyimpan banyak rahasia alam.',
    idle: '/assets/aistudio/bumi_idle.png_f9bf2d75.png',
    thinking: '/assets/aistudio/bumi_thinking.png_082083ba.png',
  },
} as const;

export const CHARACTER_MARKER_ASSETS: Record<CharacterId, string> = {
  arka: '/assets/aistudio/marker_arka.png_30f15411.png',
  luna: '/assets/aistudio/marker_luna.png_4d95e4ec.png',
  bumi: '/assets/aistudio/marker_bumi.png_5fd6dc55.png',
};

export const STATUS_MARKER_ASSETS: Record<MissionStatus, string> = {
  LOCKED: '/assets/aistudio/marker_locked.png_7b0f177a.png',
  AVAILABLE: '/assets/aistudio/marker_available.png_5189c2fe.png',
  ACTIVE: '/assets/aistudio/marker_active.png_0e85addf.png',
  COMPLETED: '/assets/aistudio/marker_completed.png_59ab0a58.png',
};

export const UI_BUTTON_ASSETS = {
  mulai: '/assets/aistudio/btn_mulai.png_0d29750f.png',
  lanjut: '/assets/aistudio/btn_lanjut.png_f47d7933.png',
  kembali: '/assets/aistudio/btn_kembali.png_5cd50f3a.png',
  home: '/assets/aistudio/btn_home.png_30251b57.png',
  petunjuk: '/assets/aistudio/btn_petunjuk.png_9fb33a6e.png',
  tp: '/assets/aistudio/btn_tp.png_d03e14f5.png',
  materi: '/assets/aistudio/btn_materi.png_3816bd68.png',
  kuis: '/assets/aistudio/btn_kuis.png_8e579af5.png',
  game: '/assets/aistudio/btn_game.png_4aa4b36d.png',
  reward: '/assets/aistudio/btn_reward.png_faab3442.png',
  indicatorProgres: '/assets/aistudio/indicator_progres_misi.png_c189bb45.png',
} as const;

export function getCharacterImage(character: CharacterId, pose: CharacterPose): string {
  if (character === 'arka') {
    if (pose === 'celebrating') return CHARACTER_ASSETS.arka.celebrating;
    if (pose === 'explaining') return CHARACTER_ASSETS.arka.explaining;
    return CHARACTER_ASSETS.arka.encouraging;
  }
  if (character === 'luna') {
    if (pose === 'celebrating') return CHARACTER_ASSETS.luna.celebrating;
    if (pose === 'explaining') return CHARACTER_ASSETS.luna.explaining;
    return CHARACTER_ASSETS.luna.encouraging;
  }
  if (pose === 'thinking') {
    return CHARACTER_ASSETS.bumi.thinking;
  }
  return CHARACTER_ASSETS.bumi.idle;
}

export interface AssetInventoryEntry {
  category: string;
  expectedName: string;
  actualFile: string | null;
  status: 'Tersedia' | 'Belum Diunggah (Fallback UI Aktif)';
  notes: string;
}

export const ASSET_INVENTORY: AssetInventoryEntry[] = [
  {
    category: '01_BACKGROUND',
    expectedName: 'Background Homepage',
    actualFile: '/assets/aistudio/bg_home_jelajah_bumi.png_0f50afb5.png',
    status: 'Tersedia',
    notes: 'Digunakan langsung pada Halaman Utama.',
  },
  {
    category: '01_BACKGROUND',
    expectedName: 'Background World Map',
    actualFile: '/assets/aistudio/bg_peta_petualangan_jelajah_bumi.png_fa6ef5dd.png',
    status: 'Tersedia',
    notes: 'Digunakan pada Peta Petualangan interaktif dengan overlay jalur SVG.',
  },
  {
    category: '01_BACKGROUND',
    expectedName: 'Background Misi 1–5',
    actualFile: 'bg_misi_01..05 (5 file tersedia)',
    status: 'Tersedia',
    notes: 'Seluruh 5 latar belakang misi telah terpasang sesuai tema masing-masing misi.',
  },
  {
    category: '03_CHARACTER_MARKERS',
    expectedName: 'marker_arka.png, marker_luna.png, marker_bumi.png',
    actualFile:
      'marker_arka.png_30f15411.png, marker_luna.png_4d95e4ec.png, marker_bumi.png_5fd6dc55.png',
    status: 'Tersedia',
    notes: 'Digunakan sebagai penanda karakter di Peta Petualangan dan pemilih pemandu.',
  },
  {
    category: '04_STATUS_MARKERS',
    expectedName: 'marker_locked, marker_available, marker_active, marker_completed',
    actualFile:
      'marker_locked.png_7b0f177a.png, marker_available.png_5189c2fe.png, marker_active.png_0e85addf.png, marker_completed.png_59ab0a58.png',
    status: 'Tersedia',
    notes: 'PNG transparan (RGBA) terpasang pada seluruh node peta dan legenda halaman Petunjuk.',
  },
  {
    category: '06_CHARACTER_ASSETS',
    expectedName: 'character_arka, character_luna, character_bumi (8 pose)',
    actualFile: 'arka_*, luna_*, bumi_* (8 file RGBA tersedia)',
    status: 'Tersedia',
    notes: 'PNG transparan berkualitas tinggi (RGBA).',
  },
  {
    category: '07_UI_ASSETS (Navigasi & Belajar)',
    expectedName:
      'btn_mulai, btn_lanjut, btn_kembali, btn_home, btn_petunjuk, btn_tp, btn_materi, btn_kuis, btn_game, btn_reward, indicator_progres_misi',
    actualFile: '11 file aset UI asli tersedia di /assets/aistudio/',
    status: 'Tersedia',
    notes: 'Terintegrasi pada tombol navigasi, beranda, tab tahapan misi, dan indikator progres.',
  },
  {
    category: '02_LOCATION_ICONS',
    expectedName: 'icon_base_camp.png, icon_misi_01..05.png, icon_puncak_petualangan.png',
    actualFile: null,
    status: 'Belum Diunggah (Fallback UI Aktif)',
    notes: 'Menggunakan komponen ikon lokasi SVG yang dipadukan dengan marker status asli.',
  },
  {
    category: '07_UI_ASSETS (Kontrol & Hasil)',
    expectedName: 'btn_hasil.png, btn_sound_on.png, btn_sound_off.png, btn_pause.png, btn_close.png',
    actualFile: null,
    status: 'Belum Diunggah (Fallback UI Aktif)',
    notes: 'Menggunakan ikon kontrol UI responsif yang konsisten dengan tema warna Jelajah Bumi.',
  },
];
