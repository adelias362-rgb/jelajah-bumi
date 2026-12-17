import { Info } from 'lucide-react';
import { UI_BUTTON_ASSETS } from '../../data/assets';
import type { MissionData } from '../../types/game';
import { Misi1SurfaceSortingGame } from './Misi1SurfaceSortingGame';
import { Misi2EarthChangeGame } from './Misi2EarthChangeGame';
import { Misi3EarthLayersGame } from './Misi3EarthLayersGame';
import { Misi4WaterCycleSimGame } from './Misi4WaterCycleSimGame';
import { Misi5LandformArchitectGame } from './Misi5LandformArchitectGame';

interface MissionActivityRouterProps {
  mission: MissionData;
  onCompleteActivity: (score: number) => void;
  onPlaySfx: (type: 'click' | 'correct' | 'wrong') => void;
}

export function MissionActivityRouter({
  mission,
  onCompleteActivity,
  onPlaySfx,
}: MissionActivityRouterProps) {
  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-emerald-200 shadow-xl space-y-5">
      {/* Header & Instructions */}
      <div className="space-y-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <img
            src={UI_BUTTON_ASSETS.game}
            alt=""
            aria-hidden="true"
            className="h-9 w-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="text-xs font-bold text-slate-500">
              {mission.code} · Aktivitas Permainan Interaktif
            </div>
            <h2 className="font-display font-black text-xl sm:text-2xl text-slate-900">
              {mission.activityTitle}
            </h2>
          </div>
        </div>

        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5 flex items-start gap-2.5 text-sm text-sky-950">
          <Info className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <span>
            <strong>Petunjuk:</strong> {mission.activityInstruction}
          </span>
        </div>
      </div>

      {/* Mission-Specific Game */}
      {mission.id === 1 && (
        <Misi1SurfaceSortingGame onComplete={onCompleteActivity} onPlaySfx={onPlaySfx} />
      )}
      {mission.id === 2 && (
        <Misi2EarthChangeGame onComplete={onCompleteActivity} onPlaySfx={onPlaySfx} />
      )}
      {mission.id === 3 && (
        <Misi3EarthLayersGame onComplete={onCompleteActivity} onPlaySfx={onPlaySfx} />
      )}
      {mission.id === 4 && (
        <Misi4WaterCycleSimGame onComplete={onCompleteActivity} onPlaySfx={onPlaySfx} />
      )}
      {mission.id === 5 && (
        <Misi5LandformArchitectGame onComplete={onCompleteActivity} onPlaySfx={onPlaySfx} />
      )}
    </div>
  );
}
