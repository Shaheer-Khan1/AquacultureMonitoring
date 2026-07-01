import { AlertTriangle } from 'lucide-react';
import type { WeatherAlert } from '../types/weather';

interface AlertsPanelProps {
  alerts: WeatherAlert[];
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-200 flex items-center gap-2 mb-3">
        <AlertTriangle className="text-red-500" size={18} /> Direct Operational Threats ({alerts.length})
      </h2>
      {alerts.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl text-center text-slate-400 text-xs">
          No lethal ecosystem crash indicators present. Water column steady.
        </div>
      ) : (
        <div className="space-y-2 max-h-[35vh] overflow-y-auto">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-xl border text-xs ${
                alert.type === 'CRITICAL'
                  ? 'bg-red-950/30 border-red-800 text-red-200'
                  : 'bg-amber-950/30 border-amber-800 text-amber-200'
              }`}
            >
              <div className="flex justify-between font-bold mb-1">
                <span className="bg-black/30 px-1.5 py-0.5 rounded text-[10px]">{alert.date}</span>
                <span>{alert.type}</span>
              </div>
              <p className="font-bold mb-0.5">{alert.title}</p>
              <p className="opacity-80">{alert.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
