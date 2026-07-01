export const DAM_LOCATION = {
  latitude: 33.3924389,
  longitude: 72.483507,
  label: '33.3924° N, 72.4835° E',
  scaleKanals: 120,
  stockCount: 15_000,
} as const;

export const POND = {
  type: 'stagnant-rain-fed' as const,
  label: 'Stagnant Rain-Fed',
  note: 'No active inflow. The water column stratifies easily and rainfall is the main driver of layer mixing and DO swings.',
} as const;

export const FORECAST_DAYS = 16;
