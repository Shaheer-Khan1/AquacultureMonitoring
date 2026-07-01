import { Fish } from 'lucide-react';
import type { FeedingWindow } from '../types/weather';

interface LowRiskFeedingWindowsPanelProps {
  lowRiskFeedingWindows: FeedingWindow[];
}

export function LowRiskFeedingWindowsPanel({ lowRiskFeedingWindows }: LowRiskFeedingWindowsPanelProps) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-200 flex items-center gap-2 mb-3">
        <Fish className="text-sky-400" size={18} /> Low-Risk Feeding Windows ({lowRiskFeedingWindows.length})
      </h2>
      {lowRiskFeedingWindows.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl text-center text-slate-400 text-xs">
          No safe baseline feeding days forecast. Hold to maintenance rations or skip feeding.
        </div>
      ) : (
        <div className="space-y-2 max-h-[35vh] overflow-y-auto">
          {lowRiskFeedingWindows.map((window) => (
            <div
              key={window.id}
              className="p-3 bg-sky-950/20 border border-sky-900/60 text-sky-200 rounded-xl text-xs"
            >
              <div className="mb-1 font-mono font-bold bg-sky-950/60 inline-block px-1.5 py-0.5 rounded text-[10px]">
                {window.date}
              </div>
              <p className="font-bold text-sky-400 mb-0.5">{window.title}</p>
              <p className="opacity-80">{window.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
