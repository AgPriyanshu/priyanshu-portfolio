---
name: priyanshuagarwal.dev
description: A dark terminal-session interface for a senior full-stack AI engineer's portfolio.
colors:
  ink: "#0a0a0b"
  surface: "#141416"
  surface-hi: "#1b1b1f"
  line: "#26262a"
  line-hi: "#34343a"
  text: "#ededef"
  muted: "#8a8a93"
  accent: "#f5a623"
  accent-dim: "#7a5312"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.2em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  gutter: "24px"
  card-padding: "24px"
  card-padding-lg: "32px"
  section-y-mobile: "80px"
  section-y-desktop: "112px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.card-padding}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
---

# Design System: priyanshuagarwal.dev

## Overview

**Creative North Star: "The Terminal Session"**

The site reads as a live shell session left open on a dark screen: a monospace prompt line
("`~ $` Senior Full-Stack AI Engineer") with a blinking cursor opens the page, and every section
label, metric, and meta value afterward is set in the same mono voice, as if it were printed by
the same process. The single warm accent, terminal amber, is the signal color of that session,
the thing on screen that means "this is live, this is real" against an otherwise near-black,
hairline-bordered ground.

The philosophy is restraint as credibility. This is the portfolio of someone who builds
production infrastructure, so it deliberately avoids the gradient-heavy, drop-shadow-stacked
"AI startup" landing-page look: no shadows, no gradients beyond one soft ambient glow. Motion is
purposeful rather than decorative: it demonstrates the site is a live, running thing (a typed
prompt, a metric counting up as if a real readout, the page tracking your position in it) without
ever performing for its own sake. Every visual choice is legible as something a backend/infra
engineer would actually ship: flat surfaces, hairline borders, a type system built from exactly
two faces used for exactly two jobs. The confirmed anti-reference is generic SaaS marketing
gloss; if a treatment would look at home on a startup's Series A launch page, it does not belong
here.

Buttons, cards, and inputs are **quiet and precise**: minimal radius, one hairline border, no
shadow, and a state change on hover (a border-color shift, and now a small lift) rather than
gratuitous movement. Nothing performs; everything states a fact.

**Key Characteristics:**
- Monospace-as-instrumentation: JetBrains Mono is reserved for labels, meta, and data readouts, never body prose.
- One accent, used often: terminal amber marks anything actionable or noteworthy, not rationed to a rare highlight.
- Depth via border escalation, not shadow: hairline → stronger hairline → amber, never elevation.
- Flat, dark ground throughout; the only warmth is the accent and one soft ambient glow behind the portrait.
- Motion reads as instrumentation, not decoration: a typed-in prompt line, metrics that count up once when they enter view, a scroll-position readout under the nav, and a small hover-lift on cards — nothing loops or draws attention to itself after it resolves.

## Colors

A near-black, low-chroma ground with a single warm signal color; no secondary or tertiary hue.

### Primary
- **Terminal Amber** (`#f5a623`): the signal color of the whole system. Used on eyebrow labels, links, the primary CTA, metric values, active/hover states, and the blinking cursor. It appears often and is *not* rationed to a rare highlight — see the Signal Color Rule below.

### Neutral
- **Near-black Ink** (`#0a0a0b`): the page ground (`body` background) and the fill behind floating/glass panels (nav, node overlays).
- **Console Surface** (`#141416`): the panel layer, one step up from Ink. Cards, chips, and the contact block sit on this.
- **Console Surface, Elevated** (`#1b1b1f`, `--color-surface-hi`): declared in the token scale as a further step up but not yet consumed by any component. Reserved for a stronger hover/elevated surface state; do not invent a use for it without confirming the need first.
- **Signal Text** (`#ededef`): primary reading color for headings and high-emphasis copy.
- **Quiet Text** (`#8a8a93`): body copy, secondary labels, meta.
- **Hairline** (`#26262a`, `--color-line`): the default 1px border/divider color used everywhere at rest.
- **Hairline, Strong** (`#34343a`, `--color-line-hi`): the hover/emphasis border state, and the resting border on a few elements that want more presence at rest (the headshot ring, the secondary button, the timeline rail's connecting tick marks).
- **Terminal Amber, Dim** (`#7a5312`, `--color-accent-dim`): declared but not yet consumed anywhere in the implementation. Reserved for a muted/disabled accent state; confirm the exact use before spending it.

### Named Rules
**The Signal Color Rule.** Terminal Amber is not a rare accent rationed to one hero moment; it is the system's status light, and it is allowed to repeat: every eyebrow label, every metric value, every link and primary CTA carries it. What keeps it from feeling loud is that nothing *else* competes with it: no secondary hue, no gradients, no colored surfaces.

**The Border-Depth Rule.** Hierarchy and interactivity are communicated by border-color escalation — Hairline at rest, Hairline Strong on hover/emphasis, Terminal Amber on active/selected — never by shadow or elevation. If a component needs to "come forward," give its border more contrast, not more shadow.

## Typography

**Display Font:** Archivo (with `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, SFMono-Regular, monospace`)

**Character:** Archivo carries every reading size (display through body) with a restrained, slightly
tight tracking on headings; JetBrains Mono is never used for prose; it is reserved entirely for
"instrumentation" moments — the things a terminal or a system log would print, not the things a
person would say.

### Hierarchy
- **Display** (Archivo, 600, `clamp(2.25rem, 5vw, 3.4rem)`, leading 1.1, tracking -0.02em): the hero headline only. Appears exactly once per page.
- **Headline** (Archivo, 600, `clamp(1.875rem, 3vw, 2.25rem)`, leading 1.2, tracking -0.02em): section `<h2>` titles.
- **Title** (Archivo, 600, 1.125rem, leading 1.4): card and entry `<h3>` titles (service cards, work cards, experience roles, recognition items).
- **Body** (Archivo, 400, 0.875rem–1.25rem depending on context, leading relaxed/snug, `text-muted` for secondary copy): section intros, card copy, paragraph text.
- **Label** (JetBrains Mono, 400, 10–12px, uppercase, tracking 0.12em–0.2em, usually `text-accent` or `text-muted`): section eyebrows, the hero's `~ $` prompt line, nav brand, footer copyright, meta values (dates, tags, "Read case study →").

### Named Rules
**The Mono-Is-Data Rule.** If JetBrains Mono is set, the content it wraps must be something a machine could have printed: a label, a date, a stat, a path-like piece of meta. The moment mono starts carrying a sentence of prose, the terminal metaphor breaks.

**The Data Readout variant.** Large stat values (proof-bar metrics, case-study metric numbers) are set in JetBrains Mono at 1.875–2.25rem, 600 weight, in Terminal Amber — a "console readout" register distinct from both Display and Label. Use it only for a number that is itself the payload, not for a styled version of a Display heading.

## Layout

A single centered column, `max-width: 1100px`, `24px` horizontal gutter (`px-6`) at every
breakpoint; nothing goes edge-to-edge except full-bleed section backgrounds (nav, proof bar,
footer borders). Section vertical rhythm is generous and consistent: `80px` top/bottom padding on
mobile, `112px` from `sm:` up (`--spacing-section: 7rem`, currently expressed as `py-20 sm:py-28`
on the shared `Section` primitive rather than the token directly — reconcile these to the same
source before adding a third value). Card grids step from 1 column (mobile) to 2 (`sm:`) to 3
(`lg:`) depending on content density; the two-column contact block and case-study grids stop at 2.

The page's persistent backdrop is a drifting node network (canvas-drawn dots and connecting
lines in Quiet Text and low-opacity Terminal Amber): fixed to the viewport behind everything,
visible in the page's negative space and occluded locally by every section's own opaque surface
(cards, panels, nav). It reads as the shape of the distributed clusters the copy describes, not
decoration — see the Instrument, Not Decoration rule under Elevation & Depth.

## Elevation & Depth

Flat by design; there is no shadow-based elevation scale. Depth is conveyed by the Border-Depth
Rule (hairline escalation) and, in exactly two places, by translucency-plus-blur rather than
shadow: the sticky nav (`bg-ink/80` + `backdrop-blur-md`) and a floating info panel on the
infrastructure globe (`bg-ink/95` + `backdrop-blur`), both simulating a glass overlay above the
page rather than a raised card.

### Shadow Vocabulary
- **Portrait shadow** (`shadow-2xl`, Tailwind default `0 25px 50px -12px rgb(0 0 0 / 0.25)`): the one true drop shadow in the system, reserved for the hero headshot only.
- **Ambient accent glow** (`blur-2xl` on a `bg-accent/10` circle, `-inset-6`): not a shadow but a soft light source behind the headshot. This is the system's one atmospheric effect; do not add a second one elsewhere.

### Named Rules
**The Flat-By-Default Rule.** Cards, chips, buttons, and panels are flat at rest. The only surfaces allowed a shadow are the portrait (physical object) and, by the Border-Depth Rule, nothing else — hover and emphasis states change border color, not elevation.

## Shapes

Corners are modest and consistent: `6px` (buttons, `rounded-md`), `8px` (cards, `rounded-lg`),
`12px` (the contact block and the globe placeholder, `rounded-xl`), and `9999px` (chips, the
headshot, timeline dots, `rounded-full`). Every bounded surface — card, chip, button, input-like
element — carries exactly one 1px border in Hairline or Hairline Strong; nothing is borderless
except full-bleed section backgrounds. The experience timeline is the one recurring custom
silhouette: a vertical hairline rail with small ringed dots marking each role.

The Toptal badge is an explicit, confirmed exception: it is Toptal's own hexagon-clipped mark in
Toptal's own blue palette, deliberately kept as-is rather than reskinned to match this system (see
Do's and Don'ts).

## Components

### Buttons
- **Shape:** `6px` radius, 1px border where applicable, `10px 20px` padding, `text-sm font-semibold` (primary) or `font-medium` (secondary).
- **Primary:** Terminal Amber background, Ink text, no border. Hover: opacity to 90%, no color or border change.
- **Secondary / Ghost:** transparent background, Hairline Strong border, Signal Text. Hover: border and text shift to Terminal Amber.
- **Tertiary / Link-as-action:** no background or border, Quiet Text with an underline (`underline-offset-4`), hover shifts to Terminal Amber. Used for lower-emphasis actions like "Download résumé."

### Chips
- **Style:** Console Surface background, Hairline border, `9999px` radius, Quiet Text, JetBrains Mono 11px. No selected/unselected state variant exists yet; chips are display-only (tech tags), not interactive filters.

### Cards / Containers
- **Corner Style:** `8px` (service cards, work cards) or `12px` (contact block).
- **Background:** Console Surface, occasionally at 40–60% opacity over Ink for a lighter-weight card (proof bar, globe placeholder, recognition strip).
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** Hairline at rest; work cards escalate to Terminal Amber at 60% opacity on hover, service cards escalate to Hairline Strong.
- **Internal Padding:** `24px` (`p-6`) standard; `32px`–`48px` (`p-8 sm:p-12`) for the single large contact block.

### Navigation
- **Style:** sticky, `bg-ink/80` with `backdrop-blur-md`, Hairline bottom border at 70% opacity. Brand mark in JetBrains Mono; nav links in Body-weight Quiet Text that shift to Signal Text on hover (not Terminal Amber — amber is reserved for the "Hire me" CTA chip so it stays the one clearly-actionable item in the bar).
- **Mobile:** nav links collapse (hidden below `sm:`); only the brand mark and the CTA remain.

### Timeline (signature component)
The experience section's vertical hairline rail with a small amber-ringed dot per entry is the
one fully custom structural component in the system — not a card, not a list, a distinct
silhouette worth preserving as-is in future extensions of this section.

### Flip Cards (signature component)
Service cards are two-sided: the front shows only a large mono index numeral (same big-numeral
register as the proof bar and work-card metrics) and the title; hover or keyboard focus flips the
card 180° to reveal the body copy and tag chips on the back. Both faces stay in the DOM at all
times regardless of visual state, so the content is fully readable without the flip. This
replaced an icon-in-a-colored-square feature grid, which read as a generic templated pattern;
no icon-in-a-box treatment belongs anywhere else in the system either.

## Do's and Don'ts

### Do:
- **Do** set anything "printed by the system" — labels, dates, stats, meta — in JetBrains Mono; reserve Archivo for anything a person is saying.
- **Do** use Terminal Amber liberally for signal (labels, links, CTAs, metrics); it is the system's one accent and it is meant to repeat.
- **Do** escalate hierarchy through border color (Hairline → Hairline Strong → Amber), not shadow.
- **Do** keep every bounded surface flat with a single hairline border; the portrait's `shadow-2xl` is the one confirmed exception, not a precedent.
- **Do** keep the site-wide node network subtle and confined to negative space; every section's own opaque surface should keep occluding it locally, never fight it for legibility.

### Don't:
- **Don't** introduce a second accent hue or a gradient background; the one-accent, flat-ground identity is the point.
- **Don't** add drop shadows to cards, chips, or buttons to imply elevation; use the Border-Depth Rule instead.
- **Don't** set body prose in JetBrains Mono, or a label/meta value in Archivo — the two faces are functionally, not just aesthetically, separated.
- **Don't** restyle the Toptal badge to match this system; it is confirmed as an intentional exception, kept in Toptal's own brand colors.
- **Don't** invent a use for `surface-hi` or `accent-dim` without confirming the specific state they should represent first; they are declared tokens, not yet assigned a role.
- **Don't** put an icon inside a colored square/circle as a card's visual anchor; it reads as a generic templated feature grid. Use the big mono index numeral instead, as flip cards do.
