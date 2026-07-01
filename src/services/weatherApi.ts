import { DAM_LOCATION, FORECAST_DAYS } from '../constants/location';
import type { DailyForecast, OpenMeteoDailyResponse } from '../types/weather';

const OPEN_METEO_BASE = 'https://api.open-meteo.com/v1/forecast';

export function formatWeatherData(daily: OpenMeteoDailyResponse): DailyForecast[] {
  return daily.time.map((dateStr, index) => {
    const dateObj = new Date(dateStr);
    return {
      date: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      maxTemp: Math.round(daily.temperature_2m_max[index]),
      rainfall: daily.precipitation_sum[index] ?? 0,
      windSpeed: Math.round(daily.windspeed_10m_max[index]),
      solarRadiation: daily.shortwave_radiation_sum[index],
    };
  });
}

export async function fetchWeatherForecast(): Promise<DailyForecast[]> {
  const params = new URLSearchParams({
    latitude: String(DAM_LOCATION.latitude),
    longitude: String(DAM_LOCATION.longitude),
    daily: 'temperature_2m_max,precipitation_sum,windspeed_10m_max,shortwave_radiation_sum',
    timezone: 'auto',
    forecast_days: String(FORECAST_DAYS),
  });

  const response = await fetch(`${OPEN_METEO_BASE}?${params}`);
  if (!response.ok) {
    throw new Error('Failed to pull live meteorological data.');
  }

  const data = await response.json();
  return formatWeatherData(data.daily);
}
