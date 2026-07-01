import { Droplets } from 'lucide-react';
import { POND } from '../constants/location';
import { WATER_QUALITY, getPhStatus } from '../constants/waterQuality';

const toneStyles = {
  good: 'border-emerald-800/60 bg-emerald-950/20 text-emerald-200',
  warning: 'border-amber-800/60 bg-amber-950/20 text-amber-200',
  critical: 'border-red-800/60 bg-red-950/20 text-red-200',
} as const;

export function WaterQualityPanel() {
  const status = getPhStatus(WATER_QUALITY.lastPh);

  return (
    <div className={`p-4 rounded-xl border text-xs ${toneStyles[status.tone]}`}>
      <h2 className="text-base font-bold text-slate-200 flex items-center gap-2 mb-3">
        <Droplets className="text-sky-400" size={18} /> Water Quality
      </h2>
      <div className="flex items-baseline justify-between mb-2">
        <span className="opacity-80">Last pH check</span>
        <span className="text-2xl font-bold font-mono">{WATER_QUALITY.lastPh}</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="opacity-70">
          Target: {WATER_QUALITY.phRange.min}–{WATER_QUALITY.phRange.max}
        </span>
        <span className="font-semibold uppercase tracking-wide text-[10px]">{status.label}</span>
      </div>
      {status.tone === 'warning' && (
        <p className="mt-2 opacity-80">
          pH is at the upper limit. In stagnant rain-fed water, ammonia toxicity is especially dangerous with no inflow to dilute waste.
        </p>
      )}
      <p className="mt-3 pt-3 border-t border-slate-800/60 opacity-70">
        <span className="font-semibold text-slate-300">{POND.label} pond.</span> {POND.note}
      </p>
    </div>
  );
}
