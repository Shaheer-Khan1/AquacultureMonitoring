import { Ban } from 'lucide-react';
import type { FeedingWindow } from '../types/weather';

interface ZeroFeedingDaysPanelProps {
  zeroFeedingDays: FeedingWindow[];
}

export function ZeroFeedingDaysPanel({ zeroFeedingDays }: ZeroFeedingDaysPanelProps) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-200 flex items-center gap-2 mb-3">
        <Ban className="text-orange-400" size={18} /> Zero Feeding Days ({zeroFeedingDays.length})
      </h2>
      {zeroFeedingDays.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl text-center text-slate-400 text-xs">
          No mandatory feed suspension days in the forecast window.
        </div>
      ) : (
        <div className="space-y-2 max-h-[35vh] overflow-y-auto">
          {zeroFeedingDays.map((day) => (
            <div
              key={day.id}
              className="p-3 bg-orange-950/25 border border-orange-900/60 text-orange-200 rounded-xl text-xs"
            >
              <div className="mb-1 font-mono font-bold bg-orange-950/60 inline-block px-1.5 py-0.5 rounded text-[10px]">
                {day.date}
              </div>
              <p className="font-bold text-orange-400 mb-0.5">{day.title}</p>
              <p className="opacity-80">{day.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
