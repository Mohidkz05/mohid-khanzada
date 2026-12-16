---
name: Mohid Khanzada
description: A forward deployed engineer's portfolio and SEO lab, set as a live departures board.
colors:
  board: "#0b1d3a"
  board-deep: "#071429"
  board-raised: "#12284b"
  board-rule: "#233d66"
  board-rule-strong: "#34548a"
  on-board: "#f4f1e8"
  on-board-muted: "#a9b6cc"
  on-board-faint: "#8292ad"
  plate: "#f4f1e8"
  plate-rule: "#d8d2c2"
  on-plate: "#0b1d3a"
  on-plate-muted: "#45526b"
  amber: "#f2b705"
  amber-deep: "#8a6400"
  signal-run: "#5cc48a"
  signal-cancel: "#ff6b52"
  signal-sched: "#a9b6cc"
  flap: "#0a0f17"
  flap-hinge: "#000000"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 1rem + 6.4vw, 6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 1.6rem + 5vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.9vw, 2.1rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.04em"
  service:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.2rem, 1.12rem + 0.4vw, 1.45rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.02em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.08rem)"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  platform: "2px"
  tile: "3px"
  plate: "4px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4.5rem"
  "9": "6.5rem"
  gutter: "clamp(1rem, 0.5rem + 2.5vw, 2.5rem)"
  max: "76rem"
components:
  plate-button:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.on-plate}"
    typography: "{typography.service}"
    rounded: "{rounded.plate}"
    padding: "0 1.5rem"
    height: "48px"
  plate-button-amber:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.board-deep}"
    typography: "{typography.service}"
    rounded: "{rounded.plate}"
    padding: "0 1.5rem"
    height: "48px"
  route-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.on-plate}"
    rounded: "{rounded.plate}"
    padding: "clamp(1.5rem, 5vw, 4.5rem)"
  platform-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.on-plate}"
    typography: "{typography.label}"
    rounded: "{rounded.platform}"
    padding: "0.15em 0.5em"
  board-row:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    padding: "1rem 0.75rem"
  board-row-hover:
    backgroundColor: "{colors.board-raised}"
  flap-tile:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.amber}"
    rounded: "{rounded.tile}"
    width: "0.74em"
    height: "1.12em"
  platform-nav-link:
    textColor: "{colors.on-board-muted}"
    typography: "{typography.label}"
    height: "48px"
    padding: "0 0.75rem"
  platform-nav-link-current:
    textColor: "{colors.on-board}"
  mark-plate:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.board-deep}"
    rounded: "{rounded.plate}"
    size: "2.4rem"
---

# Design System: Mohid Khanzada

## Overview

**Creative North Star: "The Departure Board"**

The whole site is a station's departures board. Roles, projects, experiments and posts are services: each has a time, a name, a destination line, a platform plate and a status. The page ground is enamelled navy; long reading happens on cream route plates laid onto it; amber is the board's lit character, used for times, the lead service, the owner's name in split-flap tiles and the few actions that move you on. Type is condensed, uppercase and signage-tight for everything that labels; body copy drops to a plain humanist sans so it can be read for paragraphs.

Density is that of a real board: ruled rows, tabular numerals, no cards, no hero photography, no timeline graphics. Hierarchy comes from billing, not decoration. The first row of a board can be billed at lead size, and the name at the top of the home page is set roughly three times larger than anything else. Everything else holds to the same row grammar so the eye learns it once and scans.

Motion is mechanical and rare. The hero flap tiles settle once on load, left to right at a roughly 55ms flip cadence, from an already legible state; rows lift to a raised navy on hover and their arrow nudges 3px. Under reduced motion nothing moves.

**Key Characteristics:**
- Dark enamel ground (navy), cream plates for reading, amber for signal.
- Barlow Condensed uppercase for every label, sign and service name; Barlow for prose.
- Content is set as ruled board rows (Time / Service / Destination / Platform / Status), not cards.
- Status is a glyph plus a word; colour is the third channel, never the only one.
- Square-shouldered geometry: 2-4px corners, 4px line weights, square icon caps.
- Tabular numerals site-wide.

## Colors

A two-surface palette (navy board, cream plate) with one lit accent (amber) and three status signals that always travel with a glyph.

### Primary
- **Board Amber** (`amber`): the lit character of the board. Times in the time column, the lead service name, the hero split-flap name, the masthead clock, the MK mark plate, the current-platform underline, the primary plate button, "more" links, focus rings and text selection. It is a signal, not a fill: never a section background.
- **Plate Amber Ink** (`amber-deep`): amber's legible form on cream. Used only for link underlines inside prose on a plate, where Board Amber would fail contrast.

### Neutral
- **Enamel Navy** (`board`): the page ground and the default row background. Also the `theme-color` and the OG card ground.
- **Deep Enamel** (`board-deep`): the masthead and the information footer, the frames around the board; also the text colour on amber.
- **Raised Enamel** (`board-raised`): row hover and focus-within, the only tonal lift on the board.
- **Board Rule** (`board-rule`) and **Strong Rule** (`board-rule-strong`): 1px row dividers and the 2px top rule that opens every board, fact list and notice list.
- **Board Cream** (`on-board`): primary text on navy.
- **Faded Cream** (`on-board-muted`): destination lines, operators, ledes, column headings.
- **Ghost Cream** (`on-board-faint`): fact labels, row arrows at rest, footer small print.
- **Route Plate** (`plate`): the reading surface (stopping patterns, case studies, articles) and the face of plate buttons and platform plates.
- **Plate Rule** (`plate-rule`): table rules inside plate prose.
- **Plate Navy** (`on-plate`) and **Plate Slate** (`on-plate-muted`): text on the cream plate.
- **Flap Black** (`flap`) and **Hinge** (`flap-hinge`): the split-flap tile body and its hinge line.

### Status signals
- **Running Green** (`signal-run`): running and in-progress services on the board.
- **Cancelled Red** (`signal-cancel`): cancelled services, always with a struck-through word.
- **Scheduled Slate** (`signal-sched`): scheduled services; deliberately quiet.
- Arrived and shipped use plain Board Cream, not green: done is the default state, not a celebration.

### Named Rules
**The Lit Character Rule.** Amber marks what is live or actionable: times, the lead service, the name, the primary action, focus. It never fills a section, a card or a large surface.

**The Two Surfaces Rule.** There are exactly two grounds: navy board and cream plate. Anything that needs long reading goes on a plate; everything that is scanned stays on the board. No third surface colour.

**The Glyph First Rule.** Every status is a 16px glyph (filled square with tick, ringed dot, dashed circle, cross) plus an uppercase word. Colour is the third channel. A board must read correctly in greyscale.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif), weights 500, 600, 700
**Body Font:** Barlow (with system-ui, sans-serif), weights 400, 600
**Label/Mono Font:** ui-monospace stack for inline code only

**Character:** Barlow Condensed is the signage voice: narrow, upright, uppercase, letterspaced for small labels and tightened for large ones. Barlow is its humanist sibling for paragraphs, so the two read as one family on one board.

### Hierarchy
- **Display** (600, `clamp(2.6rem, 1rem + 6.4vw, 6rem)`, 1): the owner's name in amber split-flap tiles. Once per site, home only.
- **Headline** (700, `--step-4`, 0.95, uppercase, 0.01em): the page sign at the top of each inner page.
- **Lead service** (700, `clamp(2rem, 1rem + 3.4vw, 4.4rem)`, 1, amber): the first row of a featured board. Size is billing.
- **Title / Sign** (600, `--step-2`, 1, uppercase, 0.04em): section signs such as DEPARTURES, SEO LAB, INFORMATION. Plate titles use 700 at `--step-3`.
- **Service** (600, `--step-1`, 1.15, uppercase, 0.02em): service names, fact values, times, plate buttons.
- **Body** (400, `--step-0`, 1.6; 1.7 in plate prose): prose, capped at 68ch on plates, 58-62ch for ledes.
- **Small** (400, `--step--1`): destination lines and operators in rows, footer small print.
- **Label** (500, `--step--1`, 0.08-0.1em, uppercase): column headings, platform nav, fact labels, clock place.

The scale is a fluid six-step ramp (`--step--1` to `--step-4`) of roughly 1.2 at small sizes widening toward the top.

### Named Rules
**The Signage Case Rule.** Anything that labels, names or navigates is Barlow Condensed uppercase. Anything read as a sentence is Barlow sentence case. Never set a paragraph in the condensed face.

**The Tabular Rule.** `font-variant-numeric: tabular-nums` is on the body. Times and dates must align down a column like a board.

## Layout

One centred column, `min(100% - 2 * gutter, 76rem)`, with a fluid gutter (`clamp(1rem, 0.5rem + 2.5vw, 2.5rem)`). Spacing runs on a nine-step scale from 0.25rem to 6.5rem; sections on the home page sit `space-8` apart, row cells pad `space-4` by `space-3`, block heads put the sign left and an amber "more" link right with `space-4` below.

The home lead is a two-column grid: the split-flap name, role line and plate buttons on the left; a fixed 17rem fact list (Platform, Recent, Line, Study) on the right, bottom-aligned. The stopping-pattern plate is an 18rem intro column beside the line.

Boards are real `<table>`s. Below 52rem the header row is visually hidden and each row becomes a three-column grid: time, service, status on the first line; destination and platform plate stacked beneath the service. Below 40rem the platform nav scrolls horizontally with a right-edge fade, the mark keeps only its MK plate, and the footer collapses to one column. Touch targets are 44px minimum, 48px for nav and buttons.

## Elevation & Depth

The board itself is flat and ruled; depth is reserved for physical objects laid on it. Cream plates sit on the enamel with a short hard contact shadow and a long soft drop. Split-flap tiles carry an inset top highlight and a small drop. Rows never cast shadows; they lift by tone (`board-raised`) on hover.

### Shadow Vocabulary
- **Plate** (`box-shadow: 0 2px 0 rgb(0 0 0 / 0.3), 0 24px 48px -24px rgb(0 0 0 / 0.7)`): route plates and the stopping-pattern plate.
- **Plate button** (`box-shadow: 0 1px 0 rgb(0 0 0 / 0.35), 0 6px 14px -6px rgb(0 0 0 / 0.6)`): plate buttons.
- **Flap tile** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06), 0 1px 0 rgb(0 0 0 / 0.5), 0 0.08em 0.18em rgb(0 0 0 / 0.35)`): split-flap characters only.

### Named Rules
**The Objects Cast, The Board Doesn't Rule.** Only physical objects (plates, plate buttons, flap tiles) have shadows. Rows, signs, lists and the masthead are flat and separated by rules and tone.

## Shapes

Square-shouldered enamel signage. Corners are tiny and graded by object size: 2px for platform plates, 3px for flap tiles, 4px for route plates, plate buttons and the MK mark. Lines are heavy and flat: 4px for the current-platform underline and the stopping-pattern line, 2px for opening board rules, 1px for row rules. The only circles in the system are stopping-pattern stations and the running/scheduled status glyphs. Icons are authored 24px strokes at 1.75 with square caps and mitred joins; GitHub and LinkedIn are filled brand marks.

## Components

### Buttons (Plate buttons)
Enamel plates you press.
- **Shape:** gently squared (4px), 48px tall, `0 space-5` padding, icon plus uppercase condensed label.
- **Primary (amber):** Board Amber face, Deep Enamel text. One per view, for the main way to board (email).
- **Secondary (cream):** Route Plate face, Plate Navy text.
- **Hover / Active:** lifts 1px and lightens slightly on hover, presses 1px down on active, 180ms ease-out.
- **Focus:** the global 3px amber outline at 3px offset.

### "More" links
Uppercase condensed amber text with a trailing arrow that nudges 3px right on hover (BackLink mirrors this leftward). On a plate they switch to Plate Navy.

### Board (signature)
The core content pattern for roles, projects, experiments.
- **Structure:** a table opened by a 2px Strong Rule; columns Time, Service, Destination, Platform, Status; 1px Board Rule between rows.
- **Time:** amber condensed 600 at `--step-1`; the column header names the unit (Year, Departs).
- **Service:** uppercase condensed name with an operator line beneath in Faded Cream. The whole row is one link target via an overlay; focus draws an inset amber outline around the row.
- **Lead row:** a featured board bills its first service in amber at lead size with extra vertical padding.
- **Status cell:** StatusMark then a Ghost Cream arrow (up-right for external) that turns amber and slides 3px on row hover.
- **Hover:** row background to Raised Enamel, 200ms.

### Platform plate
Small cream plate with navy uppercase condensed text (WORK, AI, LAB, TOOLS, WEB), 2px corners, min-width 2.2em. The category of a service, and the right-hand badge on OG cards.

### Status mark
16px glyph plus uppercase word: filled square with knocked-out tick (arrived, shipped), ringed dot (running, in progress), dashed circle (scheduled), cross with struck-through word (cancelled). Has a plate variant with darker inks for cream.

### Split-flap name (Flap)
Each character in its own Flap Black tile, split by a hinge line at 50%, top half a shade lighter. Hero size uses amber ink. The real text sits in a visually hidden span; tiles are `aria-hidden`. Animation runs once, never under reduced motion.

### Route plate and stopping pattern
The cream reading surface (`clamp(space-5, 5vw, space-8)` padding, plate shadow) for case studies, articles and the lead role. A stopping pattern is an ordered list on a 4px vertical line with ringed stations; the terminus is a filled station with an uppercase condensed label. On the board the line is amber; on a plate it is Plate Navy.

### Navigation
- **Masthead:** Deep Enamel strip with the amber MK plate and name left, the live Melbourne clock (place in label type, time in amber tabular) right.
- **Platform nav:** a ruled row of uppercase condensed links in Faded Cream at 0.08em tracking, 48px tall. Current page goes Board Cream with a 4px amber underline bar.
- **Footer (Information):** Deep Enamel, opened by a 2px Strong Rule; INFORMATION sign, a short bio, then icon links that turn amber on hover.

### Fact list
A definition list opened by a 2px Strong Rule, each fact ruled below: label in Ghost Cream uppercase condensed, value in Board Cream uppercase condensed 600. Used for the home lead facts and page meta rows.

### OG card
1200x630, built in the same language: Deep Enamel strip with MK plate, name and a cream platform plate; the page title in condensed 700 uppercase on navy; an amber line beneath; a 14px amber rule along the bottom edge.

## Do's and Don'ts

### Do:
- **Do** set new content types as board rows with a time, service, destination, platform plate and status before reaching for any other layout.
- **Do** put anything meant to be read for more than a few lines on a cream route plate, with prose capped at 68ch.
- **Do** pair every status with its glyph and word; use the plate variant of the status inks on cream.
- **Do** bill importance by size within the row grammar (lead row, flap name) rather than by adding new containers.
- **Do** keep amber for live and actionable things: times, lead service, primary action, current page, focus.
- **Do** use the token names (`--board`, `--plate`, `--amber`, `--step-*`, `--space-*`) and keep 44px minimum targets.
- **Do** keep motion mechanical and one-shot, and gate it behind `prefers-reduced-motion`.

### Don't:
- **Don't** use a hero image, a card grid or a vertical timeline for roles and projects; the board and stopping pattern replace all three.
- **Don't** carry status by colour alone, or colour arrived/shipped green.
- **Don't** fill sections or large surfaces with amber, or introduce a third ground colour.
- **Don't** set paragraphs in Barlow Condensed or uppercase.
- **Don't** add shadows to rows, signs or lists; only plates, plate buttons and flap tiles cast.
- **Don't** round corners past 4px or use pill shapes; circles are reserved for stations and status glyphs.
- **Don't** put Board Amber text on cream; use Plate Amber Ink (`amber-deep`) there.
