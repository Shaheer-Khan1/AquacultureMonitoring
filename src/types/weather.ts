export interface DailyForecast {
  date: string;
  maxTemp: number;
  rainfall: number;
  windSpeed: number;
  solarRadiation: number;
}

export type AlertType = 'CRITICAL' | 'WARNING';

export interface WeatherAlert {
  id: string;
  date: string;
  type: AlertType;
  title: string;
  description: string;
}

export interface FeedingWindow {
  id: string;
  date: string;
  title: string;
  description: string;
}

export interface OpenMeteoDailyResponse {
  time: string[];
  temperature_2m_max: number[];
  precipitation_sum: number[];
  windspeed_10m_max: number[];
  shortwave_radiation_sum: number[];
}
