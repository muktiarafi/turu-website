---
name: Turu
description: The instruction sheet that comes in the box, for a bot that plays while you sleep.
colors:
  ink: "#4a31e0"
  ink-over: "#3a22c9"
  text: "#21165f"
  paper: "#ffffff"
  pale: "#dcd6ff"
  wash: "#f2efff"
  hint: "#6f5be8"
  go: "#ff4b1f"
  go-over: "#e73a10"
  go-down: "#cf310a"
  dark-ink: "#b9aeff"
  dark-heading: "#f4f1ff"
  dark-line: "#6a5ad6"
  dark-frame: "#8f80f0"
  dark-text: "#cdc6f2"
  dark-paper: "#130c36"
  dark-pale: "#31258a"
  dark-wash: "#21185a"
  dark-thin: "#4a3ca6"
  dark-hint: "#9d90f2"
  dark-deep: "#0b0722"
typography:
  display:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "clamp(3rem, 1.9rem + 4.6vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  doc-title:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.75rem, 1.9rem + 3.6vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  subhead:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.75rem, 1.5rem + 1vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  prose:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 450
    lineHeight: 1.6
  button:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.15
  link:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.5
  small:
    fontFamily: "Familjen Grotesk Variable, Trebuchet MS, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.3
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  control: "10px"
  frame: "14px"
spacing:
  edge: "18px"
  edge-wide: "40px"
  frame-pad: "16px"
  columns: "72px"
components:
  button-get:
    backgroundColor: "{colors.go}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 22px"
    height: "60px"
  button-get-hover:
    backgroundColor: "{colors.go-over}"
  button-get-active:
    backgroundColor: "{colors.go-down}"
  button-take:
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    rounded: "{rounded.control}"
    padding: "13px 20px"
    height: "52px"
  button-take-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  link-go-on:
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    height: "44px"
  search-field:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.frame}"
    height: "62px"
  nav-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0 16px"
  demo-window:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.frame}"
  risk-notice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.frame}"
    padding: "18px"
  tick-box:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.control}"
    size: "44px"
  tick-box-checked:
    backgroundColor: "{colors.ink}"
---

# Design System: Turu

## Overview

**Creative North Star: "The Instruction Sheet"**

The site looks like the folded sheet that comes in the box: one violet ink on white paper, thick rules that divide the sheet into cells, and plain line drawings that show what to do. Headings are large, bold and tight. Sentences are short.

Everything is flat and printed. A cell is separated from the next by a rule or by a change of ground, never by a floating card. Orange is the one other ink, and it shows where to press.

Motion is small and says something: an arrow moves toward its page, a tick draws itself, the ground changes as a step is done.

**Key Characteristics:**

- One violet, its two tints and white; orange for the press.
- Full-bleed cells divided by 5 to 6px rules.
- One typeface, 700 and tight for headings.
- Drawings from one round-capped pen, which take the colour and ground they stand on.
- No shadows.
- Two themes, one sheet: white paper, or the same sheet with the lights off.

## Colors

One ink on paper, its tints, and a single hot colour. Use the custom properties in `src/styles/global.css`, which have the same names as the tokens here.

### Primary

- **Ink Violet** (`ink`): headings, interface text, links, rules, drawings, the current item, and the ground of a violet cell. Filled violet controls darken to `ink-over`. It is also the focus ring.

### Secondary

- **Press Orange** (`go`): the main action, its drawn counterparts, and the visitor's own download. It darkens to `go-over` under a pointer and `go-down` when pressed.

### Neutral

- **Deep Violet** (`text`): running text and descriptions. There is no black or grey.
- **Paper** (`paper`): the default ground, and text on violet and orange.
- **Pale Violet** (`pale`): title bands, the step you're on, alternate cells and hover on quiet items. Empty progress and the thin dividers inside lists are the same tint, as `--thin`.
- **Wash** (`wash`): code, quotes and other small fills inside running text.
- **Hint Violet** (`hint`): placeholder text in a search field, on paper only.

### Dark theme

The same sheet with the lights off. Long text stays soft for reading in bed; everything around it is bold, with large areas of full violet and headings that are almost white. Only colours change: no size, drawing or word does. `src/styles/dark.css` holds the dark values under the same property names. On white paper one violet does every job; on a dark sheet each job needs its own:

| Property    | Job                                                              | Light     | Dark      |
| ----------- | ---------------------------------------------------------------- | --------- | --------- |
| `--heading` | headings                                                         | `#4a31e0` | `#f4f1ff` |
| `--ink`     | links, drawings, labels, focus ring                              | `#4a31e0` | `#b9aeff` |
| `--line`    | rules between cells                                              | `#4a31e0` | `#6a5ad6` |
| `--frame`   | borders of fields, buttons, tick boxes, demo windows             | `#4a31e0` | `#8f80f0` |
| `--fill`    | violet under white words                                         | `#4a31e0` | `#4a31e0` |
| `--text`    | running text                                                     | `#21165f` | `#cdc6f2` |
| `--paper`   | the sheet                                                        | `#ffffff` | `#130c36` |
| `--pale`    | the current step, alternate cells                                | `#dcd6ff` | `#31258a` |
| `--band`    | the title band of a guide or tutorial, the download page's panel | `#dcd6ff` | `#4a31e0` |
| `--wash`    | code and quotes                                                  | `#f2efff` | `#21185a` |
| `--thin`    | dividers inside a list, progress not made yet                    | `#dcd6ff` | `#4a3ca6` |
| `--hint`    | placeholder text                                                 | `#6f5be8` | `#9d90f2` |
| `--deep`    | the drawn Android screen, the footer                             | `#4a31e0` | `#0b0722` |
| `--dawn`    | the night scene at 07.00                                         | `#dcd6ff` | `#b9aeff` |

Orange is the same in both, and in dark never stands on violet (2.2:1). The night scene is full violet in both. On a dark sheet it and the footer get a rule. On violet and on the darkest ground a heading takes the colour around it (`--title`).

### Named Rules

**The Right Violet Rule.** Choose a violet by its job, not its looks: in light they're the same colour, so a wrong one only shows in dark. A new part uses the properties and never a colour of its own.

**The One Press Rule.** An orange fill means "press this", on a real button or on the button in a drawing. Other actions are violet or outlined.

**The Large White Rule.** White on orange is 3.3:1, so text there is at least 1.1875rem at weight 700.

**The Ground Rule.** A part that changes its background also sets `--ground` to the same colour. Drawings fill their shapes with it.

## Typography

**Display and Body Font:** Familjen Grotesk Variable (with Trebuchet MS, sans-serif)
**Mono Font:** the system's monospace (`ui-monospace`, SF Mono, Menlo, Consolas), for code and logs only

**Character:** One friendly grotesque does all the work. Size and weight make the hierarchy, not a second face.

### Hierarchy

- **Display** (700, up to 6rem): the title of an index page or the download page.
- **Doc title** (700, up to 4.75rem): the title band of a guide or tutorial.
- **Headline** (700, up to 4.5rem): a section of a landing page.
- **Subhead** (700, up to 2.25rem): a tutorial step and a guide's `h2`. Headings inside feature cells sit between this and Headline (up to 3rem).
- **Title** (700, 1.375rem): a guide's `h3`, a notice, a search result.
- **Lead** (500, 1.1875rem): the paragraph under a title, at most 44 to 46ch.
- **Body** (500, 1.0625rem): interface text.
- **Prose** (450, 1.0625rem, line height 1.6): guides and steps, at most 68ch.
- **Small** (500, 0.9375rem): notes, file sizes, folders.
- **Code** (500, 0.875rem): code blocks and logs.

### Named Rules

**The Sentence Case Rule.** All text is in sentence case, buttons and navigation included. Nothing is set in capitals.

**The Two Languages Rule.** Every heading must hold in English and Indonesian. Where the longer Indonesian breaks the layout, give `:lang(id)` its own size.

Numbers that change or line up (times, counts) use tabular figures.

## Layout

The page is one sheet, edge to edge. Cells touch and share a rule; content keeps the page margin, `edge` on a phone and `edge-wide` from 900px. There is no centred container: text is limited by its own measure.

Phones get one column. At 900px the sheet unfolds: the landing's features use 12 columns split 7 and 5, docs get a 300px page list beside the article, and paired sections use two uneven columns, usually with a `columns` gap. At 1240px a long guide gains its "On this page" list (220px).

The header sticks at 60px, 72px from 900px (`--head`). Sticky parts and full-screen sections subtract it. Section padding runs about 40 to 48px on a phone and 72 to 88px on a wide screen; cells inside a section are tighter.

## Elevation & Depth

Flat. There are no shadows. Separation comes from rules and from the four grounds: paper, wash, pale and violet. Dark adds a fifth, darker than the page (`--deep`). Fixed and sticky parts get a full rule on the side where content passes under them.

### Named Rules

**The Rule, Not Shadow Rule.** If two things need separating, draw a rule or change the ground.

## Shapes

Cells are square. Things you can hold are round-cornered: controls at 10px (`--radius`), frames such as search fields, notices and demo windows at 14px. Small marks inside them use 5 to 8px. Chat bubbles are rounder, with one tight corner at the speaker's side.

Rule weight gives rank:

- **5px, 6px from 900px** (`--rule`): between cells, under the header, around search fields and notices.
- **4px**: demo windows, outlined buttons, table heads.
- **3px**: between rows of a list on the page, in `--line` or `--thin`.
- **2px, `--thin`**: between rows inside a demo window or a table.
- **Dashed**: a fold in the sheet, and the timeline of the night.

Drawings live in `src/lib/draw.ts` and are placed with `Art.astro`. The pen is 5px with round caps and joins, in the text colour. Build new drawings from the same helpers. Raise `--pen` where a drawing shows small (the build uses 1.15 to 2.2), so its lines stay as strong as the rules beside it. Solid violet is for Turu's tile and small marks.

## Components

### Buttons

- **Main button:** orange, white bold text, 10px corners, at least 60px high. Darkens on hover and again on press, over 0.15s.
- **Outlined button:** 4px violet border, 10px corners, no fill. Fills violet on hover. The one for the visitor's own device turns orange.
- **Filled violet button:** the action at the foot of a demo window; full width, at least 52px.
- **Text button:** bold and underlined, for small jobs such as copying code or starting over.

### Links

- **Style:** underlined, 2px thick, 4px on hover. In prose they are bold and violet.
- **Going on:** bold, 1.1875rem, followed by an arrow that moves 4px on hover over 0.25s. A link that leaves the site has the diagonal arrow and moves the same way.

### Search field

- **Style:** full-weight violet border, 14px corners, 62px high, search drawing at the left, bold 1.375rem text.
- **Focus:** a 4px violet outline around the whole field, 2px away. The ground stays the same.
- **Clear:** a violet cross in a 44px target, at the right.

### Navigation

- **Header:** bold links over the full height; pale on hover, violet with white text for the current page. Below 900px they move into a menu of 64px rows.
- **Theme switch:** a 44px button before the languages, with a moon in light and a sun in dark. It starts from the device's setting; a press overrides it, and pressing back follows the device again. Hidden without JavaScript, where the device decides.
- **Page list:** rows with 8px corners, same hover and current states. Folded above the article on a phone. Rows are at least 44px high, and 34px in the desktop list when the pointer is fine.

### Demo window

A small working copy of one of Turu's windows, used instead of a screenshot. Paper ground, 4px violet frame, 14px corners, a title bar closed by a 4px rule with "Example" at its right, then rows on thin 2px dividers. In dark the window goes dark with the page. Made-up player names only.

### Notice

The ban warning: the warning drawing at 52px, a violet title and deep violet text, in a full-weight frame with 14px corners. Under a tutorial's title it loses the frame and becomes a cell of its own.

### Checklist step

A cell with a 44px box to tick, the step's name and its drawing. The current step stands on pale. Ticking fills the box, draws the tick over 0.3s, fills one progress bar and moves the pale ground to the next step. After the last tick the closing panel turns violet.

### Running text

Bullets are small violet rounded squares and numbers are bold violet. Bold text is violet too. Code sits on wash, which becomes paper inside the current step. Tables have a 4px rule under the head and scroll sideways when too wide.

### Motion and focus

- **Easing:** `--ease`, `cubic-bezier(0.16, 1, 0.3, 1)`. Feedback takes 0.15 to 0.3s, a change of ground 0.4 to 0.9s.
- **Reduced motion:** animations stop and transitions are instant. Every state stays reachable.
- **Focus ring:** 4px, 3px away. Ink violet, and white on violet grounds. It follows the text colour where the ground changes, as in the night.

## Do's and Don'ts

### Do:

- **Do** divide a page with full-width rules and grounds.
- **Do** show how something works with a drawing or a working demo window.
- **Do** keep one main orange button in a group.
- **Do** set `--ground` with every new background, and check drawings on paper, pale and violet, in both themes.
- **Do** keep controls at least 44px high on touch screens.
- **Do** keep the ink violet focus ring, and make it white on violet.

### Don't:

- **Don't** add shadows.
- **Don't** add another hue, black or grey.
- **Don't** set small or regular-weight text on orange.
- **Don't** put a section's content in floating cards; give it a cell.
- **Don't** use an icon set beside the drawings.
- **Don't** use screenshots of accounts or AdventureQuest Worlds art.
