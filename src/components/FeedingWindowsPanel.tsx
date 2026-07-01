import { Utensils } from 'lucide-react';
import type { FeedingWindow } from '../types/weather';

interface FeedingWindowsPanelProps {
  feedingWindows: FeedingWindow[];
}

export function FeedingWindowsPanel({ feedingWindows }: FeedingWindowsPanelProps) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-200 flex items-center gap-2 mb-3">
        <Utensils className="text-emerald-400" size={18} /> High-Yield Feeding Windows ({feedingWindows.length})
      </h2>
      {feedingWindows.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl text-center text-slate-400 text-xs">
          Atmospheric conditions poor for high-density feeding. Feed restricted baselines.
        </div>
      ) : (
        <div className="space-y-2 max-h-[35vh] overflow-y-auto">
          {feedingWindows.map((window) => (
            <div
              key={window.id}
              className="p-3 bg-emerald-950/20 border border-emerald-900/60 text-emerald-200 rounded-xl text-xs"
            >
              <div className="mb-1 font-mono font-bold bg-emerald-950/60 inline-block px-1.5 py-0.5 rounded text-[10px]">
                {window.date}
              </div>
              <p className="font-bold text-emerald-400 mb-0.5">{window.title}</p>
              <p className="opacity-80">{window.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
