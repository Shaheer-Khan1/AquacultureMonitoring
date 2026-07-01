import { POND } from '../constants/location';
import type { DailyForecast, FeedingWindow, WeatherAlert } from '../types/weather';

export interface PondAnalysis {
  alerts: WeatherAlert[];
  feedingWindows: FeedingWindow[];
  lowRiskFeedingWindows: FeedingWindow[];
  zeroFeedingDays: FeedingWindow[];
  manureAddingDays: FeedingWindow[];
}

function isPerfectStorm(day0: DailyForecast, day1: DailyForecast, today: DailyForecast): boolean {
  const intenseHeatWave = day0.maxTemp >= 38 && day1.maxTemp >= 38;
  const lightDeprivation = day0.solarRadiation < 12 && day1.solarRadiation < 12;
  const violentStormTurnover = today.rainfall >= 25;
  return intenseHeatWave && lightDeprivation && violentStormTurnover;
}

function getZeroFeedReason(
  today: DailyForecast,
  day0: DailyForecast | undefined,
  day1: DailyForecast | undefined,
): { title: string; description: string } | null {
  if (day0 && day1 && isPerfectStorm(day0, day1, today)) {
    return {
      title: 'Zero Feeding — Perfect Storm Pattern',
      description: `Do not feed. Stagnant heat and low light followed by ${today.rainfall}mm rain will flip layers in this ${POND.label.toLowerCase()} pond. Aerate immediately.`,
    };
  }

  if (today.rainfall >= 25) {
    return {
      title: 'Zero Feeding — Heavy Rain Turnover',
      description: `${today.rainfall}mm rainfall will mix the stagnant water column. Organic bottom sludge and low-DO layers will surface. Withhold all feed for 24–48 hours.`,
    };
  }

  if (today.maxTemp >= 41) {
    return {
      title: 'Zero Feeding — Extreme Heat',
      description: `${today.maxTemp}°C crushes oxygen solubility in stagnant water. Fish stress is high — suspend feeding until temps drop below 38°C.`,
    };
  }

  if (today.rainfall >= 15) {
    return {
      title: 'Zero Feeding — Turnover Risk',
      description: `${today.rainfall}mm rain on a rain-fed stagnant pond risks stratification breakdown. Fish will refuse feed and BOD spikes overnight.`,
    };
  }

  if (day1 && day1.maxTemp >= 38 && today.maxTemp >= 38) {
    return {
      title: 'Zero Feeding — Sustained Heatwave',
      description: `Back-to-back days above 38°C with no inflow. Nighttime DO will bottom out — feeding adds metabolic load when oxygen is already scarce.`,
    };
  }

  if (day1 && day1.maxTemp >= 38 && today.rainfall >= 10) {
    return {
      title: 'Zero Feeding — Heat Then Rain',
      description: `Hot stagnant surface layer meets ${today.rainfall}mm rain. Classic turnover setup in rain-fed dams — hold all feed.`,
    };
  }

  if (today.solarRadiation < 8 && today.maxTemp >= 28) {
    return {
      title: 'Zero Feeding — Cloudy Heat Stress',
      description: `Low sunlight (${today.solarRadiation} MJ) with ${today.maxTemp}°C heat. Algae cannot produce oxygen but fish still consume it overnight.`,
    };
  }

  if (today.windSpeed >= 30 && today.rainfall > 0) {
    return {
      title: 'Zero Feeding — Storm Conditions',
      description: `Wind (${today.windSpeed} km/h) and rain are churning the stagnant column. Wait for water to settle before resuming any feeding.`,
    };
  }

  return null;
}

function isManureAddingDay(
  today: DailyForecast,
  tomorrow: DailyForecast | undefined,
  dayAfter: DailyForecast | undefined,
): { title: string; description: string } | null {
  if (!tomorrow) return null;

  const mildTemp = today.maxTemp >= 22 && today.maxTemp <= 34;
  const calmToday = today.rainfall === 0 && today.windSpeed < 20;
  const sunnySpellAhead = tomorrow.solarRadiation >= 14 && tomorrow.rainfall < 8;
  const dryFollowUp = !dayAfter || dayAfter.rainfall < 10;
  const notTooHot = today.maxTemp < 38 && tomorrow.maxTemp < 38;

  if (mildTemp && calmToday && sunnySpellAhead && dryFollowUp && notTooHot) {
    return {
      title: 'Manure Application Window',
      description: `Apply poultry/cattle manure lightly this afternoon. Tomorrow's sun (${Math.round(tomorrow.solarRadiation)} MJ) will drive plankton bloom for natural food. In this ${POND.label.toLowerCase()} pond, use half normal dose — no inflow to flush excess BOD.`,
    };
  }

  return null;
}

export function analyzeDOThreatsAndFeeding(data: DailyForecast[]): PondAnalysis {
  const alerts: WeatherAlert[] = [];
  const feedingWindows: FeedingWindow[] = [];
  const lowRiskFeedingWindows: FeedingWindow[] = [];
  const zeroFeedingDays: FeedingWindow[] = [];
  const manureAddingDays: FeedingWindow[] = [];

  for (let i = 0; i < data.length; i++) {
    const today = data[i];
    const day0 = data[i - 2];
    const day1 = data[i - 1];
    const tomorrow = data[i + 1];
    const dayAfter = data[i + 2];

    if (i >= 2 && isPerfectStorm(day0, day1, today)) {
      alerts.push({
        id: `perfect-storm-${i}`,
        date: today.date,
        type: 'CRITICAL',
        title: '🚨 CRITICAL: Perfect Storm DO Crash Pattern',
        description: `Severe risk in this ${POND.label.toLowerCase()} pond. Stagnant heat followed by an imminent ${today.rainfall}mm downpour will likely flip your dam layers. Stop all feeding immediately and turn on all aeration.`,
      });
    }

    if (today.maxTemp >= 41) {
      alerts.push({
        id: `heat-${i}`,
        date: today.date,
        type: 'WARNING',
        title: 'High Temperature DO Risk',
        description: `Ambient temp hitting ${today.maxTemp}°C. In stagnant water, gas solubility drops rapidly under extreme heat with no inflow to refresh the column. Monitor fish closely.`,
      });
    }

    const zeroFeed = getZeroFeedReason(today, day0, day1);
    if (zeroFeed) {
      zeroFeedingDays.push({
        id: `zero-feed-${i}`,
        date: today.date,
        title: zeroFeed.title,
        description: zeroFeed.description,
      });
      continue;
    }

    const optimalTempRange = today.maxTemp >= 26 && today.maxTemp <= 36;
    const strongPhotosynthesis = today.solarRadiation >= 18;
    const stableWaterColumn = today.rainfall === 0 && today.windSpeed < 20;
    const isHighYield = optimalTempRange && strongPhotosynthesis && stableWaterColumn;

    if (isHighYield) {
      feedingWindows.push({
        id: `feed-${i}`,
        date: today.date,
        title: 'Optimal Feeding Window Open',
        description: `Excellent natural DO expected in this ${POND.label.toLowerCase()} pond. High solar energy (${today.solarRadiation} MJ) driving phytoplankton oxygen production. Safe for full rations across 15,000 fish — feed during peak daylight.`,
      });
    } else {
      const acceptableTemp = today.maxTemp >= 22 && today.maxTemp < 41;
      const moderatePhotosynthesis = today.solarRadiation >= 10;
      const manageableRain = today.rainfall < 15;
      const calmEnough = today.windSpeed < 25;

      if (acceptableTemp && moderatePhotosynthesis && manageableRain && calmEnough) {
        lowRiskFeedingWindows.push({
          id: `feed-low-${i}`,
          date: today.date,
          title: 'Low-Risk Baseline Feeding Window',
          description: `Reduced ration only. ${POND.label} conditions limit natural mixing — DO recovers slowly after overnight drawdown. Feed lightly in early morning; skip if overnight rain exceeded 10mm.`,
        });
      }
    }

    const manure = isManureAddingDay(today, tomorrow, dayAfter);
    if (manure) {
      manureAddingDays.push({
        id: `manure-${i}`,
        date: today.date,
        title: manure.title,
        description: manure.description,
      });
    }
  }

  return { alerts, feedingWindows, lowRiskFeedingWindows, zeroFeedingDays, manureAddingDays };
}
