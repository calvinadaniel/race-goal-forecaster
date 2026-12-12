"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { DISTANCE_LIST } from "@/lib/forecast/distances";
import { onboardingPathForGoalPayload } from "@/lib/onboarding-gate";
import { parseDuration } from "@/lib/units";

export default function OnboardingPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [syncNote, setSyncNote] = useState<string | null>(null);
  const [distanceKey, setDistanceKey] = useState("half");
  const [targetTime, setTargetTime] = useState("1:45:00");
  const [raceDate, setRaceDate] = useState("");
  const [intensity, setIntensity] = useState("balanced");
  const [units, setUnits] = useState<"mi" | "km">("mi");
  const [baselineDistance, setBaselineDistance] = useState("half");
  const [baselineTime, setBaselineTime] = useState("1:43:24");
  const [baselineDate, setBaselineDate] = useState("");
  const [ready, setReady] = useState(false);
  const [historyOk, setHistoryOk] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/goal");
        const payload: unknown = await res.json().catch(() => null);
        const next = onboardingPathForGoalPayload(payload);
        if (cancelled) return;
        if (next) {
          router.replace(next);
          return;
        }
        setReady(true);
        setSyncNote("Checking your Strava history…");
        const sync = await fetch("/api/strava/sync", { method: "POST" });
        const syncData = await sync.json().catch(() => ({}));
        if (cancelled) return;
        const enough = syncData.historyOk === true;
        setHistoryOk(enough);
        if (syncData.skipped) {
          setSyncNote(
            syncData.message ||
              "No Strava linked — add a recent race to forecast.",
          );
        } else if (sync.ok) {
          setSyncNote(
            enough
              ? `Synced ${syncData.synced ?? 0} runs. That history is enough to forecast.`
              : `Synced ${syncData.synced ?? 0} runs. Add a recent race to forecast.`,
          );
        } else {
          setSyncNote(
            syncData.message ||
              "Strava sync unavailable — add a recent race to forecast.",
          );
        }
      } catch {
        if (!cancelled) {
          setReady(true);
          setHistoryOk(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const targetTimeSec = parseDuration(targetTime);
      if (!targetTimeSec) throw new Error("Invalid target time (use H:MM:SS or M:SS)");
      if (!raceDate) throw new Error("Race date is required");

      let manualBaseline = null;
      if (!historyOk) {
        const timeSec = parseDuration(baselineTime);
        if (!timeSec || !baselineDate) {
          throw new Error("A recent race (time + date) is required until history is enough");
        }
        manualBaseline = {
          distanceKey: baselineDistance,
          timeSec,
          date: baselineDate,
        };
      }

      const goalRes = await fetch("/api/goal", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          distanceKey,
          targetTimeSec,
          raceDate,
          intensity,
          units,
          manualBaseline,
        }),
      });
      if (!goalRes.ok) throw new Error("Could not save goal");
      router.push("/app");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  if (!ready) {
    return (
      <main className="container onboarding" style={{ padding: "2rem 0 4rem" }}>
        <BrandLogo href="/" />
        <p className="muted">Loading…</p>
      </main>
    );
  }

  return (
    <main className="container onboarding">
      <BrandLogo href="/" />
      <h1 className="display onboarding__title">
        Set your race goal
      </h1>
      <p className="muted onboarding__lead">
        {historyOk
          ? "Your Strava runs are enough to forecast. Set the race."
          : historyOk === false
            ? "Synced history is too thin. Add one recent race or time trial, then set the race. Connect Strava from Profile if you have not yet."
            : "Checking your Strava history…"}
      </p>

      <form className="card form-grid" onSubmit={onSubmit}>
        <div className="form-grid two">
          <label>
            Goal distance
            <select value={distanceKey} onChange={(e) => setDistanceKey(e.target.value)}>
              {DISTANCE_LIST.map((d) => (
                <option key={d.key} value={d.key}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Target finish time
            <input
              value={targetTime}
              onChange={(e) => setTargetTime(e.target.value)}
              placeholder="3:05:00"
              required
            />
          </label>
          <label>
            Race date
            <input
              type="date"
              value={raceDate}
              onChange={(e) => setRaceDate(e.target.value)}
              required
            />
          </label>
          <label>
            Training posture
            <select value={intensity} onChange={(e) => setIntensity(e.target.value)}>
              <option value="conservative">Conservative</option>
              <option value="balanced">Balanced</option>
              <option value="aggressive">Aggressive</option>
            </select>
          </label>
          <label>
            Units
            <select value={units} onChange={(e) => setUnits(e.target.value as "mi" | "km")}>
              <option value="mi">Miles</option>
              <option value="km">Kilometers</option>
            </select>
          </label>
        </div>

        {historyOk === false && (
        <div>
          <h2 className="section-title">Recent race</h2>
          <div className="form-grid two">
            <label>
              Race distance
              <select
                value={baselineDistance}
                onChange={(e) => setBaselineDistance(e.target.value)}
                required
              >
                {DISTANCE_LIST.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Finish time
              <input
                value={baselineTime}
                onChange={(e) => setBaselineTime(e.target.value)}
                placeholder="1:43:24"
                required
              />
            </label>
            <label>
              Race date
              <input
                type="date"
                value={baselineDate}
                onChange={(e) => setBaselineDate(e.target.value)}
                required
              />
            </label>
          </div>
        </div>
        )}

        {error && (
          <p style={{ color: "var(--danger)", margin: 0 }} role="alert">
            {error}
          </p>
        )}
        {syncNote && (
          <p className="muted mono" style={{ margin: 0, fontSize: "0.8rem" }}>
            {syncNote}
          </p>
        )}

        <button className="btn btn-primary" type="submit" disabled={busy || historyOk === null}>
          {busy ? "Working…" : "Save goal & forecast"}
        </button>
      </form>
    </main>
  );
}
