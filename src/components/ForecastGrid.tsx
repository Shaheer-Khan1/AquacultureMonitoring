import { Sun } from 'lucide-react';
import type { DailyForecast, FeedingWindow, WeatherAlert } from '../types/weather';

interface ForecastGridProps {
  forecast: DailyForecast[];
  alerts: WeatherAlert[];
  feedingWindows: FeedingWindow[];
  lowRiskFeedingWindows: FeedingWindow[];
  zeroFeedingDays: FeedingWindow[];
  manureAddingDays: FeedingWindow[];
}

export function ForecastGrid({
  forecast,
  alerts,
  feedingWindows,
  lowRiskFeedingWindows,
  zeroFeedingDays,
  manureAddingDays,
}: ForecastGridProps) {
  return (
    <div className="lg:col-span-2 space-y-4">
      <h2 className="text-base font-bold text-slate-200 flex items-center gap-2">
        <Sun className="text-emerald-400" size={18} /> 16-Day Vector Forecast Grid
      </h2>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500 mb-1">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm bg-red-600" /> Critical threat
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm bg-orange-600" /> Zero feed
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm bg-emerald-700/80" /> High-yield feed
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm bg-sky-700/80" /> Low-risk feed
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm bg-lime-600" /> Manure add
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[75vh] overflow-y-auto p-2 border border-slate-900 rounded-2xl bg-slate-900/20">
        {forecast.map((day) => {
          const isCritical = alerts.some((a) => a.date === day.date && a.type === 'CRITICAL');
          const isZeroFeed = zeroFeedingDays.some((f) => f.date === day.date);
          const isHighYield = feedingWindows.some((f) => f.date === day.date);
          const isLowRisk = lowRiskFeedingWindows.some((f) => f.date === day.date);
          const isManure = manureAddingDays.some((f) => f.date === day.date);

          return (
            <div
              key={day.date}
              className={`p-3 rounded-xl border text-[11px] transition-all ${
                isCritical
                  ? 'bg-gradient-to-b from-red-950/70 to-slate-900 border-red-600'
                  : isZeroFeed
                    ? 'bg-gradient-to-b from-orange-950/50 to-slate-900 border-orange-700/80'
                    : isHighYield
                      ? 'bg-gradient-to-b from-emerald-950/40 to-slate-900 border-emerald-700/80'
                      : isLowRisk
                        ? 'bg-gradient-to-b from-sky-950/40 to-slate-900 border-sky-700/80'
                        : isManure
                          ? 'bg-gradient-to-b from-lime-950/30 to-slate-900 border-lime-800/70'
                          : 'bg-slate-900/70 border-slate-800'
              }`}
            >
              <p className="font-semibold text-slate-400 mb-1.5 border-b border-slate-800 pb-1 flex justify-between">
                <span>{day.date}</span>
                {isManure && !isZeroFeed && (
                  <span className="text-lime-500 text-[9px] font-bold shrink-0">MANURE</span>
                )}
              </p>
              <div className="space-y-1">
                <div className="flex justify-between text-slate-200">
                  <span>Temp:</span>
                  <span className="font-bold">{day.maxTemp}°C</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Sun Rad:</span>
                  <span>{Math.round(day.solarRadiation)} MJ</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Rain:</span>
                  <span className={day.rainfall > 0 ? 'text-blue-400 font-bold' : ''}>{day.rainfall}mm</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Wind:</span>
                  <span>{day.windSpeed} km/h</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
