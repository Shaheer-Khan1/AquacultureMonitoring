import { RefreshCw } from 'lucide-react';
import { DAM_LOCATION, POND } from '../constants/location';
import { WATER_QUALITY } from '../constants/waterQuality';

interface DashboardHeaderProps {
  onRefresh: () => void;
  loading: boolean;
  lastRefreshedAt: Date | null;
}

function formatLastRefresh(date: Date): string {
  return date.toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function DashboardHeader({ onRefresh, loading, lastRefreshedAt }: DashboardHeaderProps) {
  return (
    <header className="max-w-7xl mx-auto mb-8 border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <h1 className="text-3xl font-bold tracking-tight text-emerald-400">Live Aquaculture DO Engine</h1>
        </div>
        <p className="text-slate-400 mt-1 text-sm">
          Coordinates: <span className="text-slate-200 font-mono">{DAM_LOCATION.label}</span> | Scale:{' '}
          <span className="text-slate-200">{DAM_LOCATION.scaleKanals} Kanals</span> | Stock:{' '}
          <span className="text-slate-200">{DAM_LOCATION.stockCount.toLocaleString()} Fish</span> | Last pH:{' '}
          <span className="text-slate-200 font-mono">{WATER_QUALITY.lastPh}</span> | Pond:{' '}
          <span className="text-slate-200">{POND.label}</span>
        </p>
        <p className="text-slate-500 mt-1 text-xs max-w-2xl">{POND.note}</p>
      </div>
      <div className="flex flex-col items-start md:items-end gap-2">
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="bg-slate-900 border border-slate-800 hover:border-slate-700 disabled:opacity-60 disabled:cursor-not-allowed p-3 rounded-xl px-5 text-xs font-semibold flex items-center gap-2 transition"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh Live Feed
        </button>
        <p className="text-[11px] text-slate-500">
          {lastRefreshedAt ? (
            <>
              API last synced:{' '}
              <span className="text-slate-300 font-mono">{formatLastRefresh(lastRefreshedAt)}</span>
            </>
          ) : (
            'Awaiting first API sync…'
          )}
        </p>
      </div>
    </header>
  );
}
