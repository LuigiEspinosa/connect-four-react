---
title: Find Four, design
name: Find Four
description: The game of four in a row in the Cuatro look. This file holds only what the game adds to the Cuatro token contract v2.0.0.
status: final
created: 2026-12-31
updated: 2026-12-31
colors:
  # The contract's role tokens, copied here for reading. Code uses the variables.
  bg: '#060509' # --token-bg
  bg-raised: '#0d0c13' # --token-bg-raised
  text: '#eeeef2' # --token-text
  text-secondary: '#98979f' # --token-text-secondary
  border: '#282830' # --token-border
  border-interactive: '#656471' # --token-border-interactive
  accent: '#8f7ef0' # --token-accent
  accent-hover: '#ada1ff' # --token-accent-hover
  focus: '#c6bdff' # --token-focus
typography:
  # The comments name the contract's size and, for Bricolage Grotesque, the width.
  name: { fontFamily: Bricolage Grotesque, fontSize: 'clamp(2.25rem, 9vw, 4.5rem)', fontWeight: 800, lineHeight: 0.95, letterSpacing: -0.05em } # --t-display, 100
  name-small: { fontFamily: Bricolage Grotesque, fontSize: 1.25rem, fontWeight: 800, lineHeight: 1, letterSpacing: -0.015em } # --t-md, 75
  headline: { fontFamily: Bricolage Grotesque, fontSize: 1.5625rem, fontWeight: 700, lineHeight: 1.1, letterSpacing: -0.015em } # --t-lg, 85
  heading: { fontFamily: Bricolage Grotesque, fontSize: 1.25rem, fontWeight: 700, lineHeight: 1.1, letterSpacing: -0.03em } # --t-md, 85
  sentence: { fontFamily: Geist, fontSize: 1rem, fontWeight: 400, lineHeight: 1.6 } # --t-base
  sentence-small: { fontFamily: Geist, fontSize: 0.875rem, fontWeight: 400, lineHeight: 1.6 } # --t-sm
  label: { fontFamily: Geist Mono, fontSize: 0.75rem, fontWeight: 400, lineHeight: 1.4, letterSpacing: 0.09em } # --t-2xs
  label-large: { fontFamily: Geist Mono, fontSize: 0.875rem, fontWeight: 400, lineHeight: 1.4, letterSpacing: 0.09em } # --t-sm
  number: { fontFamily: Geist Mono, fontSize: 1.5625rem, fontWeight: 400, lineHeight: 1 } # --t-lg
rounded:
  none: 0px # --r-none
  hair: 2px # --r-hair
  pill: 999px # --r-pill
spacing:
  # The contract's scale, page padding and tap size apply. The game adds these.
  column-max: 5rem
  column-min: 44px # --tap
  row-min: 2rem
  panel: clamp(15rem, 26cqi, 20rem) # cqi: a share of the element that the game stands in. The pictures use vw, because they fill the window
components:
  board: { background: '{colors.bg-raised}', radius: '{rounded.none}' }
  slot: { background: '{colors.bg}', border: '1px solid {colors.border-interactive}', radius: '{rounded.pill}' }
  ring: { background: '{colors.bg}', border: '22% of its width, solid {colors.text}', radius: '{rounded.pill}' }
  solid-disc: { background: '{colors.text}', border: '50% of its width, solid {colors.text}', radius: '{rounded.pill}' }
  winning-disc: { outline: '2px solid {colors.accent}', outline-offset: 2px }
---

# Find Four: design

How the game looks. [EXPERIENCE.md](EXPERIENCE.md) says how it behaves. The Cuatro token contract v2.0.0 ([tokens.css](mockups/tokens.css) and [fonts.css](mockups/fonts.css) are unchanged copies) and the hub's design decide everything that this file leaves out (NFR-1). **R2** marks what belongs to release 2.

The pictures: [a game on a phone](mockups/game-phone.html), [the same game, won](mockups/game-phone-won.html), [Start on a phone](mockups/start-phone.html), [a game on a desktop](mockups/game-desktop.html), and [all four on one sheet](mockups/index.html). [pictures.css](mockups/pictures.css) holds their exact measures. Where a picture and a document differ, the document wins.

## Brand & Style

A dark, square, quiet page on which only the pieces are round. That is the one thing to remember: every circle on the screen is a slot or a disc.

The board is a plate, and its slots are holes through which the page shows. The players differ in shape, not in color: one has solid discs, the other has rings (FR-4). So the game needs only one accent color, and in greyscale it loses nothing.

The name stands in capitals in the contract's display font. Its icon is two rows of two discs: solid and ring, then ring and solid. The old logo and the old board pictures go (NFR-7).

## Colors

Code takes every color from a role token, never from the palette and never from a hand-written value.

| Token | Used for |
|---|---|
| `{colors.bg}` | The page, and the middle of a slot and of a ring |
| `{colors.bg-raised}` | The board |
| `{colors.text}` | Discs, headlines, points, button labels, and the name of the player whose turn it is |
| `{colors.text-secondary}` | The sentence in the status line, hints, column numbers, small labels |
| `{colors.border-interactive}` | The outline of a slot, a button and, R2, the code field |
| `{colors.border}` | Quiet lines that only divide |
| `{colors.accent}` | Two things: the outline of the winning discs, and the line under the player whose turn it is. Together about half a percent of a phone's screen, where the contract allows 3 |
| `{colors.accent-hover}`, `{colors.focus}` | Hover and press, and keyboard focus. Nothing else |

Contrast, computed from the hex values (NFR-2):

| What | Against | Ratio | Needed |
|---|---|---|---|
| Slot outline | the board, and the middle of the slot | 3.35 and 3.50 | 3 |
| Solid disc and ring | the board | 16.82 | 3 |
| Ring | its own middle | 17.56 | 3 |
| Winning outline | the board | 5.94 | 3 |
| Focus line | the board, and the page | 11.24 and 11.73 | 3 |
| Line under the player whose turn it is | the page | 6.20 | 3 |
| Outline of a button | the page | 3.50 | 3 |
| Column number | the board | 6.73 | 4.5 |
| Sentence, hint and small label | the page | 7.03 | 4.5 |
| Headline, points and button label | the page | 17.56 | 4.5 |

The slot outline has the least to spare. It is never thinner than 1px and never dimmed.

## Typography

- **Bricolage Grotesque**, always in capitals: `name` on Start, `name-small` on Game, `headline` for the turn and the result, `heading` for a group on Start.
- **Geist**, never in capitals: `sentence` for the status line and the rule of the game, `sentence-small` for hints.
- **Geist Mono**: both labels in capitals, `label` for buttons and the mode label, and `label-large` for the names beside the score and for the column numbers. `number` for points and, R2, the clock and the room code. Digits are equally wide, so nothing shifts when they change.

On a desktop, `name-small` and `headline` grow to `--t-xl`. On a phone held sideways, the names beside the score shrink to `--t-2xs` and the points to `--t-md`.

## Layout & Spacing

- **The board takes the remaining space.** A column is a seventh of the board's width, up to `{spacing.column-max}`. A row is as high as a column is wide, and lower on a low screen, down to `{spacing.row-min}`, so that board and buttons fit without scrolling. A disc is 74% of the shorter side of its cell.
- **Start:** one column on every screen, centered, and never wider than 26rem without its padding.
- **Game, upright:** everything stands in one column, inside the page padding.
- **Game, wider than high:** the board stands on the left and the rest beside it, in a panel of `{spacing.panel}`. In this layout, a column is never narrower than `{spacing.column-min}`. Below 560px of height this counts as a phone held sideways, from 560px on as a desktop.
- **Buttons** stand in rows of three equal columns, on both screens. A button takes one, two or all three of them.
- **The board never moves.** The status line always keeps room for its longest sentence and its headline: 3.5rem. Where that sentence takes two lines, the status line keeps 5.125rem upright and 5.375rem beside the board. This happens in a panel narrower than 18rem and, R2, in every online game. The action row always keeps room for its line and one row of buttons.
- **Space is uneven on purpose:** little between score, status line and board, which are read together, and much between the groups on Start.

EXPERIENCE.md, "Responsive & Platform", lists the screen sizes.

## Elevation & Depth

Two levels: the page and, one step lighter, the board. There is no shadow, no glow, no gradient and no third level.

## Shapes

Corners are square, `{rounded.none}`. `{rounded.pill}` is this game's one exception to the contract: slots, discs, and the circles of the icon. `{rounded.hair}` is for the focus and hover lines only.

## Components

| Component | Look |
|---|---|
| **Name and icon** | On Start the icon stands beside the two lines FIND and FOUR in `name`. On Game it stands beside one line in `name-small`. The name can take the focus and then shows the same focus line as a button does |
| **Mode group** | At the top a 1px line in `{colors.border}`, then a `heading`, a hint in `sentence-small`, and a row of buttons. R2: a message stands between the hint and the buttons, clear of the phone's keyboard, in `sentence` and `{colors.text}` |
| **Button** | The contract's own: 1px `{colors.border-interactive}`, no fill, `label` in `{colors.text}`, at least 44 by 44px. Hover and press change only the border, to `{colors.accent-hover}`. Focus is a 2px line in `{colors.focus}`, 3px away |
| **Mode label** | `label` in `{colors.text-secondary}`, at the right end of the name's line. R2: in `{colors.text}` while a connection is lost |
| **Score** | Two halves with a colon between them. In each half, the shape and the name in `label-large` stand at the outer edge, and the points in `number` stand next to the colon. Under each half runs a 1px line in `{colors.border}`. For the player whose turn it is, that line is 2px in `{colors.accent}` and the name turns from `{colors.text-secondary}` to `{colors.text}` |
| **Status line** | The sentence in `sentence`, below it the headline in `headline`. Both stand at the bottom of their space, close to the board |
| **Board** | A plate in `{colors.bg-raised}` without an outline. A strip of 1.75rem at the top carries the column numbers, the six rows of slots stand below it |
| **Column button** | The whole column, strip included. Hover and press draw a 1px line in `{colors.accent-hover}` around it, focus a 2px line in `{colors.focus}`. Both lines stay inside their own column and touch no disc |
| **Disc** | One circle with three line widths. An empty **slot** has 1px, a **ring** 22% of its width, a **solid disc** 50%, which fills it. A **winning disc** gets an outline of 2px in `{colors.accent}`, 2px away. Because all of them are borders and outlines, they also hold in high contrast mode |
| **Action row** | One line in `sentence-small`, below it one row of buttons. A hint is `{colors.text-secondary}`, a question `{colors.text}` |
| **Clock**, R2 | `number` in `{colors.text}`, at the right end of the headline's line. The last minute changes neither its color nor its size: a sentence and a button say it |
| **Room code**, R2 | Stands in the place of the score while the creator waits: the label "Room code" on the left, the code in `number` on the right, in two groups of four, over the same 1px line |
| **Code field**, R2 | The label "Code" above it in `label`. The field takes two of the three columns in its row and is 44px high, with square corners and without a fill, with 1px `{colors.border-interactive}`, in Geist Mono at 1rem: below 16px, a phone would zoom in. "Join" takes the third column |

**Motion.** Only a disc moves, and only when it falls: `transform` alone, `--dur-major` (420 ms) with `--ease-entrance`, the same for every row, without a bounce (FR-5). It comes in at the upper edge of the board. The part above that edge is hidden, so the disc never crosses the status line. Focus, hover and texts change immediately, without an animation.

**The page around the game** follows the hub's list for every app: `color-scheme: dark`, the selection color, the focus line and square form fields. It also sets `theme-color` to `{colors.bg}` and `overscroll-behavior: none`, and gives the game the smallest visible height (`100svh`). The browser tab shows the icon on its own background in `{colors.bg}`, because a tab can be light. The icon file writes its two colors by hand, since it cannot read the tokens. None of this belongs to the game's components (NFR-5).

## Do's and Don'ts

| Do | Don't |
|---|---|
| Tell the players apart by shape | Give a player a color |
| Keep the accent for the winning discs and the turn | Fill a disc, a button or a block with it |
| Show a state in words or with a line | Dim something to show a state |
| Let one disc fall, once | Bounce, blink, throw confetti, or loop anything |
| Keep room for every message | Move the board to make room for one |
| Draw our own discs | Use an emoji, or the colors and pictures of a boxed game |
