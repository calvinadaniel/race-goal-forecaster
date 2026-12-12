# Changelog

All notable changes to Race Goal Forecaster are documented here.

## [1.15.0] — 2026-12-11

A night-start athletic look, and a forecast that uses your own Strava runs when that history is enough.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Look

- Black field, heavy Archivo type, pill actions, and one go-lime for Pace, the main button, an on-track verdict, and the active tab
- The TruePace name, the three verdicts, and the estimates disclaimer stay

### Forecast

- Onboarding syncs your Strava runs and asks for a typed race only when history is too thin: eight weeks of running and one race or marked workout
- Strava stays the only Connect button. Each account's runs stay on that account

## [1.14.0] — 2026-09-22

Crosswalk UI: after sign-in you land on today's session, with a dark editorial shell.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### App

- Signed-in home is **Today** (this session + one-line verdict), not Forecast
- Primary tabs: Today, Plan, Forecast; race and profile sit off those tabs
- Landing header **Sign in** stays Google; hero still offers Google and Strava

### Look

- Dark-only Crosswalk identity: signal red, asphalt slate, Atlas type

### CLI

- Loopback Strava login accepts the real browser callback instead of treating it as cross-site

## [1.13.0] — 2026-09-22

Optional Continue with Strava on the landing page so you can start a web session without Google.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Account

- Landing hero adds **Continue with Strava** under Google; header **Sign in** stays Google
- New Strava sessions go to onboarding; returning runners with a goal go to Today
- Privacy policy covers Strava as a sign-in as well as a later connection

## [1.12.0] — 2026-09-18

Log in with Strava from the command line, then print a forecast and plan from your activities.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### CLI

- `npm run truepace -- login` opens Strava in the browser; tokens stay in `~/.truepace` (no Google account)
- `whoami`, `forecast`, and `plan` run locally from your Strava history after you set a goal once
- Windows login keeps the full authorize URL so the broker receives the nonce

## [1.11.0] — 2026-09-11

Training plan jumps to this week and today instead of making you scroll past finished weeks.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Training

- Past weeks **collapse** by default (expand any week to review)
- Current week stays open and highlighted; **today** is marked on the day card
- Page scrolls to today (or this week) when the plan loads

## [1.10.0] — 2026-08-12

Start a training plan on a real Monday so Week N follows the calendar — and keep the long run the longest day of the week.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Training & Forecast

- **Start plan** with posture + Week 1 Monday (Draft until you start)
- After start, banners show **Week N of M**; this week’s suggestion advances with the calendar
- **Reschedule** or **Back to draft** anytime
- Easy/quality days stay shorter than the Saturday long (fixes Conservative weeks where Sunday could outrun the long)

## [1.9.0] — 2026-08-12

Training plan day cards put mileage first so the week is easier to scan.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Training & Forecast

- Each run day shows a large **mileage** figure (e.g. `12 mi`) above the workout title
- Roomier card padding and spacing so titles and coaching copy breathe
- Plan cards use **Outfit** for clearer type at card size

### Local development

- Optional `AUTH_DEV_BYPASS=1` seeds a Demo Runner session via `/dev/preview` (local only)

## [1.8.1] — 2026-07-30

Fixes a React hydration warning on Training and Forecast from term-help dialogs.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Training & Forecast

- One shared term-help dialog per page instead of a dialog per annotated phrase
- Dialog mounts only when open; detail copy uses valid markup around term buttons

## [1.8.0] — 2026-07-30

Training plans explain themselves, and you can preview Conservative / Balanced / Aggressive before applying.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Training

- Tap terms like **strides**, **tempo**, and **quality** (or the focus ⓘ) for a short plain-language definition
- Switch **Conservative / Balanced / Aggressive** to preview the full plan; **Apply posture** saves it to your goal

### Forecast

- This week’s suggestion cards use the same inline term help

## [1.7.2] — 2026-07-27

Beta polish: hide Strava-dependent cards until sync is ready; Profile shows Google identity and your race baseline.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Forecast

- Hide recent form, weekly volume, and volume score until activity sync works for beta

### Profile

- Remove Strava connect prompt
- Show Google name and profile photo
- Highlight the manual race baseline (with edit link)

## [1.7.1] — 2026-07-27

Landing sign-in is Google-only for now, with a black Google mark that matches the CTA.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Landing

- Google CTA shows the official **G** in app black
- Strava sign-in CTA hidden (connect still available from Profile)

## [1.7.0] — 2026-07-27

Sign in with Google first; Strava is optional. Manual race baseline is required so forecasts work without a sync.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Auth & onboarding

- **Google** is the primary sign-in; existing Strava users can still sign in with Strava
- Onboarding requires a **manual race baseline**; Strava sync is soft and optional
- Profile: connect / disconnect Strava on your Google account

### Legal

- Public **Privacy** page for Strava / Google OAuth review

## [1.6.1] — 2026-07-27

Easy runs no longer drag fitness — only Strava races and marked workouts feed PR / recent form.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Forecast

- Fitness signals use **Race** and **Workout** activities only
- Easy / default / long runs still count toward **volume**, not Riegel fitness

## [1.6.0] — 2026-07-27

Forecast fitness now blends your goal-distance PR with recent form so a strong race isn’t ignored — and a stale PR can’t fully paper over a slow comeback.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Forecast

- Fitness window expanded to **12 months**, with goal-distance PRs always kept
- Dual signals: **PR** vs **recent form (90d)**, blended for the projection
- Forecast page shows both signals and the blend when they diverge

## [1.5.2] — 2026-07-27

Profile log out so you can leave your Strava session cleanly.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Profile

- **Log out** next to Refresh — ends the Auth.js session and returns to the landing page

## [1.5.1] — 2026-07-27

Strava sign-in button shows the official Strava mark.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Landing

- **Continue with Strava** CTAs include the Strava “S” logo icon

## [1.5.0] — 2026-07-27

Renamed the product to **TruePace** in the app UI.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Brand

- Wordmark is now **TruePace** (signal red on *Pace*)
- Landing kicker: **See if you’ll hit your goal time**
- Document title / disclaimer updated to TruePace
- GitHub repo and Vercel URL unchanged for this pass

## [1.4.0] — 2026-07-27

Atlas System typography — Source Serif 4 + Source Sans 3.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Brand

- Display / headings: **Source Serif 4** (replaces Bricolage Grotesque)
- UI / body: **Source Sans 3** (replaces Manrope)
- Pace / mileage mono stays **IBM Plex Mono**

## [1.3.0] — 2026-07-25

Concrete Dawn visual refresh — dark-only urban palette and a city-compass mark.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Brand & theme

- New **Concrete Dawn** palette: near-black concrete, signal red, asphalt slate
- App is **dark only** (light theme removed)
- **Urban Compass** logo mark (street grid + signal-red needle) in header and favicon
- Tighter editorial radius and heavier display type

### Forecast & UI

- Charts, verdicts, and accents inherit the new tokens (on-track = slate, at-risk = signal red)

## [1.2.1] — 2026-07-25

Favicon and recent-activities polish.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Brand

- Compass logo mark is now the app **favicon** (browser tab icon)

### Forecast & Profile

- Recent activities stats separated with **`|` dividers** (distance | time | pace)

## [1.2.0] — 2026-07-24

Brand mark in the header, and richer recent-activity stats.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Brand

- Cropped compass logo mark in the top-left (wording removed from the asset)
- **Race Goal Forecaster** wordmark sits to the right of the mark on landing and in-app

### Forecast & Profile

- Recent activities show **distance · time · pace** (respects mi/km units)

## [1.1.1] — 2026-07-24

Marathon (and half) long-run progression fix.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Training

- Long runs no longer capped by a flat `% of weekly volume` alone (that peaked marathon longs around **11 mi**)
- Absolute long-run targets by distance: **marathon → ~20 mi**, half → ~14 mi (pre-taper)
- Weekly peak volume raised so those longs fit in the week
- Longs still ramp early → peak → taper/deload

## [1.1.0] — 2026-07-24

Progressive training plans and a clearer Forecast history view.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Training

- Weekly volume now **builds toward race day** (ramp → peak → taper), instead of repeating a flat week
- Deload every 4th build week
- Quality sessions and long-run finish work **advance** through the plan (reps, titles, race-pace finish)

### Forecast

- **Weekly volume** and **Recent activities** sit side by side on larger screens
- Volume bars are **color-coded by height** (low → pine → terracotta peak)
- Hover tooltips show the week date and exact mileage (mi/km)

## [1.0.0] — 2026-07-24

First public release of **Race Goal Forecaster** — a free Strava-connected app that forecasts race finish times and suggests a training plan through race day.

**Live:** [https://race-goal-forecaster.vercel.app](https://race-goal-forecaster.vercel.app)

### Product

- Sign in with Strava (OAuth = account)
- Set a race goal: distance (5K / 10K / half / marathon), target time, race date, and training posture (Conservative / Balanced / Aggressive)
- Manual baseline race option when Strava history is thin
- Sync runs from Strava (last ~18 months)

### Forecast

- On-track / at-risk / unlikely verdict from Riegel-based fitness equivalency
- Projected finish vs goal, confidence, and “why this forecast”
- Actionable tips to close the gap
- KPI strip: gap to goal, fitness ratio, volume score
- Intensity scenarios (Conservative / Balanced / Aggressive)
- Weekly volume chart
- This week’s training suggestion
- Recent activities list

### Training

- Full suggested plan from today through race day (Base → Build → Peak → Taper)
- Week-by-week mileage and day focuses (easy, quality, long, rest, race)
- **Export training plan** as CSV

### Profile

- Strava profile photo (proxied) and display name
- YTD mileage, average pace, races completed, activity count
- Recent activities

### App shell & design

- Landing page (Runna-clarity direction)
- Typography: Bricolage Grotesque + Manrope + IBM Plex Mono
- Brand: Trail Pine + Terracotta
- Light / dark theme
- Bottom-tab navigation: Training · Forecast · Profile
- Edit goal from the header

### Stack

- Next.js App Router on Vercel
- Auth.js + Strava OAuth
- Neon Postgres + Drizzle ORM
- TypeScript forecast engine with unit tests

### Notes

- Estimates only — not coaching or medical advice
- Place data is not available from Strava; “races completed” means activities marked as race
- Garmin / COROS / Apple Health are not connected yet (`ActivitySource` is ready for later)

[1.15.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.15.0
[1.14.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.14.0
[1.13.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.13.0
[1.12.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.12.0
[1.11.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.11.0
[1.10.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.10.0
[1.9.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.9.0
[1.8.1]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.8.1
[1.8.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.8.0
[1.7.2]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.7.2
[1.7.1]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.7.1
[1.7.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.7.0
[1.6.1]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.6.1
[1.6.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.6.0
[1.5.2]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.5.2
[1.5.1]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.5.1
[1.5.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.5.0
[1.4.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.4.0
[1.3.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.3.0
[1.2.1]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.2.1
[1.2.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.2.0
[1.1.1]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.1.1
[1.1.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.1.0
[1.0.0]: https://github.com/calvinadaniel/race-goal-forecaster/releases/tag/v1.0.0
