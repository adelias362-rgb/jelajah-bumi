import { ArrowLeft, FileCheck2, History, Map, Star } from 'lucide-react';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import { REWARDS } from '../../data/rewards';
import type { ExplorerCategoryInfo, PageId, StudentProgress } from '../../types/game';
import { CharacterDialogueCard } from '../../components/Character/CharacterDisplay';
import { GameButton } from '../../components/GameButton/GameButton';
import { ExplorerCategoryCard } from '../../components/Reward/ExplorerCategoryCard';
import { RewardCard } from '../../components/Reward/RewardCard';

interface RewardPageProps {
  progress: StudentProgress;
  totalStars: number;
  badgeCount: number;
  explorerCategory: ExplorerCategoryInfo;
  onNavigate: (page: PageId) => void;
}

export function RewardPage({
  progress,
  totalStars,
  badgeCount,
  explorerCategory,
  onNavigate,
}: RewardPageProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-amber-50 via-emerald-50/40 to-sky-50/40 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-amber-700">
              Pencapaian {progress.studentName ? progress.studentName : 'Penjelajah'}
            </p>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-1">
              Koleksi Reward &amp; Penghargaan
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
            {progress.finalEvaluation.completed && (
              <GameButton
                variant="amber"
                size="sm"
                icon={<FileCheck2 className="w-4 h-4" />}
                onClick={() => onNavigate('finale')}
              >
                Sertifikat
              </GameButton>
            )}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-3xl p-5 border border-amber-200 shadow-sm flex items-center gap-4">
            <span className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Star className="w-6 h-6 fill-amber-400" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-500">Total Bintang</div>
              <div className="font-display font-black text-2xl text-slate-900 tabular-nums">
                {totalStars} / 15
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-emerald-200 shadow-sm flex items-center gap-4">
            <img
              src={UI_BUTTON_ASSETS.reward}
              alt=""
              aria-hidden="true"
              className="h-11 w-auto object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="text-xs font-bold text-slate-500">Medali &amp; Lencana</div>
              <div className="font-display font-black text-2xl text-slate-900 tabular-nums">
                {badgeCount} / {REWARDS.length}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-sky-200 shadow-sm flex items-center gap-4">
            <span className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Map className="w-6 h-6" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-500">Misi Diselesaikan</div>
              <div className="font-display font-black text-2xl text-slate-900 tabular-nums">
                {progress.completedMissions.length} / 5
              </div>
            </div>
          </div>
        </div>

        {/* Explorer Category Tier & 15-Badge Progress */}
        <ExplorerCategoryCard
          badgeCount={badgeCount}
          category={explorerCategory}
          showAllTiers={true}
        />

        <CharacterDialogueCard
          character="bumi"
          pose="idle"
          title="Pesan dari Bumi"
          message="Kumpulkan hingga 15 lencana dan medali dari seluruh misi serta Evaluasi Akhir untuk meraih gelar tertinggi Penjelajah Agung Bumi!"
        />

        {/* Rewards Grid (15 items) */}
        <section aria-label="Daftar Penghargaan" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REWARDS.map((reward) => (
            <RewardCard
              key={reward.id}
              reward={reward}
              unlocked={progress.earnedRewards.includes(reward.id)}
            />
          ))}
        </section>

        {/* Activity History */}
        {progress.activityHistory.length > 0 && (
          <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-700" />
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Riwayat Penyelesaian Aktivitas &amp; Kuis
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {progress.activityHistory.slice(0, 8).map((item) => (
                <div key={item.id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                  <div>
                    <span className="font-bold text-slate-800">{item.title}</span>
                    <span className="text-slate-400 mx-2">·</span>
                    <span className="text-xs text-slate-500">
                      Misi {item.missionId} ({item.type})
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-emerald-700 tabular-nums">
                    Skor {item.score}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
