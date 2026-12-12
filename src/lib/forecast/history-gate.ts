import { hasMinimumHistory, type EffortInput } from "./engine";
import { weeklyVolumeFromActivities } from "../units";

/** Forecast gate with no typed baseline. True when synced runs are enough. */
export function historyGateFromActivities(
  rows: {
    id: string;
    name?: string | null;
    startDate: Date;
    distanceM: number;
    movingTimeSec: number;
    isRace: boolean;
    workoutType?: number | null;
  }[],
) {
  const efforts: EffortInput[] = rows.map((r) => ({
    id: r.id,
    name: r.name,
    startDate: r.startDate,
    distanceM: r.distanceM,
    movingTimeSec: r.movingTimeSec,
    isRace: r.isRace,
    workoutType: r.workoutType,
  }));
  return hasMinimumHistory(efforts, weeklyVolumeFromActivities(rows), null);
}
