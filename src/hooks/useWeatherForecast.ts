import { useCallback, useEffect, useState } from 'react';
import { fetchWeatherForecast } from '../services/weatherApi';
import { analyzeDOThreatsAndFeeding } from '../utils/weatherAnalysis';
import type { DailyForecast, FeedingWindow, WeatherAlert } from '../types/weather';

interface UseWeatherForecastResult {
  forecast: DailyForecast[];
  alerts: WeatherAlert[];
  feedingWindows: FeedingWindow[];
  lowRiskFeedingWindows: FeedingWindow[];
  zeroFeedingDays: FeedingWindow[];
  manureAddingDays: FeedingWindow[];
  loading: boolean;
  error: string | null;
  lastRefreshedAt: Date | null;
  refresh: () => Promise<void>;
}

export function useWeatherForecast(): UseWeatherForecastResult {
  const [forecast, setForecast] = useState<DailyForecast[]>([]);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [feedingWindows, setFeedingWindows] = useState<FeedingWindow[]>([]);
  const [lowRiskFeedingWindows, setLowRiskFeedingWindows] = useState<FeedingWindow[]>([]);
  const [zeroFeedingDays, setZeroFeedingDays] = useState<FeedingWindow[]>([]);
  const [manureAddingDays, setManureAddingDays] = useState<FeedingWindow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<Date | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const formattedData = await fetchWeatherForecast();
      const analysis = analyzeDOThreatsAndFeeding(formattedData);

      setForecast(formattedData);
      setAlerts(analysis.alerts);
      setFeedingWindows(analysis.feedingWindows);
      setLowRiskFeedingWindows(analysis.lowRiskFeedingWindows);
      setZeroFeedingDays(analysis.zeroFeedingDays);
      setManureAddingDays(analysis.manureAddingDays);
      setLastRefreshedAt(new Date());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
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
  };
}
