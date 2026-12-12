import { describe, expect, it } from "vitest";
import { historyGateFromActivities } from "./history-gate";

function run(week: number, race = false) {
  return {
    id: `${week}${race ? "r" : "e"}`,
    name: race ? "Race" : "Easy",
    startDate: new Date(Date.UTC(2026, 0, 5 + week * 7)),
    distanceM: race ? 5000 : 8000,
    movingTimeSec: race ? 1200 : 2700,
    isRace: race,
    workoutType: race ? 1 : 0,
  };
}

describe("historyGateFromActivities", () => {
  it("passes with eight weeks and one race, and no typed baseline", () => {
    const rows = [run(0, true), ...Array.from({ length: 7 }, (_, i) => run(i + 1))];
    expect(historyGateFromActivities(rows).ok).toBe(true);
  });

  it("fails easy-only history and a single race week", () => {
    expect(historyGateFromActivities(Array.from({ length: 8 }, (_, i) => run(i))).ok).toBe(
      false,
    );
    expect(historyGateFromActivities([run(0, true)]).ok).toBe(false);
  });
});
