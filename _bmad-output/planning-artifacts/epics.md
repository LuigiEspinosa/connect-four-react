---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - _bmad-output/planning-artifacts/prds/prd-connect-four-react-2026-12-31/prd.md
  - _bmad-output/planning-artifacts/prds/prd-connect-four-react-2026-12-31/addendum.md
  - _bmad-output/planning-artifacts/ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md
  - _bmad-output/planning-artifacts/ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md
  - _bmad-output/planning-artifacts/architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md
  - _bmad-output/planning-artifacts/research/technical-browser-connect-four-2026-12-30/research.md
  - _bmad-output/implementation-artifacts/deferred-work.md
---

# Find Four - Epic Breakdown

## Overview

This document cuts the finished plan of Find Four into stories. One clean session builds one story.

## Requirements Inventory

The lists below are only an index. The PRD with its addendum, the UX (EXPERIENCE.md and DESIGN.md) and the architecture spine hold the binding text. Where a line here and one of them differ, they win. **R2** marks what belongs to release 2.

### Functional Requirements

- FR-1: **Drop a disc.** Seven column buttons, for mouse, touch and keyboard, with a focus ring for the keyboard.
- FR-2: **A press that does not count.** When a press changes nothing, and what a full column says.
- FR-3: **Status line.** Each move, turn and result as a whole sentence, also read out.
- FR-4: **Two shapes.** Solid discs and rings, kept for the whole session.
- FR-5: **Drop animation.** Animated without a bounce, still with reduced motion.
- FR-6: **End of a game.** Win, draw or abandoned, the winning discs, new game and rematch.
- FR-7: **Score.** One point for a win, for the current session only, with nothing stored.
- FR-8: **Who starts.** The start alternates after every game that counts.
- FR-9: **Leave and restart.** At any time, with one question while a game runs.
- FR-10: **Two players at one screen.** Two people take turns on one device.
- FR-11: **Against the computer.** Easy, Medium or Hard.
- FR-12: **Sensible at every level.** Takes a win and blocks a loss one move away, and varies equal moves.
- FR-13: **Quick answer.** At most 1 second on a mid-range phone.
- FR-14: **Honest levels.** No level is called unbeatable, and a short playtest checks how they feel.
- FR-15: **Create and share a room** (R2). A code, a copy link button and the share sheet.
- FR-16: **Join a room** (R2). By link or code, and an invitation that expires after 10 minutes.
- FR-17: **One reply for a failed join** (R2). The same words, whatever the reason.
- FR-18: **Names.** Player 1 and Player 2, You and Computer, and R2 You and Friend.
- FR-19: **Clock** (R2). 5 minutes for each move, and up to ten times 5 more.
- FR-20: **Lost connection** (R2). The seat is held for 5 minutes, also through a reload.
- FR-21: **Leaving a room** (R2). The other player is told, and the room closes.
- FR-22: **Rematch for two** (R2). It begins when both have asked for it.
- FR-23: **Server restart** (R2). It ends running games, and no one gets a point.
- FR-24: **Setup.** Two players at one screen, or against the computer with a level.

### NonFunctional Requirements

- NFR-1: **Looks.** The Cuatro token contract v2.0.0.
- NFR-2: **Accessibility.** WCAG 2.2 AA, keyboard, contrasts and target sizes.
- NFR-3: **Screens.** From a phone 375 pixels wide to a desktop, and everything except the board at 320.
- NFR-4: **Browsers.** Chrome 111, Firefox 114, Safari 16.4, and later.
- NFR-5: **Ready for the hub.** The game mounts into a given element, and a build can leave online play out.
- NFR-6: **No outside services.** Nothing from another company, no statistics, nothing paid.
- NFR-7: **Words and pictures.** English only, the name Find Four, our own words and artwork.
- NFR-8: **README.** A short section on the design choices.
- NFR-9: **The page.** Its own files only, strict headers, and three rules for its releases.
- NFR-10: **The server decides the game** (R2). One legal move for each turn, from the player whose turn it is.
- NFR-11: **Rooms and invitations** (R2). Random codes, two players, and no one else.
- NFR-12: **Coming back to a seat** (R2). A secret token that changes at every return.
- NFR-13: **Limits** (R2). For messages, connections and new rooms.
- NFR-14: **Messages** (R2). Both sides check each one before they use it.
- NFR-15: **Timeouts and cleanup** (R2). Everything has a time limit, and what it used is released.
- NFR-16: **Who may connect** (R2). Only the game's own page, always encrypted.
- NFR-17: **Privacy** (R2). No free text, rooms in memory only, no personal data in the logs.
- NFR-18: **Release and operation** (R2). What blocks a release, few rights, never two copies.

### Additional Requirements

The fifteen decisions of the architecture spine. Its sections "The state of a game", "The messages (R2)", "Limits (R2)", "Stack" and "What the owner has to do" bind too, and the stories name them where they need them. There is no starter template: the code exists.

- AD-1: **One match, one way in.** One store holds one match in every mode, and only its actions change it.
- AD-2: **A move falls, then lands.** The store times the fall and holds the one lock for presses.
- AD-3: **The computer always answers in time.** A worker that watches its time, and a store that never waits for it.
- AD-4: **The game is a guest in its element.** `mount(element)`, one size container, no router.
- AD-5: **Online play is one folder behind one switch.** `src/online/` and `VITE_ONLINE`.
- AD-6: **One hostname, two containers.** Their names, networks and routes.
- AD-7: **The page's web server sends every header.** Caddy, the policy and the caching.
- AD-8: **Strict messages, one answer** (R2). Wrong form, wrong moment, and one `state` for each change.
- AD-9: **A seat is taken by `confirm`** (R2). Offers, tokens, and what the page stores.
- AD-10: **Staying connected** (R2). `alive`, `sync`, and how the page tries to come back.
- AD-11: **One lock per room, due times first** (R2). One function for every message and every timer.
- AD-12: **Who gets in, and how much** (R2). The checks before a connection opens, and the limits.
- AD-13: **What the server tells about itself** (R2). One log function, `/health` and the alert.
- AD-14: **One workflow, from push to live.** All checks, the images, and what `DEPLOY` lets out.
- AD-15: **Few rights for the deploy and the containers.** One key, one script, and tight containers.

### UX Design Requirements

Each line points to the headings and rows that hold the requirement.

- UX-DR1: **Colors.** DESIGN.md, "Colors": the token table and the contrast table.
- UX-DR2: **Typography.** DESIGN.md, "Typography", and `typography` in its front matter.
- UX-DR3: **Shape and depth.** DESIGN.md, "Brand & Style", "Elevation & Depth", "Shapes" and "Do's and Don'ts".
- UX-DR4: **Layout.** DESIGN.md, "Layout & Spacing", and EXPERIENCE.md, "Responsive & Platform".
- UX-DR5: **The page around the game.** DESIGN.md, "Components", the paragraph "The page around the game".
- UX-DR6: **Motion.** DESIGN.md, "Components", the paragraph "Motion".
- UX-DR7: **The screen Start.** EXPERIENCE.md, "Information Architecture", the list of Start and, R2, Your invitation.
- UX-DR8: **The screen Game.** EXPERIENCE.md, "Information Architecture", the paragraph "Game".
- UX-DR9: **Name and icon.** The row of that name in "Component Patterns" and in "Components".
- UX-DR10: **Mode group.** The same two rows.
- UX-DR11: **Button.** The same two rows.
- UX-DR12: **Mode label.** The same two rows.
- UX-DR13: **Score.** The same two rows.
- UX-DR14: **Status line.** The same two rows.
- UX-DR15: **Board.** The same two rows.
- UX-DR16: **Column button.** The same two rows.
- UX-DR17: **Disc.** The same two rows: slot, ring, solid disc and winning disc.
- UX-DR18: **Action row.** The same two rows, and the table of its five states in "Component Patterns".
- UX-DR19: **Clock** (R2). The same two rows.
- UX-DR20: **Room code** (R2). The same two rows.
- UX-DR21: **Code field** (R2). The same two rows.
- UX-DR22: **The question.** EXPERIENCE.md, "Component Patterns", the paragraph "The question".
- UX-DR23: **One move.** EXPERIENCE.md, "One Move".
- UX-DR24: **Words.** EXPERIENCE.md, "Voice and Tone".
- UX-DR25: **Messages of every game.** EXPERIENCE.md, "State Patterns", the first table (6 rows) and the paragraph below it.
- UX-DR26: **Messages on Start** (R2). The same heading, the table "R2, on Start" (6 rows).
- UX-DR27: **Messages on Game** (R2). The same heading, the table "R2, on Game" (13 rows).
- UX-DR28: **Rules for the online states** (R2). The same heading, the five bullets at its end.
- UX-DR29: **Presses and focus.** EXPERIENCE.md, "Interaction Primitives".
- UX-DR30: **Accessibility floor.** EXPERIENCE.md, "Accessibility Floor".
- UX-DR31: **On a phone.** EXPERIENCE.md, "Responsive & Platform", the bullet "On a phone".

### FR Coverage Map

Every story lists its ids under "Covers". This map is made from those lines. SM-1 and SM-2 are the two checks in section 6 of the PRD.

| Requirement | Epic | Stories |
|---|---|---|
| FR-1 | 1 | 1.3 |
| FR-2 | 1 and 2 | 1.3, 2.5, 2.7 |
| FR-3 | 1 and 2 | 1.3, 2.5 |
| FR-4 | 1 and 2 | 1.2, 1.3, 2.3, 2.5 |
| FR-5 | 1 and 2 | 1.3, 2.5 |
| FR-6 | 1 and 2 | 1.3, 1.4, 1.5, 2.4, 2.5 |
| FR-7 | 1 and 2 | 1.3, 1.4, 1.5, 2.4, 2.5 |
| FR-8 | 1 and 2 | 1.3, 1.4, 1.5, 2.2, 2.3, 2.4, 2.5 |
| FR-9 | 1 and 2 | 1.4, 2.5 |
| FR-10 | 1 | 1.3 |
| FR-11 | 1 | 1.5 |
| FR-12 | 1 | 1.5 |
| FR-13 | 1 | 1.5, 1.7 |
| FR-14 | 1 | 1.5, 1.7 |
| FR-15 | 2 | 2.2, 2.3, 2.8, 2.10 |
| FR-16 | 2 | 2.2, 2.3, 2.6, 2.7, 2.10 |
| FR-17 | 2 | 2.2, 2.3, 2.6, 2.7, 2.8 |
| FR-18 | 1 and 2 | 1.2, 1.3, 1.5, 2.3, 2.5 |
| FR-19 | 2 | 2.4, 2.5, 2.7 |
| FR-20 | 2 | 2.3, 2.6, 2.7, 2.8, 2.10 |
| FR-21 | 2 | 2.2, 2.3, 2.4, 2.5, 2.6, 2.7 |
| FR-22 | 2 | 2.4, 2.5 |
| FR-23 | 2 | 2.3, 2.4 |
| FR-24 | 1 | 1.2 |
| NFR-1 | 1 | 1.2 |
| NFR-2 | 1 and 2 | 1.2, 1.3, 1.4, 1.7, 2.3, 2.5, 2.7, 2.10 |
| NFR-3 | 1 | 1.2, 1.3, 1.7 |
| NFR-4 | 1 | 1.1, 1.2, 1.7 |
| NFR-5 | 1 and 2 | 1.2, 2.3 |
| NFR-6 | 1 and 2 | 1.2, 1.6, 1.7, 2.10 |
| NFR-7 | 1 | 1.2, 1.7 |
| NFR-8 | 1 and 2 | 1.7, 2.10 |
| NFR-9 | 1 and 2 | 1.4, 1.5, 1.6, 1.7, 2.3, 2.5, 2.7, 2.10 |
| NFR-10 | 2 | 2.1, 2.2, 2.4, 2.5, 2.6 |
| NFR-11 | 2 | 2.2, 2.3, 2.6, 2.8 |
| NFR-12 | 2 | 2.2, 2.6, 2.7 |
| NFR-13 | 2 | 2.2, 2.8, 2.9 |
| NFR-14 | 2 | 2.1, 2.2, 2.3, 2.4 |
| NFR-15 | 2 | 2.2, 2.4, 2.6, 2.8, 2.9 |
| NFR-16 | 2 | 2.8, 2.9, 2.10 |
| NFR-17 | 1 and 2 | 1.6, 2.2, 2.3, 2.8, 2.9 |
| NFR-18 | 1 and 2 | 1.6, 2.1, 2.8, 2.9 |
| AD-1 | 1 and 2 | 1.2, 1.3, 1.4, 1.5, 2.3, 2.5, 2.7 |
| AD-2 | 1 and 2 | 1.3, 1.4, 1.5, 2.5, 2.7 |
| AD-3 | 1 | 1.5 |
| AD-4 | 1 and 2 | 1.2, 1.5, 2.3 |
| AD-5 | 2 | 2.3, 2.5, 2.7, 2.10 |
| AD-6 | 1 and 2 | 1.6, 2.2, 2.8, 2.9 |
| AD-7 | 1 and 2 | 1.6, 2.10 |
| AD-8 | 2 | 2.2, 2.3, 2.4, 2.6, 2.8 |
| AD-9 | 2 | 2.2, 2.3, 2.6, 2.7, 2.8 |
| AD-10 | 2 | 2.3, 2.5, 2.6, 2.7, 2.10 |
| AD-11 | 2 | 2.2, 2.4, 2.6 |
| AD-12 | 2 | 2.3, 2.8 |
| AD-13 | 2 | 2.8, 2.9 |
| AD-14 | 1 and 2 | 1.6, 2.1, 2.9, 2.10 |
| AD-15 | 1 and 2 | 1.6, 2.9 |
| SM-1 | 1 and 2 | 1.7, 2.10 |
| SM-2 | 1 and 2 | 1.7, 2.10 |
| UX-DR1 | 1 | 1.2 |
| UX-DR2 | 1 | 1.2 |
| UX-DR3 | 1 | 1.2 |
| UX-DR4 | 1 and 2 | 1.2, 1.3, 1.7, 2.5 |
| UX-DR5 | 1 | 1.2 |
| UX-DR6 | 1 | 1.3 |
| UX-DR7 | 1 and 2 | 1.2, 2.3 |
| UX-DR8 | 1 and 2 | 1.2, 2.3, 2.7 |
| UX-DR9 | 1 | 1.2 |
| UX-DR10 | 1 and 2 | 1.2, 2.3 |
| UX-DR11 | 1 and 2 | 1.2, 1.3, 1.4, 2.3 |
| UX-DR12 | 1 and 2 | 1.2, 2.3, 2.5, 2.7 |
| UX-DR13 | 1 | 1.2, 1.3 |
| UX-DR14 | 1 and 2 | 1.2, 1.3, 2.5 |
| UX-DR15 | 1 | 1.2, 1.3 |
| UX-DR16 | 1 | 1.2, 1.3 |
| UX-DR17 | 1 | 1.2, 1.3 |
| UX-DR18 | 1 and 2 | 1.3, 1.4, 2.3, 2.5, 2.7 |
| UX-DR19 | 2 | 2.5 |
| UX-DR20 | 2 | 2.3 |
| UX-DR21 | 2 | 2.3 |
| UX-DR22 | 1 and 2 | 1.4, 2.5, 2.7 |
| UX-DR23 | 1 and 2 | 1.3, 1.5, 2.5, 2.7 |
| UX-DR24 | 1 and 2 | 1.2, 1.3, 2.3 |
| UX-DR25 | 1 and 2 | 1.3, 1.4, 1.5, 2.5 |
| UX-DR26 | 2 | 2.3, 2.7 |
| UX-DR27 | 2 | 2.3, 2.5, 2.7 |
| UX-DR28 | 2 | 2.3, 2.5, 2.7 |
| UX-DR29 | 1 and 2 | 1.3, 1.4, 2.5 |
| UX-DR30 | 1 and 2 | 1.2, 1.3, 1.7, 2.3, 2.10 |
| UX-DR31 | 1 and 2 | 1.2, 1.7, 2.5, 2.10 |

## Epic List

Two epics, one for each release. Epic 2 builds on epic 1, and epic 1 needs nothing from epic 2.

### Epic 1: Play a game

A visitor opens four.cuatro.dev and plays against the computer, or against somebody at the same screen.

**FRs covered:** FR-1, FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-13, FR-14, FR-18, FR-24

**Goes live:** after story 1.6, when the owner has done the steps 1 to 8. Story 1.7 then checks it at its real address.

### Epic 2: Play with a friend online

Two people play on two devices, and a lost connection does not end their game.

**FRs covered:** FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-15, FR-16, FR-17, FR-18, FR-19, FR-20, FR-21, FR-22, FR-23

**Goes live:** with story 2.10, when the owner has done the steps 9 to 13.

## Epic 1: Play a game

A visitor opens four.cuatro.dev and plays against the computer, or against somebody at the same screen. This is release 1. It is complete without release 2.

What holds for every story of this epic:

- One clean session builds one story. It reads the places under "Read first" whole. Where a story and one of these documents differ, the document wins, and the session says so in its report. What a story leaves to a later one, under "Not in this story", is no such difference.
- Parts that a document marks with R2 are left out.
- A story may leave the game unfinished, but never broken. At its end every check passes and every test runs.
- A criterion that a machine can check gets a test. The others are looked at in a browser.
- What a story starts in the page, such as a timer, a listener or a connection, also ends when the function that `mount` returned is called (AD-4).
- The workflow runs only after a push, and a build session does not push. So it runs the workflow's commands on its own computer before the commit.
- Nothing goes live by accident: the variable `DEPLOY` decides which images go out (AD-14).

### Story 1.1: Current versions

As the owner,
I want the page to run on the versions of the spine's Stack,
So that all new code starts on tools that are supported for a long time.

**Covers:** NFR-4, and the Stack of the spine

**Read first:**

- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): "Stack", and AD-15 for the rule about install scripts
- [research.md](research/technical-browser-connect-four-2026-12-30/research.md): "The order of the upgrades"
- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): NFR-4
- The code: `package.json`, `vite.config.ts`, the three `tsconfig` files and `.github/workflows/ci.yml`

**Acceptance Criteria:**

1. **Given** that step 1 of the order in research.md is already done, **When** the tools move, **Then** they move one at a time from step 2 on, React and Zustand at any point, **And** the build and all tests pass after every single move, each of which is a commit of its own.
2. **Given** the last move, **When** somebody reads `package.json` and the lockfile, **Then** React, Vite, Vitest, TypeScript and Zustand stand at the versions of the Stack, **And** the packages that belong to them (type packages, the React plugin, the coverage package) fit them without a warning about versions.
3. **Given** an empty `node_modules`, **When** the commands of the workflow run (`npm ci`, build, tests), **Then** all pass on the Node version in `.nvmrc`, **And** npm still runs no install scripts.
4. **Given** TypeScript 7, **When** a wrong type is put into a file in `src/` or into `vite.config.ts`, **Then** `npm run build` fails, **And** every type package that the code needs is listed by name.
5. **Given** the tests from before the story, **When** they run at its end, **Then** as many pass as before, none is skipped, **And** the coverage report still lists files that no test loads.
6. **Given** the page in `npm run dev` and in `npm run preview`, **When** a person opens it and goes through both screens, **Then** it looks and works as before, **And** the console shows no error.
7. **Given** the build, **When** somebody reads its settings, **Then** the browser floor is the default of Vite 8, which is the one of NFR-4.

**Not in this story:** any change to how the page looks or works. The linter Biome comes with story 1.2.

### Story 1.2: Start and the board in the new look

As a visitor,
I want to see at once what the game is and to pick a mode with one press,
So that I stand in front of the board without any detour.

**Covers:** FR-4, FR-18, FR-24, NFR-1, NFR-2, NFR-3, NFR-4, NFR-5, NFR-6, NFR-7, AD-1, AD-4, UX-DR1, UX-DR2, UX-DR3, UX-DR4, UX-DR5, UX-DR7, UX-DR8, UX-DR9, UX-DR10, UX-DR11, UX-DR12, UX-DR13, UX-DR14, UX-DR15, UX-DR16, UX-DR17, UX-DR24, UX-DR30, UX-DR31

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-4, FR-18, FR-24, NFR-1 to NFR-7
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Foundation", "Information Architecture", "Voice and Tone", the first table of "Component Patterns", in "State Patterns" the sentence above the first table and its row "A game begins", "Accessibility Floor", "Responsive & Platform"
- [DESIGN.md](ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md): the whole file
- The pictures beside it, in `mockups/`: `start-phone.html`, `game-phone.html`, `game-desktop.html` and their measures in `pictures.css`. The contract's files are there too: `tokens.css`, `fonts.css` and `fonts/`
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): "Design Paradigm" with its folder tree, AD-1, AD-4, "The state of a game", and the row Biome in "Stack"
- [deferred-work.md](../implementation-artifacts/deferred-work.md): the first five entries

**Skills and guides:** `frontend-design` for the two new screens, `apple-design` for type and for hover, focus and press, `mobile-native` for the viewport and touch. From `.claude/skills/modern-web-guidance/guides/`: `css/size-aware-styling`, `css/fluid-scaling`, `visual-design/typography`, `visual-design/browser-ui-theming`, `accessibility/accessibility`.

**Acceptance Criteria:**

1. **Given** a visitor, **When** the page has loaded, **Then** Start shows the parts 1 to 3 of "Information Architecture" in that order and word for word, without an Online group, **And** each group is named by its heading and described by its hint.
2. **Given** Start, **When** Easy, Medium, Hard or Two players is pressed once, **Then** Game opens with the name, the mode label, the score 0 to 0, "A new game." with the first turn, the empty board and the empty room of the action row, **And** the players carry the names of FR-18 and the shapes of FR-4, which are also read out.
3. **Given** the store, **When** its tests run, **Then** it holds one match with the fields of "The state of a game" that are not marked R2, the old names and the old fourth level are gone, **And** the tests for moves, wins, draws and score still pass under the new names.
4. **Given** any board, also a full one, **When** the Board component draws it, **Then** it is a table with a caption, seven column headings with a button each and 42 cells, read out as "Component Patterns" says, **And** solid discs and rings stand in the middle of their slots and can be told apart in greyscale.
5. **Given** an element of 360 by 530, 640 by 280, or a desktop's size, **When** Game is shown, **Then** all of it fits without scrolling in the layout for that size, **And** at 320 wide everything still works, and no size scrolls sideways.
6. **Given** an element of any page, **When** `mount(element)` is called and later the function that it returned, **Then** the game appears in the layout for the size of that element, not of the window, and afterwards nothing of it is left, no timer and no listener either, **And** nothing in the components styles the page around them.
7. **Given** the build, **When** the page loads, **Then** the contract's files, copied unchanged with the font licenses, load first and every color in the game's CSS comes from a role token, **And** fonts, icon and everything else come from the page's own files.
8. **Given** the page around the game, **When** it is opened on a phone or in a tab, **Then** it follows the paragraph "The page around the game" in DESIGN.md and the bullet "On a phone" in EXPERIENCE.md, **And** the tab shows the new icon and the title "Find Four".
9. **Given** only a keyboard, **When** a person goes through Start and Game, **Then** every button is reached and shows the focus line of DESIGN.md, a mouse click shows none, **And** a zoom of 400%, wide text spacing and high contrast mode cut nothing off.
10. **Given** the finished change, **When** somebody searches the repository, **Then** the old screens, styles, logos and board pictures are gone, `assets/find-four.screen.png` too, no text or label uses a name that NFR-7 rules out, **And** the workflow runs Biome, and tests cover both screens with `test.css` switched on.

**Not in this story:** moves. A press on a column does nothing yet, and the action row stays empty until stories 1.3 and 1.4.

### Story 1.3: Two players at one screen

As one of two people at the same device,
I want to play whole games by turns, with a score and a rematch,
So that we can find out who is better.

**Covers:** FR-1, FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-10, FR-18, NFR-2, NFR-3, AD-1, AD-2, UX-DR4, UX-DR6, UX-DR11, UX-DR13, UX-DR14, UX-DR15, UX-DR16, UX-DR17, UX-DR18, UX-DR23, UX-DR24, UX-DR25, UX-DR29, UX-DR30

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-1 to FR-8, FR-10, FR-18, NFR-2
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "4. Words, and how a game can end": the words Win, Draw, Rematch, New game and Session, and the first two rows of the table, and in "2. Technical choices" the list "Decided"
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Component Patterns", both tables, "One Move", the first table of "State Patterns" with the sentence above it and the paragraph below it, "Interaction Primitives", "Accessibility Floor"
- [DESIGN.md](ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md): "Layout & Spacing", the bullet "The board never moves", and "Components" with the paragraph "Motion"
- The picture `mockups/game-phone-won.html` beside it
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-1, AD-2, "The state of a game"

**Skills and guides:** `animate` for the fall, `apple-design` for press and focus, `mobile-native` for touch. From `.claude/skills/modern-web-guidance/guides/`: `ui-behaviors/motion` (its part on reduced motion), `css/overflow-clipping-control` (only `overflow: clip`, its margin is above the browser floor), `accessibility/accessibility` (tables, keyboard and focus, live regions).

**Acceptance Criteria:**

1. **Given** a running game, **When** a column is pressed by mouse, touch, Enter or Space, **Then** the disc of the player whose turn it is falls from the upper edge of the board into the lowest free slot, as the paragraph "Motion" says, **And** the focus stays on the column.
2. **Given** a falling disc, **When** a test moves the clock, **Then** after 419 ms board, turn, score and status line are unchanged and at 420 ms they change together, **And** with reduced motion the disc stands in its slot at once and the rest still follows at 420 ms.
3. **Given** a disc that falls, the first 420 ms of a screen or a game, or the first 420 ms after a game has ended, **When** any button is pressed, **Then** nothing happens, **And** a double press or an Enter key that is held down counts once.
4. **Given** a full column, **When** it is pressed, **Then** the status line says "Column 4 is full. Choose another one." with the unchanged turn, board and turn stay the same, **And** the column keeps the focus, is named "Column 4, full" and is marked with `aria-disabled`, never with `disabled`.
5. **Given** any event in the first table of "State Patterns", except a game that was left, **When** it happens, **Then** the status line shows its sentence and its headline word for word, **And** a screen reader gets them as one polite message, after any move of the focus, also when the words are the same as before.
6. **Given** a move that completes one or more lines of four or more, in any direction, **When** it lands, **Then** every disc of every such line gets the winning outline and is read out as "winning disc", the winner has one point more, **And** a full board without a line is a draw without a point.
7. **Given** a finished game, **When** the player looks at the action row, **Then** it says who starts the rematch and offers Rematch and New game, and the start alternates after every win and every draw, **And** the columns do nothing and have left the Tab order.
8. **Given** the same row, **When** Rematch is pressed, **Then** the next game begins with the same settings and the score goes on, **And** New game leads to Start with the score at 0 to 0, as a reload does, because nothing is stored.
9. **Given** a button that goes away while it has the focus, **When** that happens, **Then** the focus goes to the name and a second press there does nothing, **And** the next Tab reaches column 1 or, after the end, the first button of the action row.
10. **Given** an element of 360 by 530, **When** a whole game is played to a win and another to a draw, with the keyboard alone, **Then** both work to the end, **And** the board stands at the same place before, during and after the game.

**Not in this story:** Leave and Restart (story 1.4). While a game runs, the action row stays empty. Against the computer, nobody answers yet (story 1.5).

### Story 1.4: Leave and restart

As a player,
I want to leave or restart a running game with one question in between,
So that a slip of the finger never ends it.

**Covers:** FR-6, FR-7, FR-8, FR-9, NFR-2, NFR-9, AD-1, AD-2, UX-DR11, UX-DR18, UX-DR22, UX-DR25, UX-DR29

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-2, FR-6 to FR-9, NFR-9
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-9 The page", the fourth bullet, and "4. Words, and how a game can end": the words Abandoned, Leave, Restart and Rematch, and the two rows "offline" of the table
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Component Patterns", the table of the action row and the paragraph "The question", "One Move", the row "A game is left, offline" in "State Patterns" with the paragraph below the table, "Interaction Primitives"
- [DESIGN.md](ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md): "Components", the rows Button and Action row
- The picture `mockups/game-desktop.html` beside it, which shows the question
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-1, AD-2, and in "The state of a game" the rows `result`, `why` and "Page only"

**Skills and guides:** `apple-design` for press and focus. From `.claude/skills/modern-web-guidance/guides/`: `accessibility/accessibility` (keyboard and focus).

**Acceptance Criteria:**

1. **Given** a running game in any offline mode, **When** the player looks at the action row, **Then** Restart stands in the first place and Leave in the second.
2. **Given** that row, **When** Restart or Leave is pressed, **Then** it asks "End this game?" in place, with Keep playing over the first two places and End game in the third, nothing else on the page moves, **And** the focus is on Keep playing, which is read out with the question.
3. **Given** the open question, **When** any button is pressed within 420 ms, **Then** nothing happens, **And** a double press on Restart or Leave never ends the game.
4. **Given** the open question, **When** Keep playing is pressed, **Then** the row is as before, the focus is back where it was and no press counts for 420 ms, so a double press does not open the question again, **And** when a column is pressed instead, the question closes and FR-2 decides whether the move counts.
5. **Given** the question after Leave, **When** End game is pressed, **Then** the status line says "The game was left. Nobody gets a point." and "Game ended", the score is unchanged, **And** the action row offers Rematch and New game and says that the same player starts again.
6. **Given** the question after Restart, **When** End game is pressed, **Then** a new game begins at once with an empty board, the same player starts and nobody gets a point, **And** the number of the game goes up by one.
7. **Given** a series with wins, draws and games that were left or restarted, **When** a test plays it, **Then** only the wins and draws move the start to the other player.
8. **Given** a finished game, **When** New game is pressed, **Then** Start opens without a question, **And** the browser's back, reload and close never ask, during a game either.

**Not in this story:** any other way to end a game, and the question for online games.

### Story 1.5: Against the computer

As a visitor who is alone,
I want to play against the computer at a level that suits me,
So that I get a good game at any time.

**Covers:** FR-6, FR-7, FR-8, FR-11, FR-12, FR-13, FR-14, FR-18, NFR-9, AD-1, AD-2, AD-3, AD-4, UX-DR23, UX-DR25

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): UJ-1, FR-2, FR-6 to FR-8, FR-11 to FR-14, FR-18
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-9 The page", the third bullet
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Component Patterns", the paragraph "The question", "One Move", the first table of "State Patterns" with the sentence above it and the paragraph below it, and "Flow 1"
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): "Design Paradigm" with its folder tree, AD-1 to AD-4, "The state of a game", and the first bullet of "Deferred"
- [deferred-work.md](../implementation-artifacts/deferred-work.md): the entry about a move that counts only for its game, player and turn

**Acceptance Criteria:**

1. **Given** Easy, Medium or Hard, **When** a whole session is played, **Then** the person has the solid discs and starts the first game, the computer starts the rematch, and the start goes on alternating, **And** every sentence, headline and score uses "You" and "Computer" as in the tables.
2. **Given** a board on which the computer can win with one move, **When** it is its turn at any level, **Then** it takes that move, **And** if there is none and the person could win with one move, it blocks that move.
3. **Given** a board on which several moves are rated equal, **When** the computer is asked many times, **Then** it does not always choose the same one, **And** a test can hand in the source of chance.
4. **Given** any level, **When** the computer's turn begins, **Then** its disc starts to fall between 500 and 1,000 ms later, **And** the search stops itself after 600 ms, whatever the board.
5. **Given** a worker that never answers, or one that fails, **When** 900 ms have passed, **Then** the store replaces the worker and plays the column of the shared function or a random open one, **And** the next turn works as usual.
6. **Given** an answer with an old game number or an old move number, **When** it arrives, **Then** nothing changes, **And** a worker that still owes an answer when its game ends is replaced.
7. **Given** the computer's turn, **When** a column is pressed, **Then** board, turn and status line stay the same and only an open question closes, **And** Leave, Restart and the question work while the computer thinks. If its disc ends the game while the question is open, the question goes away and the end shows as always.
8. **Given** the folder `src/computer/`, **When** its tests run, **Then** search and levels are pure functions that get board, player, level, time and chance as arguments, **And** the tests reach at least 80 percent of the rules and of this folder.
9. **Given** the three levels, **When** somebody wants to tune one, **Then** how deep it looks is one number in one place, Medium looks deeper than Easy and Hard deeper than Medium, **And** no text calls a level unbeatable.
10. **Given** `mount(element)`, **When** the game has started, **Then** its worker is already loaded and no other file is loaded later, **And** the function that `mount` returned ends the worker.

**Not in this story:** the benchmark on a phone and the tuning of the levels (story 1.7).

### Story 1.6: The page can go live

As the owner,
I want every push checked and packed into an image that goes out only when I allow it,
So that I can put the game on my server without a worry.

**Covers:** NFR-6, NFR-9, NFR-17, NFR-18, AD-6, AD-7, AD-14, AD-15

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): NFR-6, NFR-9
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-9 The page", the bullet about the proxy's log in "NFR-17 Privacy", and in "NFR-18 Release and operation" the bullets about the container, the credential that deploys, and replacing a version
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): "Design Paradigm" with both diagrams, AD-6, AD-7, AD-14, AD-15, the rows Caddy and Node.js in "Stack", and "What the owner has to do", steps 1 to 8
- [deferred-work.md](../implementation-artifacts/deferred-work.md): the entry about `README.md` and `AGENTS.md`

**Acceptance Criteria:**

1. **Given** the `Dockerfile`, **When** it is built, **Then** the image holds only Caddy, its settings and the built page, **And** every base image is pinned to a digest and npm runs no install scripts.
2. **Given** the built image, **When** a test asks it for the page, for a file and for an unknown path, **Then** every answer carries the four headers of AD-7 with `connect-src 'none'`, **And** the caching and the 404 are as AD-7 says, and Caddy writes no access log.
3. **Given** the same image, **When** a test reads its files, **Then** it finds no inline script, no inline style and no `data:` address, **And** a person who plays a game from it, also against the computer, sees no message about the policy in the browser's console.
4. **Given** the container rules of AD-15 and NFR-18 for the page, **When** the workflow starts the image once under all of them, **Then** the container gets healthy and serves the page, before the image is pushed.
5. **Given** a push to main, **When** the workflow runs, **Then** Biome, types, tests, 80 percent coverage of rules and computer, and `npm audit --omit=dev --audit-level=high` all have to pass before an image is pushed, **And** one run at a time goes on to the deploy.
6. **Given** the workflow file, **When** somebody reads it, **Then** it runs only for a push to main, its token may only read except in the job that pushes the image, **And** every action from others is pinned to a full commit id.
7. **Given** the variable `DEPLOY`, **When** it is not set, **Then** the image is pushed and nothing is deployed, **And** when it names `page`, a job with the secrets of the GitHub environment starts the deploy script with the image's name and digest.
8. **Given** the deploy script in `ops/`, **When** a test calls it, **Then** it refuses any name that is not this game's image and any digest of the wrong form, does nothing for the digest that already runs, and otherwise stops the old container before it starts the new one, **And** if the new one does not get healthy, it starts the old digest again and fails.
9. **Given** the compose file in `ops/`, **When** somebody reads it, **Then** the page's service and container have the name and the limits of the spine and publish no port, **And** what only the owner's server knows, such as the name of the proxy's network, is a setting without a value in this repository.
10. **Given** `ops/README.md`, **When** the owner follows it, **Then** it holds the steps 1 to 8 in order, each with what to do, where, and how to see that it worked, without any address, account or credential. For a step in the hub it names the setting and the check, gives Traefik's own option where there is one, and invents no file or command of the hub, **And** `AGENTS.md` says what to do when a run of the workflow fails.

**Not in this story:** the deploy itself, which follows when the owner has done the steps, and anything for the room server.

### Story 1.7: Check release 1

As a visitor,
I want a game that real people have tried on real devices,
So that it simply works when I open it.

**Covers:** FR-13, FR-14, NFR-2, NFR-3, NFR-4, NFR-6, NFR-7, NFR-8, NFR-9, SM-1, SM-2, UX-DR4, UX-DR30, UX-DR31

**Waits on the owner:** steps 1 to 8 of the spine's last section, one phone of the middle price range, three testers, and somebody who listens to one whole game with a screen reader. If nobody has time, the release stays live and the check stays open. Two pushes fall into this story: one after step 7, which makes the first release (an empty commit if nothing else waits), and one with the tuned levels before criterion 4. The session does not push: it stops there and says so.

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-1 to FR-5, FR-13, FR-14, NFR-2 to NFR-4, NFR-6 to NFR-9, "6. How we know that a release is good", and the first point of "7. Open for later steps"
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-9 The page", the first two bullets
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Accessibility Floor", "Responsive & Platform"
- [DESIGN.md](ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md): "Brand & Style", "Do's and Don'ts"
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-3, AD-7, and the first bullet of "Deferred"
- [deferred-work.md](../implementation-artifacts/deferred-work.md): the entry about `README.md` and `AGENTS.md`

**Acceptance Criteria:**

1. **Given** https://four.cuatro.dev, **When** the page is opened, **Then** it loads over TLS 1.2 or newer with the headers of AD-7, HTTP leads to HTTPS, **And** the browser's list of requests shows only the page's own files.
2. **Given** a phone of the middle price range, **When** a short benchmark runs on it, **Then** it shows how deep the search gets in its time, and the model is written down as the phone of FR-13, **And** the benchmark is not part of the page.
3. **Given** the numbers of the benchmark, **When** the levels are tuned with them, **Then** the longest wait in a whole game on that phone is at most 1 second at every level, **And** all tests of the computer still pass.
4. **Given** three testers, **When** they try the levels, **Then** at least two find Medium harder than Easy and Hard harder than Medium, and can win on Easy, **And** if not, the levels are changed and tried again.
5. **Given** the same testers, **When** each plays on a phone and on a computer, **Then** all start and finish a game without help.
6. **Given** Start, a running game and a finished one, **When** a free automated accessibility scan checks them, **Then** it finds no failure, **And** in one whole game with the keyboard and a screen reader, every move, turn and result is heard.
7. **Given** real phones, upright and sideways, **When** a person plays on them, **Then** nothing is cut off, **And** every point of the bullet "On a phone" holds.
8. **Given** Chrome 111, Firefox 114 and Safari 16.4, or the oldest versions that can be tried for free, **When** a game is played in each, **Then** it works to the end, **And** the report names any version that could not be tried.
9. **Given** `README.md`, **When** a portfolio visitor reads it, **Then** a short section explains the design choices, with a link to the game, the Node version and the commands, **And** the link to the old design is gone, and no text uses a name that NFR-7 rules out.
10. **Given** the results, **When** they are written into the story's own spec, **Then** they hold only numbers, yes or no, and device models, never a word about who the testers are, **And** a check that did not happen is marked as open.

**Not in this story:** new features. What the testers wish for goes into `deferred-work.md`.

## Epic 2: Play with a friend online

Two people play on two devices, and a lost connection does not end their game. This is release 2. It builds on the finished game of epic 1, and the offline modes stay as they are.

What holds for every story of this epic:

- One clean session builds one story. It reads the places under "Read first" whole. Where a story and one of these documents differ, the document wins, and the session says so in its report. What a story leaves to a later one, under "Not in this story", is no such difference.
- A story may leave online play unfinished, but never broken. At its end every check passes and every test runs, those of epic 1 too.
- A criterion that a machine can check gets a test. The others are looked at in a browser.
- What a story starts in the page, such as a timer, a listener or a connection, also ends when the function that `mount` returned is called (AD-4).
- The workflow runs only after a push, and a build session does not push. So it runs the workflow's commands on its own computer before the commit.
- Nothing goes live by accident: `DEPLOY` decides which images go out (AD-14), and `VITE_ONLINE` decides whether the page has online play (AD-5). `VITE_ONLINE` stays off for the live page until story 2.10, and `DEPLOY` stays `page` until the owner does step 13, after story 2.9.
- Tests that need time move a clock of their own. Nobody waits 5 minutes for a test.

### Story 2.1: The rules in Go

As a player,
I want the server to know exactly the same rules as the page,
So that both always agree on who has won.

**Covers:** NFR-10, NFR-14, NFR-18, AD-14

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): NFR-10, NFR-14, NFR-18
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-10 The server decides the game", the bullets about a missing column, a full column and the shared set of test boards, "NFR-14 Messages", the second bullet, "NFR-18 Release and operation", the first two bullets, and "4. Words, and how a game can end", the words Win and Draw
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): "Design Paradigm" with its folder tree, AD-14, the row `board` and the bullet Columns in "The state of a game", and the row Go in "Stack"
- The code: `src/utils/board.ts` with its tests, and `.github/workflows/ci.yml`

**Acceptance Criteria:**

1. **Given** the folder `server/`, **When** somebody reads it, **Then** it is a Go module with the Go version of the Stack, **And** `server/rules/` is pure: it gets a board, a player and a column, and says what comes out.
2. **Given** `shared/boards.json`, **When** somebody reads it, **Then** each example holds a board of 42 digits, the player, the column and the result: the board after the move or a refusal, and win, draw or neither, **And** the set holds every case that NFR-10 names, a full column, and a move that completes two lines.
3. **Given** that file, **When** the tests of the page and of the server run, **Then** both read it and pass, **And** both fail when somebody changes a result in it.
4. **Given** a column below 0, above 6 or already full, **When** either rule set gets it, **Then** it refuses the move, **And** the board stays the same.
5. **Given** a fuzz test, **When** it plays random columns on random boards, **Then** the Go rules never stop with an error of their own.
6. **Given** a push to main, **When** the workflow runs, **Then** it also runs `go vet`, the tests with the race detector, 80 percent coverage, a short fuzz run, `go mod verify` and `govulncheck`, **And** any of them that fails stops the run before an image is pushed.
7. **Given** the page, **When** its checks and its image are built again, **Then** all pass as before, **And** the image holds nothing from `server/` or `shared/`.

**Not in this story:** anything with a network, a room or a message, and an image for the server.

### Story 2.2: Rooms on the server

As a player,
I want a private room that only one friend can enter,
So that nobody else gets into our game.

**Covers:** FR-8, FR-15, FR-16, FR-17, FR-21, NFR-10, NFR-11, NFR-12, NFR-13, NFR-14, NFR-15, NFR-17, AD-6, AD-8, AD-9, AD-11

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-8, FR-15 to FR-17, FR-21, NFR-10 to NFR-15, NFR-17
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-10" to "NFR-15" and "NFR-17 Privacy", and "4. Words, and how a game can end": the words Leave, Room and Invitation, and the row "A player leaves (FR-21)" of the table
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): "Design Paradigm" with its folder tree, the last sentence of AD-6, AD-8, AD-9, AD-11, "The state of a game", "The messages (R2)" with the diagram, "Limits (R2)", and the rows for Go in "Stack"

**Acceptance Criteria:**

1. **Given** the room server, started with one command on the developer's computer, **When** a test client sends `create` and then `confirm`, **Then** it gets an `offer` and then a `state` with `you` 1, no turn, and an `invite` with a code and 10 minutes, **And** no room exists before the `confirm`.
2. **Given** an open invitation, **When** a second client sends `join` with the code and then `confirm`, **Then** both get the `state` of game 1 without a disc, in which player 2 has the turn, **And** when two clients confirm for the free seat at the same moment, exactly one gets it.
3. **Given** many new rooms, **When** a test looks at their codes, **Then** each has eight characters of the alphabet in "The state of a game" and comes from a cryptographic random source, **And** none is given out twice while its room is open.
4. **Given** a code that is unknown, expired, closed, full or of the wrong form, **When** a client joins with it, **Then** it always gets the same `refused` with `unavailable` and the connection ends, **And** it sees no board, seat or move.
5. **Given** a creator who waits, **When** 10 minutes pass without a `renew`, **Then** the room closes with `unused`, **And** each `renew` before that sets `left` back to 10 minutes.
6. **Given** a seat, **When** its player sends `leave`, **Then** a waiting room is simply gone, and in a running game both players get a `state` with `abandoned`, `left`, the point for the other player and `closed`, **And** both connections end and the code opens nothing any more.
7. **Given** `shared/messages.json` with good and bad examples of every message in both directions, **When** the server's tests read it, **Then** every good one is understood and every wrong form of AD-8 and NFR-14 closes the connection, or gets `refused` where AD-8 says so, a first message with another `v` gets `refused` with `version`, **And** a fuzz test with random input never stops the server.
8. **Given** a message of the right form at the wrong moment, **When** it arrives, **Then** the client gets the unchanged `state`, as for `sync`, **And** before a successful `confirm` anything but the first message, `confirm` and `alive` closes the connection, as a missing `confirm` does after 10 seconds.
9. **Given** one room, **When** messages and timers hit it at the same moment under the race detector, **Then** they pass one by one through the one function of AD-11, due times first, **And** a client that stops reading is cut off by the limits for waiting messages, without delay for anyone else.
10. **Given** the connection of a seat, **When** it ends without `leave`, **Then** the room closes at once with `away`, and the other player gets the point if a game is running, **And** the server holds tokens only as hashes, compresses no message, keeps rooms in memory only and answers every path except `/play` with 404.

**Not in this story:** what `move`, `more` and `rematch` do (story 2.4): until then they count as sent at the wrong moment. `clock` counts down, but nothing happens at zero (2.4). Seats are not held yet, and `return` gets `unavailable` (2.6). The server does not send `alive` yet (2.6), but accepts it from the page. The checks of AD-12, `/health` and the log are story 2.8, so this server writes no log line.

### Story 2.3: Create a room and invite a friend

As a player,
I want to create a room and send my friend a link,
So that we meet at the same board with one tap each.

**Covers:** FR-4, FR-8, FR-15, FR-16, FR-17, FR-18, FR-20, FR-21, FR-23, NFR-2, NFR-5, NFR-9, NFR-11, NFR-14, NFR-17, AD-1, AD-4, AD-5, AD-8, AD-9, AD-10, AD-12, UX-DR7, UX-DR8, UX-DR10, UX-DR11, UX-DR12, UX-DR18, UX-DR20, UX-DR21, UX-DR24, UX-DR26, UX-DR27, UX-DR28, UX-DR30

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-4, FR-8, FR-15 to FR-18, NFR-5, NFR-9, NFR-11, NFR-14, NFR-17
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-9 The page", "NFR-11 Rooms and invitations", the last bullet, "NFR-14 Messages", the last bullet, "NFR-17 Privacy", the first bullet, and "4. Words, and how a game can end": the words Leave, Room and Invitation
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Information Architecture", "Voice and Tone", both tables of "Component Patterns", "Interaction Primitives", "Accessibility Floor", and in "State Patterns" the sentence above the first table, the table "R2, on Start", the rows Waiting, Copy link, Share, One minute left for the invitation, The second player joins and both rows "The room closes" of the table "R2, on Game", and the bullets "A creator who waits" and "A closed room"
- [DESIGN.md](ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md): "Typography", "Layout & Spacing", and in "Components" the rows Mode group, Button, Mode label, Action row, Room code and Code field
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): "Design Paradigm" with its folder tree and its last paragraph, AD-1, AD-4, AD-5, AD-8, AD-9, the first sentence of AD-10, in AD-12 the two sentences about the player's address, "The state of a game", "The messages (R2)"

**Skills and guides:** `frontend-design` for the new parts of both screens, `apple-design` for type, press and focus, `mobile-native` for the code field and the phone's keyboard. From `.claude/skills/modern-web-guidance/guides/`: `forms/forms` (its parts on labels, input hints and styling), `accessibility/accessibility` (names, live regions, forms).

**Acceptance Criteria:**

1. **Given** a build without `VITE_ONLINE`, **When** it is opened and searched, **Then** Start has no Online group and the build holds no connection, **And** the workflow builds both ways and checks this, while the page's image is still built without it.
2. **Given** `npm run dev` with `VITE_ONLINE` and the room server on the same computer, **When** the page opens a connection to `/play`, **Then** Vite passes it on and adds the header `CF-Connecting-IP` with a made-up address (AD-12), only `src/online/` touches the connection and the page's address, and the store is handed its function for sending, **And** the page answers every `alive` at once from its message handler.
3. **Given** Start, **When** the player uses the Online group, **Then** it stands as part 4 of "Information Architecture" says, the code field takes small letters, spaces and a pasted link, Enter works like Join, **And** Join without a code says "Type the code from your friend first."
4. **Given** Create a room, **When** it is pressed, **Then** "Creating a room." shows and no other press on Start counts, and with the first `state` Game opens with the room code in the place of the score, "Waiting for Friend", the time until which the invitation is open, Copy link, Share where the browser has it, and Leave, **And** Leave goes to Start at once.
5. **Given** a creator who waits, **When** Copy link or Share is pressed, **Then** the page sends `renew`, the time in the action row moves on and the sentence is the one of the table, also when the browser refuses, **And** the link is the page's own address with "#" and the code, so on the live page the one of "The state of a game".
6. **Given** an invitation link, **When** it is opened, **Then** "Your invitation" stands first and nothing is sent to the server, **And** after Join both pages show the same empty board with the same shapes, "You joined." on one and "Friend joined." on the other, the turn is that of the player who joined, and the code has left the address.
7. **Given** a server that does not answer within 5 seconds, is full, refuses the join, or speaks a newer version, **When** Create a room or Join is pressed, **Then** the message of the table "R2, on Start" stands in the group of that button and is read out, all choices work again, **And** a join that was given up closes its connection and sends no `confirm`.
8. **Given** `shared/messages.json`, **When** the page's tests read it, **Then** every good message of the server is understood, **And** a bad one changes nothing on the screen.
9. **Given** a creator who waits, **When** the last minute of the invitation begins, by the page's own count from `left` in the last `state`, **Then** the status line shows the sentence and headline of the table, **And** a press on Copy link or Share ends the warning.
10. **Given** a room that the server closes, for any reason of the two rows "The room closes", **When** the `state` arrives, **Then** the status line shows the sentence and headline for it, and the action row says "The room is closed." and offers only New game, **And** when a connection ends without a `closed`, Start opens with "This room is not available. Check the code, or create a new room and send your friend the link." first and in focus.

**Not in this story:** moves, the clock and Leave in a running online game (story 2.5), where the action row stays empty: until then a press on a column or on Rematch does nothing in an online game. Coming back to a seat (2.7): until then the page keeps the token only in its memory, and a reload opens Start. Counting a silent connection as lost comes with 2.7, because the server sends `alive` only from 2.6 on: until then only a connection that really ends counts.

### Story 2.4: A whole game on the server

As a player,
I want the server to run the whole game by its own rules and its own clock,
So that the game is fair, whatever a page sends.

**Covers:** FR-6, FR-7, FR-8, FR-19, FR-21, FR-22, FR-23, NFR-10, NFR-14, NFR-15, AD-8, AD-11

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-6 to FR-8, FR-19, FR-21 to FR-23, NFR-10, NFR-14, NFR-15
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-10 The server decides the game", "NFR-14 Messages", the third bullet, "NFR-15 Timeouts and cleanup", the bullets about the clock, finished rooms, released connections and shutdown, and "4. Words, and how a game can end" with the whole table
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-8, AD-11, "The state of a game", "The messages (R2)", and the rows Move, Age of a room and Shutdown in "Limits (R2)"
- [deferred-work.md](../implementation-artifacts/deferred-work.md): the entry about a move that counts only for its game, player and turn

**Acceptance Criteria:**

1. **Given** a running game, **When** the player whose turn it is sends a `move` with the current numbers, **Then** both get one `state` with the disc, the next number, the other turn and a fresh clock of 5 minutes, **And** a win or a draw sets result, point and score by the server's own rules, and the room stays open.
2. **Given** a `move` by the other player, before the second player joined, with old numbers, into a full column, after the end or sent twice, **When** it arrives, **Then** the sender gets the unchanged `state`, **And** a message that carries a board, a winner or a score closes the connection.
3. **Given** two moves for the same turn, **When** they arrive at the same moment under the race detector, **Then** exactly one counts.
4. **Given** a turn, **When** 5 minutes pass, **Then** the game ends as `abandoned` with `time`, the other player gets the point and the room stays open, **And** a move that arrives after that time never counts, also when the timer has not yet run.
5. **Given** the last minute of a turn, **When** its player sends `more`, **Then** the clock is back at 5 minutes and `more` is one higher, up to ten times in one move, **And** an earlier or an eleventh one, or one from the other player, changes nothing.
6. **Given** a finished game, **When** one player sends `rematch`, **Then** both see who asked, a second one from the same player changes nothing, **And** the next game begins when both have asked, with the score so far and the other player as starter, also after a draw or a clock that ran out.
7. **Given** a finished game, **When** a player leaves, **Then** the other one gets a `state` with `closed` and `left`, **And** the score does not change.
8. **Given** several rooms, **When** the server is told to stop, **Then** every room closes with `restart`, running games end as `abandoned` without a point, **And** the server exits within 10 seconds.
9. **Given** a failure inside one room, **When** a test sets it off, **Then** this room closes with `fault` and nobody gets a point, while the other rooms play on, **And** a failure outside a room ends only its connection.
10. **Given** a room that is 24 hours old, **When** no game runs in it, **Then** it closes with `age`, also while the creator waits, but never during a game, **And** after 1,000 connects and disconnects the counts of connections, rooms and running tasks are back where they started.

**Not in this story:** anything in the page. Held seats (story 2.6): a connection that ends still closes the room at once. Log lines (story 2.8).

### Story 2.5: A whole game online

As a player,
I want to play whole games against my friend, with a clock and a rematch,
So that it feels as if we sat at the same screen.

**Covers:** FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-18, FR-19, FR-21, FR-22, NFR-2, NFR-9, NFR-10, AD-1, AD-2, AD-5, AD-10, UX-DR4, UX-DR12, UX-DR14, UX-DR18, UX-DR19, UX-DR22, UX-DR23, UX-DR25, UX-DR27, UX-DR28, UX-DR29, UX-DR31

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-2 to FR-9, FR-18, FR-19, FR-21, FR-22, NFR-9, NFR-10
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-9 The page", the third and fourth bullet, and "4. Words, and how a game can end" with the whole table
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): both tables of "Component Patterns" and the paragraph "The question", "One Move", "Interaction Primitives", "Accessibility Floor", the bullet "On a phone" in "Responsive & Platform", and in "State Patterns" the first table with the sentence above it, the rows One minute left (FR-19), More time, Time is up, both rows "The room closes" and Rematch of the table "R2, on Game", and the bullets "A closed room" and "More time"
- [DESIGN.md](ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md): "Layout & Spacing", the bullet "The board never moves", and in "Components" the rows Mode label, Status line, Action row and Clock, and the paragraph "Motion"
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-1, AD-2, AD-5, AD-8, the fourth sentence of AD-10, "The state of a game", "The messages (R2)"
- [deferred-work.md](../implementation-artifacts/deferred-work.md): the entry about a move that counts only for its game, player and turn

**Skills and guides:** `animate` for the fall, `apple-design` for type, press and focus, `mobile-native` for touch and the browser's back. From `.claude/skills/modern-web-guidance/guides/`: `ui-behaviors/motion` (its part on reduced motion), `accessibility/accessibility` (keyboard and focus, live regions).

**Acceptance Criteria:**

1. **Given** the player's turn, **When** a column is pressed, **Then** the page sends one `move`, the column keeps its line and no disc shows, and another press on a column does nothing, **And** the disc falls on both pages when the server's `state` with this move arrives.
2. **Given** a `state` of the same game with exactly one more move, **When** it arrives, **Then** the disc falls and lands as in every mode, **And** any other `state` replaces the match at once, except during a fall, when it waits for the landing, in order. A connection that ends after a waiting `state` with `closed` is no loss.
3. **Given** a running or finished game, **When** something from the first table of "State Patterns" happens, **Then** the status line names the players "You" and "Friend" as the table says, the score is the server's, **And** the action row says who starts the rematch.
4. **Given** a running game, **When** time passes, **Then** both pages always show the time left of the player whose turn it is, taken from the last `state`, named "Time left" and never read out by itself, **And** it shows nothing when no game runs.
5. **Given** the last minute of the player's own turn, **When** it begins, **Then** the sentence of the table shows, an open question goes away and More time stands in the first place, **And** a press on it gives both players their sentence, and after ten times there is no More time any more.
6. **Given** a clock that runs out, **When** the `state` arrives, **Then** each player reads the right sentence with "Game ended", **And** Rematch and New game are offered.
7. **Given** a running game, **When** Leave is pressed, **Then** the question is "End this game? Friend gets the point.", and End game leads to "You left. Friend gets the point." and a closed room, while the friend reads "Friend left. You get the point.", **And** New game after the end goes to Start at once and closes the room, and the friend reads "Friend left." and "Room closed" with New game as the only button.
8. **Given** a running online game, **When** the browser's back is pressed, **Then** the same question opens and a second press on back lets the browser go back, **And** at any other time, and in the offline modes, back does not ask. When the game ends while the question is open, the question goes away and the end shows as always.
9. **Given** a finished game with both players in the room, **When** Rematch is pressed, **Then** both read their sentence, the button stays and a second press repeats the sentence, **And** when both have asked, the next game begins on both pages with the other player as starter.
10. **Given** two browsers on one computer, **When** a whole game with a rematch is played, one side with the keyboard alone, **Then** the board never moves, not even under the longest sentence, every message is read out once, **And** the page asks the browser to keep the screen on while the game runs, where it can.

**Not in this story:** a lost connection (story 2.7). Until then it leads to Start, as the page already does.

### Story 2.6: The server holds a seat

As a player,
I want my seat to wait for me when my connection breaks,
So that a tunnel does not cost me the game.

**Covers:** FR-16, FR-17, FR-20, FR-21, NFR-10, NFR-11, NFR-12, NFR-15, AD-8, AD-9, AD-10, AD-11

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-16, FR-17, FR-20, FR-21, NFR-12, NFR-15
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-12 Coming back to a seat", "NFR-15 Timeouts and cleanup", and "4. Words, and how a game can end": the words Leave and Room, and the row "A player does not come back" of the table
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-8 to AD-11, "The state of a game", "The messages (R2)" with the diagram, and the rows Sign of life and Move, seat, invitation in "Limits (R2)"

**Acceptance Criteria:**

1. **Given** a running game, **When** the connection of a seat ends without `leave`, **Then** the room stays open, where until now it closed at once, and the other player gets a `state` with `away`, **And** the clock of the move keeps running and the player who is there can still move.
2. **Given** a held seat, **When** its token comes in a `return` and the client answers the `offer` with `confirm`, **Then** the client gets the `state` of the whole game and the other player one without `away`, **And** the old connection ends if it was still open.
3. **Given** a held seat, **When** 5 minutes pass, **Then** the room closes with `away`, the other player gets the point if a game was running, **And** a later `return` gets the same `unavailable` as any failed join. When the player who is there leaves meanwhile, the room closes at once with `left`, and the player who is away gets the point if a game was running.
4. **Given** a creator who waits, **When** the connection is lost, **Then** the seat is held for as long as the invitation is open, **And** if a friend joins meanwhile, the game begins, the friend's `state` has `away`, and the creator's 5 minutes start at that moment.
5. **Given** a return whose answer was lost, **When** the client tries again with its old token or with a token that still waits for its `confirm`, **Then** it gets back in, **And** once a new token is used, all others of this seat stop working, and a seat remembers at most four unused ones.
6. **Given** a taken or held seat, **When** somebody sends only the room code, or a wrong token, **Then** the answer is `unavailable`, **And** every token has at least 128 bits from a cryptographic random source and is kept only as a hash.
7. **Given** an open connection, **When** it stands still, **Then** the server sends `alive` every 10 seconds, **And** it counts a connection without any message for 20 seconds as lost and closes it.
8. **Given** a connection that no longer holds its seat, **When** it still sends something or ends, **Then** nothing in the room changes.
9. **Given** two players who are both away, or one whose clock runs out meanwhile, **When** the times pass, **Then** what is due first happens first: the clock ends the game and leaves the room open, the end of a held seat closes it.
10. **Given** a return, a move and a timer at the same moment, **When** a test runs them under the race detector, **Then** the room is in one of the allowed states, **And** after 1,000 losses and returns the counts are back where they started.

**Not in this story:** the page's side of coming back (story 2.7). The page of today answers `alive` and still goes to Start when its connection ends.

### Story 2.7: Come back to a seat

As a player whose connection broke,
I want the page to bring me back to the same game by itself,
So that my friend and I can simply play on.

**Covers:** FR-2, FR-16, FR-17, FR-19, FR-20, FR-21, NFR-2, NFR-9, NFR-12, AD-1, AD-2, AD-5, AD-9, AD-10, UX-DR8, UX-DR12, UX-DR18, UX-DR22, UX-DR23, UX-DR26, UX-DR27, UX-DR28

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): UJ-2, FR-2, FR-16, FR-17, FR-19 to FR-21, NFR-9, NFR-12
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-12 Coming back to a seat", and "4. Words, and how a game can end": the words Leave, Session and Room
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Information Architecture", the row Mode label and the table of the action row in "Component Patterns", the paragraph "The question", the last paragraph of "One Move", "Interaction Primitives", "Flow 2", and in "State Patterns" the sentence above the first table and the paragraph below it, the table "R2, on Start", the rows Waiting for the second player, One minute left for the invitation, The second player joins, One minute left (FR-19), A connection is lost, Back in time and "The room closes during a game" of the table "R2, on Game", and all five bullets
- [DESIGN.md](ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md): "Components", the rows Mode label and Action row
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-1, AD-2, AD-5, AD-8, AD-9, AD-10, "The state of a game", "The messages (R2)"

**Skills and guides:** `mobile-native` for a page that sleeps and wakes, `apple-design` for focus. From `.claude/skills/modern-web-guidance/guides/`: `accessibility/accessibility` (keyboard and focus, live regions).

**Acceptance Criteria:**

1. **Given** a seat, **When** the page stores what it needs to come back, **Then** token and last `state` stand only in session storage, before the first `state` as AD-9 says, **And** they are gone when the page is refused, the room closes or the player leaves, and never stand in local storage, an address or a log.
2. **Given** a held seat, **When** the tab is reloaded, **Then** Game opens at once with an empty board, "Coming back" and the label "No connection", and with the next `state` the whole game is there, **And** a new tab opens Start, and a stored token goes before a code in the address.
3. **Given** an open connection, **When** it ends without a `closed`, the server is silent for 20 seconds, or a message other than `alive` has no answer for 5, **Then** the page closes it and shows the row "A connection is lost" (until now the first case led to Start, and that test changes), also with the words for a creator who waits, **And** the line around a pressed column goes, and that move is never sent again.
4. **Given** a lost connection, **When** the page tries to come back, **Then** it waits a random time of up to 1 second, doubles that limit after each failure up to 15 seconds and counts a try without an `offer` after 5 seconds as failed, **And** it stops when it is refused or the time of the seat is over.
5. **Given** a return in time, **When** the `state` arrives, **Then** the page says "You are back." and what happened last in the game. In the last minute, of a move or of the invitation, it says only the sentence of that row, and a creator who still waits reads only "You are back." with the headline of the waiting room, **And** a second loss right after the return works the same way.
6. **Given** a lost connection, **When** the player presses a column, **Then** nothing happens, and the only button is Leave, or New game after the end, **And** Leave asks while a game runs, works at once without the server with "You left. Friend gets the point.", also when the server does not answer it within 5 seconds, and leads a creator who waits to Start.
7. **Given** a return that is refused or comes too late, **When** the page gives up, **Then** Start opens with "This room is not available. Check the code, or create a new room and send your friend the link." first and in focus, **And** a page older than the server says so with the sentence of the table.
8. **Given** a friend who loses the connection and comes back, **When** the `state` arrives, **Then** the player reads both sentences of the table with the turn or the result, and the label "Friend away" as long as it lasts, **And** a player who joins while the creator is away reads the sentence for that.
9. **Given** a phone that sleeps or shows another app, **When** the page wakes up, **Then** it sends `sync` first and takes the clock from the answer, **And** it reports a loss only if that fails.
10. **Given** two browsers and the room server on one computer, **When** Flow 2 is played with a connection that is cut for a minute in the middle, **Then** both play on with the same board to the end, **And** a connection that ends after a `closed` is never shown as a loss.

**Not in this story:** any change to the server or to the messages.

### Story 2.8: Who gets in, and how much

As a player,
I want the server to admit only the game's own page and to keep every use within limits,
So that my game goes on whatever others do.

**Covers:** FR-15, FR-17, FR-20, NFR-11, NFR-13, NFR-15, NFR-16, NFR-17, NFR-18, AD-6, AD-8, AD-9, AD-12, AD-13

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): FR-15, FR-17, NFR-11, NFR-13, NFR-15 to NFR-18
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-11 Rooms and invitations", the bullet about failed joins, "NFR-13 Limits", "NFR-15 Timeouts and cleanup", the first two bullets, "NFR-16 Who may connect", "NFR-17 Privacy", and the bullet about secrets and configuration in "NFR-18 Release and operation"
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): the last paragraph of "Design Paradigm", AD-6, AD-8, AD-9, AD-12, AD-13, "Limits (R2)"

**Acceptance Criteria:**

1. **Given** a request for a game connection, **When** its origin is another site, a look-alike host, "http" instead of "https", "null" or missing, **Then** it is refused before the connection opens, **And** the server checks path, origin, address and connection limits in this order.
2. **Given** the address of a player, **When** the server needs it, **Then** it takes it from the header of AD-12 and only from a peer in the configured network of the proxy, and refuses the connection without it, **And** it counts IPv6 by the /64 network.
3. **Given** the settings, **When** the allowed origin or the proxy's network is missing or not valid, **Then** the server does not start, **And** every row of "Limits (R2)" that the server applies is a setting with the default of the table and has a test, no setting turns a check off, none is a secret, and the one command for the developer's computer still works, also for the page in `npm run dev`.
4. **Given** the limits for connections, in total and for each address, **When** one is reached, **Then** new connections are refused and running games go on, **And** a `return` with a good token still finds a place in the reserve, which closes a connection that sends nothing within 3 seconds and answers `create` with `full` and `join` with `unavailable`. When the reserve is full too, a connection is refused before it opens.
5. **Given** the limits for rooms, **When** one is reached at the `confirm` of a `create`, **Then** the answer is `full`, **And** over the limit for failed joins, `join` gets `unavailable` like any failed join.
6. **Given** a connection, **When** it sends a message over 1 KiB, also in fragments, or messages or control frames faster than their limits, **Then** it is closed, **And** a request that sends its headers too slowly or with more than 8 KiB is cut off.
7. **Given** more addresses than the memory for counting holds, **When** a new one comes, **Then** the quietest is forgotten first, never one with an open connection or room, **And** each is forgotten after 10 quiet minutes.
8. **Given** a scripted game with errors, a caught failure and refused requests, **When** a test searches all output of the server, at every level, **Then** it finds no address, room code, token or content of a message, **And** every line comes from the one log function of AD-13, and what was refused before a connection opened is one line of counts in a minute.
9. **Given** `/health`, **When** it is asked, **Then** it answers 200 with an empty body, or 503 for 15 minutes after the alert for failed joins, **And** the alert counts only codes that were looked up.
10. **Given** any other path, **When** it is asked, **Then** the answer is 404, **And** no answer sets a cookie or carries a permissive cross-origin header.

**Not in this story:** the proxy, the networks and the image (story 2.9).

### Story 2.9: The server can go live

As the owner,
I want the room server packed, checked and started by the same workflow as the page,
So that I can put it live in a few steps, and a change of the page ends no game.

**Covers:** NFR-13, NFR-15, NFR-16, NFR-17, NFR-18, AD-6, AD-13, AD-14, AD-15

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): NFR-13, NFR-15, NFR-16, NFR-18
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-13 Limits", the bullet about the trusted proxy, "NFR-15 Timeouts and cleanup", the last bullet, "NFR-16 Who may connect", the second bullet, "NFR-17 Privacy", the bullet about the proxy's log, "NFR-18 Release and operation"
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): the diagram in "Design Paradigm", AD-6, AD-13, AD-14, AD-15, the row Shutdown in "Limits (R2)", the rows for Go in "Stack", and "What the owner has to do", steps 9 to 14
- The code: `ops/`, `Dockerfile` and `.github/workflows/ci.yml`, which do the same for the page

**Acceptance Criteria:**

1. **Given** `server/Dockerfile`, **When** it is built, **Then** the image holds only what the room server needs, runs without root, **And** the Go version is the one of `go.mod` and every base image is pinned to a digest.
2. **Given** the container rules of AD-15 and NFR-18 for the room server, **When** the workflow starts the image once under all of them, **Then** it gets healthy and a test client creates and joins a room in it, **And** its own health check accepts 200 and 503. Only then is the image pushed, because one whose name is already in the registry is not started again (criterion 4).
3. **Given** a running container with a room, **When** it is stopped, **Then** the players are told and it is gone within the 15 seconds of the compose file.
4. **Given** a push that changes nothing in `server/`, **When** the workflow runs, **Then** it builds no new image of the room server, because the image is named after the git hash of that folder, **And** the running container is left alone.
5. **Given** a known vulnerability in code that the server calls, a data race or a changed module checksum, **When** the workflow finds it, **Then** no image is pushed and nothing is deployed.
6. **Given** `DEPLOY` with `page rooms`, **When** the workflow deploys, **Then** the room server goes before the page, one after the other, also when an earlier push built its image: the workflow then takes the digest from the registry, **And** with `page` alone the room server's image is pushed but not deployed.
7. **Given** the deploy script, **When** a test calls it for either image, **Then** it accepts exactly the two names of this game and leaves the other container alone, stops the old one before it starts the new one, **And** goes back to the old digest and fails if the new one does not get healthy. The call for the page stays exactly as in release 1, because the owner replaces the script only at step 12.
8. **Given** the compose file, **When** somebody reads it, **Then** the room server has the name and the limits of the spine, publishes no port and joins only a network of its own without a way out, **And** its settings are the allowed origin, the proxy's network and the limits, and no secret.
9. **Given** `ops/README.md`, **When** the owner follows it, **Then** it also holds the steps 9 to 14 in order, each with what to do, where, and how to see that it worked, over IPv4 and IPv6 where step 11 asks for it, **And** it holds no address, account or credential. For a step in the hub it names the setting and the check, gives Traefik's own option where there is one, and invents no file or command of the hub.

**Not in this story:** the switch for online play. The page's image is still built without it.

### Story 2.10: Switch online play on

As a visitor,
I want to play with a friend at the real address,
So that we need nothing but a link.

**Covers:** FR-15, FR-16, FR-20, NFR-2, NFR-6, NFR-8, NFR-9, NFR-16, AD-5, AD-7, AD-10, AD-14, SM-1, SM-2, UX-DR30, UX-DR31

**Waits on the owner:** steps 9 to 13 of the spine's last section, two phones, three testers, two at a time, and somebody who listens to one whole online game with a screen reader. Step 14 is this story. If nobody has time, the release stays live and the check stays open. Two pushes fall into this story: one after step 13 and before the switch, which puts the room server live (an empty commit if nothing else waits), and one with the switch before criterion 3. The session does not push: it stops there and says so.

**Read first:**

- [prd.md](prds/prd-connect-four-react-2026-12-31/prd.md): UJ-2, FR-1 to FR-5, NFR-2, NFR-6, NFR-8, NFR-9, NFR-16, "6. How we know that a release is good", and the second point of "7. Open for later steps"
- [addendum.md](prds/prd-connect-four-react-2026-12-31/addendum.md): "NFR-9 The page", "NFR-16 Who may connect", the second bullet, and in "2. Technical choices" the paragraph "To test before release 2"
- [EXPERIENCE.md](ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md): "Accessibility Floor", the bullet "On a phone" in "Responsive & Platform", "Flow 2"
- [ARCHITECTURE-SPINE.md](architecture/architecture-connect-four-react-2026-12-31/ARCHITECTURE-SPINE.md): AD-5, AD-7, AD-10, AD-14, and "What the owner has to do", steps 9 to 14

**Acceptance Criteria:**

1. **Given** the live address, **When** `/health` is asked, **Then** it answers 200, **And** the owner has seen that a request straight to the server gets no answer.
2. **Given** one commit, **When** it switches `VITE_ONLINE` on for the page's image and changes `connect-src` to `wss://four.cuatro.dev`, **Then** the test of the image expects the new policy, **And** the build without online play is still built and checked.
3. **Given** the live page after that commit, **When** two devices create, join and play, **Then** the browser's list of requests shows only the page's own files and one encrypted connection to the game's address.
4. **Given** a waiting room at the live address, **When** nobody touches it for nine minutes, **Then** it still has its connection, **And** if it has lost it, the commit is reverted and the story says so.
5. **Given** two phones, **When** one is locked for a minute, loses its network for a minute, and is reloaded, **Then** its player is back at the same board each time.
6. **Given** three testers, two at a time, **When** each plays online on a phone and on a computer, **Then** all start and finish a game without help.
7. **Given** Start with an invitation, a waiting room, a running and a finished online game, **When** a free automated accessibility scan checks them, **Then** it finds no failure, **And** in one whole online game with the keyboard and a screen reader, every message is heard.
8. **Given** a push that changes only the page, **When** it goes live during an online game, **Then** the game goes on.
9. **Given** `README.md`, **When** a portfolio visitor reads it, **Then** the section on the design choices also covers online play, **And** the results in the story's own spec hold only numbers, yes or no, and device models, never a word about who the testers are.

**Not in this story:** new features. What the testers wish for goes into `deferred-work.md`.

## The old GitHub issues

Nine open issues have titles only. Each gets one sentence and the numbers of its stories. No new issues.

| Issue | Becomes |
|---|---|
| 9, game controls and game screen | 1.2, 1.3 and 1.4 |
| 10, win overlay and end screen | 1.3 and 1.4. The result shows on the game screen, without an overlay |
| 11, animations with GSAP | 1.3, with the browser's own animation |
| 12, the search of the computer | 1.5 |
| 13, worker for the computer | 1.5 |
| 14, Go server | 2.1, 2.2, 2.4, 2.6, 2.8 and 2.9 |
| 15, online rooms in the page | 2.3, 2.5 and 2.7 |
| 16, mode selector with the whole flow | Closed: 1.2 and 1.3 cover it |
| 17, responsive layout and accessibility | Part of every screen, with the last checks in 1.7 and 2.10 |
