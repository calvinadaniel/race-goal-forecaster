# Runner data workflow

**Date:** 2026-12-10
**Status:** Shipped 2026-12-11. Onboarding skips the typed race when synced history passes the gate. Strava is still the only Connect button.
**Product:** TruePace (Race Goal Forecaster)

This spec is the workflow. [PRODUCT.md](../../../PRODUCT.md) describes what ships.

## Problem

A runner should connect their own training history, see how near or far a goal finish is, and get a plan that runs through the race date.

TruePace already does that for a signed-in user whose Strava account is linked. The link that failed for everyone except the API app owner is Strava's athlete cap, not a missing per-user connection in this app. New Strava API apps start in single-player mode: only the athlete who created the app can authorize it.

Peloton and Apple Health cannot be a second and third **Connect** button on this website. Peloton publishes no third-party API. Apple Health has no web API. Those runs can still reach TruePace when the runner shares them to their own Strava account.

## Goal

One loop, for any runner, using that runner's own data:

1. They have a TruePace account.
2. They set a race goal (distance, target time, race date, posture).
3. They connect their own Strava account. Runs they already share from Peloton or Apple Health arrive through that account.
4. TruePace turns those runs into a fitness read, a gap to the goal, and a verdict.
5. TruePace builds a calendar plan from today through the race date.
6. Today shows this session and whether the goal is still honest.

Success: another athlete can authorize the Strava app, their runs change their own forecast, and the plan length follows their race date. A typed baseline race is required only when that history is too thin to forecast.

## Decisions (locked)

| Topic | Choice |
|--------|--------|
| Identity | A TruePace account is the person. Google is the primary sign-in. **Continue with Strava** can create a session without Google. |
| Data source | A connection belongs to that person. Strava is the only **Connect** button on the web app. |
| Isolation | Tokens and activities stay on that user's `userId`. One athlete's login never reads another athlete's runs. |
| Forecast input | The existing engine. No second forecast path for a new source. |
| Baseline | Optional when synced history passes the gate in `hasMinimumHistory`. Required when it does not. |
| Peloton | Not a Connect button. The runner shares the workout to their own Strava. No Peloton password login and no private Peloton endpoints. |
| Apple Health | Not a Connect button. The watch or Health app writes runs to the runner's Strava. A native reader and a file import are later adapters, not this workflow. |
| Later sources | They write the same `activities` columns the forecast already reads. They do not add a new calculation. |
| This pass | Baseline skip is in onboarding. No Peloton client, HealthKit app, file import, or Strava review submission. |

## Workflow

```mermaid
flowchart LR
  account[TruePace account]
  connect[Connect own Strava]
  sync[Sync runs]
  goal[Goal distance time date posture]
  forecast[Fitness gap and verdict]
  plan[Calendar plan to race date]
  today[Today session plus verdict]
  account --> connect --> sync --> forecast
  goal --> forecast --> plan --> today
```

The goal and the connection can happen in either order. The forecast runs only after both exist and the history gate passes.

### Account

The person signs in with Google, or with **Continue with Strava** on the landing page. That session is their TruePace user. It is not a shared token and it is not the local CLI login.

**Connect Strava** on Profile attaches Strava to the signed-in user (the link cookie, then Strava OAuth, then back to Profile). **Continue with Strava** creates or resumes a session whose account row is Strava. Both store that athlete's tokens on their own user.

### Goal

The runner sets:

- Distance: 5K, 10K, half, or marathon
- Target finish time
- Race date
- Posture: Conservative, Balanced, or Aggressive

The race date is the end of the plan. Posture is how fast the forecast assumes the gap can close, and how the plan is shaped.

### Connect and sync

After the runner authorizes, TruePace syncs their runs from the last 18 months into `activities` for that `userId`. A later visit refreshes the same rows. Disconnect removes the connection for that user only.

Strava single-player mode blocks this step for every athlete except the API app owner. See [Strava capacity](#strava-capacity).

### Fitness, gap, and verdict

`computeForecast` in [src/lib/forecast/engine.ts](../../../src/lib/forecast/engine.ts) is the calculation.

- Races and marked workouts (`workoutType` 3) are quality efforts. Riegel converts them to an equivalent time at the goal distance. The blend of best effort and recent form (the last 90 days) is current fitness.
- Easy and long runs do not set that equivalent time. They set weekly volume. Volume scales how much of the gap the forecast expects to close.
- The projection uses current fitness, months until the race, posture, and recent mileage.
- Verdict from predicted time divided by target time: **On track** at or under 1.02, **At risk** at or under 1.05, **Unlikely** above that.
- The same three postures are shown as scenarios. The runner's chosen posture is the primary verdict.

If the gate fails, there is no forecast and no plan. The product asks for the missing history instead of inventing a finish time.

### Plan and today

`buildTrainingPlan` in [src/lib/forecast/training-plan.ts](../../../src/lib/forecast/training-plan.ts) builds weeks from the Monday of the block through the race date, capped at 52 weeks. Starting weekly mileage comes from recent volume. Peak mileage depends on distance, that volume, posture, and the verdict.

The plan stays a draft until the runner starts it on a Monday. After that, weeks follow the calendar.

Today shows the session for this day and the one-line verdict. Plan and Forecast are the depth behind that. Estimates only. This is not coaching or medical advice.

## Baseline

The engine already forecasts without a typed baseline when `hasMinimumHistory` passes:

- At least 8 weeks with running, or a typed baseline
- And at least one quality effort (race or marked workout), or a typed baseline

Easy-only history fails the second check. A short history with one race fails the first check unless the runner also types a baseline.

Onboarding in [src/app/onboarding/page.tsx](../../../src/app/onboarding/page.tsx) syncs Strava, then applies this rule:

- If the gate passes, do not ask for a typed baseline.
- If the gate fails, ask for one recent race or time trial: distance, time, and date.
- Distance, target time, race date, and posture stay required either way.

The sync response includes `historyOk` from the stored activities for that user. `PRODUCT.md` matches this.

## Strava capacity

Per-user OAuth is already implemented. `connectStrava` links the signed-in user. The sync route loads the Strava row for `session.user.id` only. Another person's **Connect Strava** fails while the Strava app's athlete capacity is 1, because Strava refuses the authorization. Raising that cap is a step in the Strava dashboard, not a code change.

Strava's published tiers (developer program update of June 1, 2026):

| Capacity | How you get it |
|----------|----------------|
| 1 athlete (single-player) | Default for a new API app. Only the app owner can authorize. |
| Up to 10 athletes | Self-upgrade on the [API settings dashboard](https://www.strava.com/settings/api). No review. |
| 11 to 9,999 (Standard tier) | Submit the app for review. Approval is not guaranteed. |
| 10,000 or more (Extended Access) | Review. Partner API eligibility and higher limits. |

A Strava subscription is required for a new Standard-tier developer. After the self-upgrade to 10 athletes, Strava's published read limits are 200 requests per 15 minutes and 2,000 per day, and the overall limits are 400 per 15 minutes and 4,000 per day. Recheck those numbers on [Getting started](https://developers.strava.com/docs/getting-started/) and [Rate limits](https://developers.strava.com/docs/rate-limits/) before you rely on them. The [API FAQ](https://communityhub.strava.com/developers-knowledge-base-14/strava-api-faq-12906) is the tier summary.

To let a small group connect, open the API settings dashboard for this app and upgrade access from athlete capacity 1 to 10. The callback domain stays `race-goal-forecaster.vercel.app`.

To go past 10 athletes:

1. Open Strava's Developer Program review from the rate-limits page.
2. Include screenshots of every place this app shows Strava data, and of the **Connect Strava** control.
3. Point the form at the privacy policy: `https://race-goal-forecaster.vercel.app/privacy`.

This spec does not submit that review.

## Peloton and Apple Health

Do not add **Connect Peloton** or **Connect Apple Health** on the web app.

Peloton does not publish an API a third-party site can use. Asking the runner for a Peloton password, or calling Peloton's private app endpoints, is out of scope.

Apple Health (HealthKit) is on the phone. A website cannot request it. There is no browser OAuth for Health data.

Supported path for both: the runner sends those workouts to their own Strava account (Peloton share, or the watch / Health app writing to Strava). TruePace then reads them as that athlete's Strava runs. Quality versus easy still follows the same rules: a race or marked workout can set fitness; other runs set volume.

Later, if a source should skip Strava, it is an adapter behind the same activity record. A native iOS HealthKit reader and a file import are examples. They are not part of this workflow.

## Activity record

Every source the forecast sees is a row in `activities` for that `userId`. The forecast reads:

- `distanceM`
- `movingTimeSec`
- `isRace`
- `workoutType` (Strava: 1 race, 2 long run, 3 workout)
- `source` (Strava rows use `strava`)

`activities.id` is the Strava activity id today, and it is the primary key. A later adapter must prefix its ids (for example `import:` plus the source id) so two sources cannot overwrite one row. The forecast must keep calling `computeForecast` with those rows. Do not add a provider-specific forecast.

## What already ships

Leave these in place. This workflow uses them.

| Piece | Role |
|-------|------|
| [src/auth.ts](../../../src/auth.ts) | Google user, Strava user, and link-Strava onto the signed-in user |
| [src/app/actions/auth.ts](../../../src/app/actions/auth.ts) | `signInWithStrava`, `connectStrava` |
| [src/app/api/strava/sync/route.ts](../../../src/app/api/strava/sync/route.ts) | Pulls 18 months of runs for the session user |
| [src/app/api/forecast/route.ts](../../../src/app/api/forecast/route.ts) | Loads that user's activities and goal, then `computeForecast` |
| [src/db/schema.ts](../../../src/db/schema.ts) | `users`, `accounts`, `activities`, `goals` |
| Profile **Connect Strava** | The per-user data connection |
| Local CLI (`npm run truepace`) | One athlete, tokens in `~/.truepace`. Not the multi-user web loop. |

## Out of scope

- A Peloton client, a HealthKit app, or a CSV importer
- Submitting the Strava developer review (you do that on Strava's site when you want more than 10 athletes)
- A second forecast or a second plan generator
- Changing the local CLI token store
