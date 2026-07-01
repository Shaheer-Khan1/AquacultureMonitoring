export const WATER_QUALITY = {
  lastPh: 8.5,
  phRange: { min: 6.5, max: 8.5 },
} as const;

export function getPhStatus(ph: number): { label: string; tone: 'good' | 'warning' | 'critical' } {
  if (ph < 6.5 || ph > 8.5) {
    return { label: 'Out of range', tone: 'critical' };
  }
  if (ph >= 8.0) {
    return { label: 'Upper optimal', tone: 'warning' };
  }
  return { label: 'Optimal', tone: 'good' };
}
