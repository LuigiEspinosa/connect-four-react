# Reconcile: the UX documents with the PRD and the inputs of this step

**Verdict.** DESIGN.md and EXPERIENCE.md cover the PRD, change none of the ten confirmed defaults, and show the right end, point, rematch and starter for all nine endings in the addendum. One hint on Start is wrong, five passages in EXPERIENCE.md leave a gap that a builder would have to guess, and the rest is small.

## Findings

| # | Severity | Place in EXPERIENCE.md | What is wrong | Shortest fix |
|---|---|---|---|---|
| 1 | high | Information Architecture, Online | "Your friend starts." also stands above the code field, but a player who types a code is the one who starts (FR-16) | "Whoever joins starts, with the rings." |
| 2 | medium | One Move, last paragraph | A press after the end writes "The game is over." over the reason and the point (FR-6). A move one moment too late is enough | Cut it |
| 3 | medium | "Without a connection" | "A press does nothing" covers Leave too, but a player may leave at any time (FR-9, FR-21) | "A press on a column does nothing" |
| 4 | medium | Rows "A connection is lost", "Back in time" | They know only a running game. A player who comes back is not told that the clock ended it meanwhile (FR-6) | Headline "the turn or the result". Add "You are back. Your time ran out. Friend gets the point." |
| 5 | medium | "A creator who waits" | Not said: what a column does (Tab passes seven before Copy link) and where Leave leads. "The sentence ends with" can be read as an addition to "Your seat is held for 5 minutes.", which is wrong here (FR-16) | Leave goes to Start. Columns do nothing and leave the Tab order. The sentence is "You lost the connection. The invitation stays open." |
| 6 | medium | Messages on Start | After a failed return, no group "was pressed". Below Online, the last group, no "other choices" stand | Add "or in Online after a failed return", and write "All other choices stay" |
| 7 | medium | Length | 4.3 printed pages instead of about three (DESIGN.md: 2.7) | Said elsewhere, so it can go: the Do and Don't table, both "If it goes wrong", the bullets on Tab order and clock in Accessibility Floor. Saves 0.3 pages |

Low:

- **Left, offline:** at one screen, "You left." does not fit FR-18. Add "The game was left. Nobody gets a point."
- **Win:** R2 "Friend wins" is missing.
- **"Sending your move.":** nothing asks for it, and read out it is a second message for one move. Cut it.
- **"The room closes between games":** write "while no game runs", so that it covers a creator who waits (NFR-15).
- **Focus:** write "When the button with the focus goes away". Some go away without a press.
- **DESIGN.md, Typography:** say that the names beside the score stand in capitals, as in the pictures. Those names and `name-small` change by two steps, not one: name `--t-2xs` and `--t-xl`.
- **DESIGN.md, "The board never moves":** at 320px wide, a draw can move it by 23px. NFR-3 allows that. Add "from 360px on".

**No finding:** apart from the above, the traps, the points to work out and the UX list of the product lens review are answered, and nothing was dropped. At six window sizes, down to 360 by 530px and 640 by 280px, every message fits and the board stays still, in both releases. The contrasts are right. The pictures match, except for Typography.

**Added by the UX, all harmless, no real extra scope:** the rule of the game in one sentence, room codes without look-alike characters (tell the architecture step), two error messages, touch details, high contrast mode.

## PRD coverage

| PRD id | Where in EXPERIENCE.md | Ok? |
|---|---|---|
| FR-1, FR-2, FR-5, FR-13 | One Move, Column button | ok. FR-2 while waiting: 5 |
| FR-3, FR-4, FR-18 | Status line, Disc, Score, Voice and Tone | ok. FR-18: one low point |
| FR-6, FR-7, FR-8 | State Patterns, hints on Start | FR-7 ok. FR-6 not fully: 2, 4. FR-8 in one hint: 1 |
| FR-9, FR-21 | The question, rows "The room closes" | not fully: 3 |
| FR-10 to FR-12, FR-14, FR-24 | Start (FR-12 has nothing to show) | ok |
| FR-15, FR-16, FR-17 | Start and its messages, "A creator who waits" | FR-15 ok. FR-16 no: 1, 5. FR-17 not fully: 6 |
| FR-19, FR-20, FR-22, FR-23 | State Patterns, "R2, on Game" | ok. FR-20 not fully: 4 |
| NFR-1 to NFR-7, NFR-9 to NFR-15, NFR-17 | Foundation, Start, State Patterns, Interaction Primitives, Accessibility Floor, Responsive & Platform | ok. NFR-15: one low point |
| NFR-8, NFR-16, NFR-18 | Nothing to show on the page | not needed |

## Points about the PRD

- **FR-19:** "More time" adds to it (known), and to NFR-15 in the addendum, where a game ends when a player does not move within the 5 minutes.
- **FR-17:** "for any reason" includes a page that cannot reach the server. That player asks for a new room for nothing. FR-15 has words for this case, a join has none.
- **NFR-13:** new rooms are also limited for each address, but only the total has a reply. EXPERIENCE.md has none either.
- **FR-16, NFR-2:** section 7 asks only about the clock. The 10 minutes of an invitation are a time limit too, and WCAG 2.2.1, read strictly, wants a way to extend them. The harm is small.
- **FR-8:** "after every game" contradicts FR-7 for a game that was left or restarted. EXPERIENCE.md has it right.
- **FR-2, FR-9:** FR-2 does not name a press while a room waits or a connection is lost (3, 5). "Go back from setup" in FR-9 has lost its meaning, because Start is one step.
