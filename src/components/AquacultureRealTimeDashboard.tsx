import { useWeatherForecast } from '../hooks/useWeatherForecast';
import { AlertsPanel } from './AlertsPanel';
import { DashboardHeader } from './DashboardHeader';
import { FeedingWindowsPanel } from './FeedingWindowsPanel';
import { ForecastGrid } from './ForecastGrid';
import { LoadingScreen } from './LoadingScreen';
import { LowRiskFeedingWindowsPanel } from './LowRiskFeedingWindowsPanel';
import { ManureAddingDaysPanel } from './ManureAddingDaysPanel';
import { WaterQualityPanel } from './WaterQualityPanel';
import { ZeroFeedingDaysPanel } from './ZeroFeedingDaysPanel';

export default function AquacultureRealTimeDashboard() {
  const {
    forecast,
    alerts,
    feedingWindows,
    lowRiskFeedingWindows,
    zeroFeedingDays,
    manureAddingDays,
    loading,
    error,
    lastRefreshedAt,
    refresh,
  } = useWeatherForecast();

  if (loading && forecast.length === 0) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      <DashboardHeader
        onRefresh={() => void refresh()}
        loading={loading}
        lastRefreshedAt={lastRefreshedAt}
      />

      {error && (
        <div className="max-w-7xl mx-auto mb-6 p-4 rounded-xl border border-red-800 bg-red-950/30 text-red-200 text-sm">
          {error}
        </div>
      )}

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <WaterQualityPanel />
          <AlertsPanel alerts={alerts} />
          <ZeroFeedingDaysPanel zeroFeedingDays={zeroFeedingDays} />
          <FeedingWindowsPanel feedingWindows={feedingWindows} />
          <LowRiskFeedingWindowsPanel lowRiskFeedingWindows={lowRiskFeedingWindows} />
          <ManureAddingDaysPanel manureAddingDays={manureAddingDays} />
        </div>

        <ForecastGrid
          forecast={forecast}
          alerts={alerts}
          feedingWindows={feedingWindows}
          lowRiskFeedingWindows={lowRiskFeedingWindows}
          zeroFeedingDays={zeroFeedingDays}
          manureAddingDays={manureAddingDays}
        />
      </main>
    </div>
  );
}
