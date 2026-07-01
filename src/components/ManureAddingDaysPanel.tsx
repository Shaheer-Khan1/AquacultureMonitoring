import { Leaf } from 'lucide-react';
import type { FeedingWindow } from '../types/weather';

interface ManureAddingDaysPanelProps {
  manureAddingDays: FeedingWindow[];
}

export function ManureAddingDaysPanel({ manureAddingDays }: ManureAddingDaysPanelProps) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-200 flex items-center gap-2 mb-3">
        <Leaf className="text-lime-400" size={18} /> Manure Adding Days ({manureAddingDays.length})
      </h2>
      {manureAddingDays.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl text-center text-slate-400 text-xs">
          No suitable manure application windows — upcoming sun or dry spell insufficient.
        </div>
      ) : (
        <div className="space-y-2 max-h-[35vh] overflow-y-auto">
          {manureAddingDays.map((day) => (
            <div
              key={day.id}
              className="p-3 bg-lime-950/20 border border-lime-900/50 text-lime-200 rounded-xl text-xs"
            >
              <div className="mb-1 font-mono font-bold bg-lime-950/60 inline-block px-1.5 py-0.5 rounded text-[10px]">
                {day.date}
              </div>
              <p className="font-bold text-lime-400 mb-0.5">{day.title}</p>
              <p className="opacity-80">{day.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
