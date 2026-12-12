# Palette refresh — design spec

## What & why
Race Goal Forecaster currently runs a warm **Trail Pine + Terracotta** palette (forest/outdoor). The user wants to re-skin it toward an **urban / city-running aesthetic**, specifically **"concrete dawn"** — the feel of running through a quiet city just as the light comes up: cool concrete grays, overcast flatness, and a single hard accent that cuts through.

- **Scope:** C — full visual pass (palette + surface/atmosphere: backgrounds, borders, chart/bar colors, gradients, accent usage). Layout and typography stay.
- **Mood:** concrete dawn / overcast gray + **one** hard accent. Cool, calm, a little steely; not neon-cyber, not warm-earthy.
- **Hard keeps:** none. Full freedom on accent hue, can drop pine/terracotta entirely.
- **Must preserve:** light + dark modes both work; WCAG AA contrast (body ≥4.5:1); token architecture in `globals.css` (everything derives from `--bg/--surface/--text/--accent/--pine/--border` + shadcn mirror + `.dark`).

## Audience & surface
Runners checking a forecast on a phone (10–40cm). High glance-ability: verdict, projected time, weekly volume, recent runs must read instantly.

## Representative screen (all 3 drafts render the same content for fair comparison)
Forecast screen: app header + logo, verdict card (On track / projected finish), KPI row (gap to goal / fitness ratio / volume), weekly-volume bar chart (color-coded by height), recent-activities list with `dist | time | pace`, bottom tab bar. Each draft shown in **light and dark**.

## Three directions (same "concrete dawn" base, different hard accent + temperature)
- **A · Sodium Dawn** — cool concrete + warm **sodium-amber** accent (streetlight-at-dawn). Familiar, energetic; closest to running-app norms (Strava/NRC lineage).
- **B · High-Vis Asphalt** — deeper blue-gray wet-asphalt + **safety volt/lime** accent (visibility gear). Technical, athletic; volt used for fills/bars only, ink-slate for accent text to keep contrast honest.
- **C · Crosswalk** — pale warm-gray concrete + single **signal red** accent (crosswalk / finish tape). Editorial, high-contrast, minimal.

## Motif
City-running signal: the accent behaves like the one bright thing at dawn — a streetlight, a hi-vis vest, a crosswalk light. Used sparingly as the "signal" against flat concrete.
