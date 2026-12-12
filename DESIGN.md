---
name: TruePace
description: Black field, one go-lime, heavy grotesque.
colors:
  go-lime: "#c8f542"
  ink-on-go: "#0a0a0a"
  night: "#000000"
  panel: "#141414"
  day-idle: "#2a2a2a"
  bone: "#ffffff"
  muted: "#a3a3a3"
  day-label: "#d4d4d4"
  hairline: "rgba(255, 255, 255, 0.14)"
  warn: "#f0b429"
  danger: "#ff7a6e"
  go-soft: "rgba(200, 245, 66, 0.16)"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 4.15rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 5vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  metric:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 14vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.045em"
    fontFeature: "tabular-nums"
rounded:
  pill: "999px"
  panel: "1.15rem"
  preview: "1.5rem"
spacing:
  xs: "0.35rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.75rem"
  xl: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.go-lime}"
    textColor: "{colors.ink-on-go}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.35rem"
    typography: "{typography.title}"
  button-primary-hover:
    backgroundColor: "{colors.go-lime}"
    textColor: "{colors.ink-on-go}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.35rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.35rem"
  card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bone}"
    rounded: "{rounded.panel}"
    padding: "1.25rem"
  race-chip:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.85rem"
    height: "2rem"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1rem"
---

# Design System: TruePace

## Overview

**Creative North Star: "The night start"**

A phone in the dark, before the run. The screen is black. One number is huge. One lime pill is the thing you press. TruePace uses a single heavy grotesque (Archivo) for headlines, interface, and finish times. Panels sit one step off black. Actions are pills. The go-lime is rare: the wordmark's Pace, the primary action, the active tab, today's outline, and an on-track verdict.

This world is influenced by the athletic grammar of a run-club app: black field, giant metrics, pill controls. It is not a Nike product. No swoosh, no Nike type, no Nike copy.

Confirmed visual rejections: light theme or a theme toggle; serif display; a separate mono face for times; hard editorial corners; signal red as the brand lamp; hover-lift; glass; Nike marks.

**Key Characteristics:**
- Black ground, white type, one go-lime
- One grotesque, extra-bold, tight tracking
- Giant tabular metrics
- Pill actions and a pill tab for the active destination
- Rounded panels, flat in the app, one soft shadow on the signed-out preview

## Colors

A black field and a start-line lime. Amber and coral exist only so a verdict can be at risk or unlikely.

### Primary
- **Go lime** (`go-lime`): The start lamp. Primary buttons, Pace in the wordmark, active mobile tab, today's plan outline, mileage units, on-track verdict, quality and race focus.

### Secondary
- **Amber** (`warn`): At-risk verdict only.
- **Hot coral** (`danger`): Unlikely verdict and form errors.

### Neutral
- **Night** (`night`): Page ground, sticky header, tab bar.
- **Panel** (`panel`): Cards, inputs, popovers.
- **Day idle** (`day-idle`): Unselected day dots on the landing preview.
- **Bone** (`bone`): Primary text. Also the fill of a completed day dot.
- **Muted** (`muted`): Secondary copy.
- **Day label** (`day-label`): Letters on idle day dots, so they stay readable on `day-idle`.
- **Hairline** (`hairline`): 1px borders and rules.
- **Ink on go** (`ink-on-go`): Text and icons on go-lime.

### Named Rules
**The One Lamp Rule.** Go-lime is the only brand color. If a layout needs a second loud hue, the layout is wrong. Amber and coral are verdict states, not decoration.

**The Verdict Color Rule.** On track is go-lime. At risk is amber. Unlikely is hot coral. Do not paint the word "track" as a brand.

## Typography

**Display Font:** Archivo (ui-sans-serif)
**Body Font:** Archivo (ui-sans-serif)

**Character:** One athletic grotesque. Headlines and metrics are extra-bold and tight. Body stays regular. Times use the same face with tabular figures.

### Hierarchy
- **Display** (800, `clamp(2.6rem, 7vw, 4.15rem)`, line-height 0.98): Landing title.
- **Headline** (800, `clamp(1.85rem, 5vw, 2.6rem)`): Session title, goal and onboarding titles.
- **Metric** (800, `clamp(3.4rem, 14vw, 5.5rem)`, tabular nums): Today's mileage and the landing preview finish time. Cap at 5.5rem.
- **Title** (700, `1.15rem`): Section titles and primary button labels.
- **Body** (400, `1rem`, line-height 1.5): Leads and coaching copy. Measure around 36–65ch.
- **Label** (700, `0.85rem`): Field labels, focus tags, race chip.

### Named Rules
**The One Face Rule.** Do not introduce a serif or a mono for "data." Tabular nums on Archivo are the clock.

## Layout

Phone-first column on black. Content measure is `min(1080px, calc(100% - 2rem))`. App pages pad `1rem` top. Landing hero is looser.

Primary chrome is a sticky header (logo, race chip, avatar) and three destinations: Today, Plan, Forecast. Below `860px` they are a bottom tab bar; the active tab is a go-lime pill. At `860px` and up they are centered header links, active in go-lime.

Today's mileage is the largest object on that screen. The verdict sits under the session, not in a tile grid.

## Elevation & Depth

Flat and tonal. Depth is Night versus Panel versus a 1px hairline. In-app cards do not cast shadows.

### Shadow Vocabulary
- **Preview lift** (`box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55)`): The signed-out forecast panel only.

### Named Rules
**The Flat Run Rule.** App surfaces are flat. The preview panel is the only lifted object. Pressing a primary pill scales it to 0.98. That is the only motion.

## Shapes

Pills for actions, chips, inputs, day dots, and the active tab. Panels use `1.15rem`. The landing preview uses `1.5rem`. Avatars stay circles.

## Components

Signal objects: the session number, the verdict, and the primary pill. Everything else is quiet.

### Buttons
- **Shape:** Pill (`999px`), padding `0.85rem 1.35rem`, weight 700.
- **Primary:** Go-lime fill, ink-on-go text. Press: `scale(0.98)`. Focus: 2px go-lime outline, 3px offset.
- **Ghost:** Transparent, hairline border, bone text. Hover shifts border and text toward go-lime.

### Chips
- **Race chip:** Hairline pill. Distance in bone, date in muted, tabular nums.
- **Focus tags:** No fill. Muted by default. Go-lime for quality and race. Bone for long.

### Cards / Containers
- **Corner Style:** `1.15rem` (`1.5rem` on the landing preview)
- **Background:** Panel on Night
- **Shadow Strategy:** None in the app
- **Border:** 1px hairline
- **Internal Padding:** `1.25rem`

### Inputs / Fields
- **Style:** Panel fill, 1px hairline, pill, padding `0.85rem 1rem`.
- **Focus:** Caret and ring are go-lime.
- **Error:** Hot coral text.

### Navigation
- **Header:** Sticky Night, 1px hairline. Wordmark: True in bone, Pace in go-lime, weight 800.
- **Desktop:** Centered links. Inactive muted. Active go-lime, no underline.
- **Mobile:** Three tabs. Active tab is a go-lime pill with ink-on-go text.

### Today mileage (signature)
Giant tabular figure, go-lime unit, session title under it. Verdict word uses the verdict colors. This is the home object.

### Plan day (signature)
Same panel as other cards. Mileage is a large tabular figure with a go-lime unit. Today is a 2px go-lime outline. Quality and race use a go-lime border. Long uses a stronger white border.

## Do's and Don'ts

### Do:
- **Do** keep the field black and the lamp to go-lime.
- **Do** set headlines, buttons, and finish times in Archivo. Use tabular nums on large figures.
- **Do** use pills for actions, the race chip, inputs, and the active mobile tab.
- **Do** keep the compass mark: white ring, go-lime needle, on black.

### Don't:
- **Don't** add a light theme or a theme toggle.
- **Don't** use a serif, a mono costume, or signal red as the brand color.
- **Don't** copy Nike's swoosh, wordmark, type, or slogans.
- **Don't** hover-lift, glass, or spread the preview shadow into the app.
- **Don't** brand the word "track," or invent testimonials.
