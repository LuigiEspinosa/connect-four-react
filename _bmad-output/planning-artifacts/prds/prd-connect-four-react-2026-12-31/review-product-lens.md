# Product lens review: Find Four PRD

> This is about the first draft of 2026-12-31. The findings were answered afterwards, so section numbers and quotes can differ from the final prd.md and addendum.md.

2026-12-31, [prd.md](prd.md) only. The addendum was not read and may already answer a detail.

## Verdict

Go, once findings 1 to 3 have an answer. The PRD says who plays and what the game is not, and release 1 is a complete game on its own. What it leaves open is what a player sees when a game is left, restarted or interrupted, most of all online. A sentence or two closes each gap.

## Diagnostic questions

1. **Who is it for?** Portfolio visitors (Nora), friends and family (Teo and Iris).
2. **What is the pain?** Does not apply, it is made for fun. The promise: open the page and play, without an account.
3. **Why now?** Does not apply to a hobby project.
4. **The 10-star version?** Left out on purpose: "through care, not size".
5. **The smallest version?** Release 1. No feature is missing. Findings 5 to 10 name what it leaves open.
6. **The anti-goal?** Section 6, and no requirement contradicts it.
7. **How do we know that it works?** SM-1, SM-2 and the playtest of FR-14, by hand. They show that people finish a game, not that they enjoy it (finding 9).

## Findings

None critical, 3 high, 6 medium, 2 low.

### High

1. **The clock and the held seat compete** (FR-19 to FR-21, release 2). If Teo drops on his own move with one minute left, FR-19 ends the game after that minute, but FR-20 promises him five. If Iris gives up and leaves, the absent Teo gets the point (FR-21). *Fix:* say in FR-20 whether the clock stops while a seat is held, and who gets the point if the one who waits leaves.
2. **A rematch that nobody can accept** (section 3, FR-6, FR-20 to FR-23, release 2). Every end offers a rematch, even after the other player left or the server restarted. Nothing says when "the room closes", or what Teo finds if he returns too late. *Fix:* define it under "Room", with the failure and the time limit of NFR-14 and NFR-15. In FR-22, offer a rematch only while both are there, and tell the one who asked when the other one leaves.
3. **Teo waits for Iris** (FR-15, FR-16, release 2). He switches apps to send the link, and may drop. Is his seat held for 5 minutes (FR-20) or 10 (FR-16)? Can his first clock start without him (FR-8, FR-19)? Is he told when the invitation expires or the server is full (NFR-13)? *Fix:* answer these in FR-15.

### Medium

4. **The drop, from both sides** (UJ-2, FR-20, release 2). In the journey Iris sees that the seat is held, but FR-20 tells her only when Teo does not come back. What Teo sees, and how he gets back other than by a reload, is not said. *Fix:* add to FR-20 that both are told at once, and whether the page returns by itself and the link works too.
5. **Leaving and restarting** (section 3, FR-6 to FR-9, release 1). When Nora leaves a game, does she land in setup or on an "abandoned" end screen? FR-7 and FR-9 mention a restart, but no requirement offers one or says who starts then. Do the browser's back, reload and close ask first? *Fix:* define "Leave" and "Restart" in section 3, and cover the browser's own buttons in FR-9.
6. **Names** (FR-18, needed in release 1). They ship in release 2, but the status line and the score need them in release 1. The computer has no name, and the "or" does not say which pair fits which mode. *Fix:* move FR-18 to 4.1 as release 1, one pair per mode.
7. **The first screen** (4.1, release 1). Only UJ-1 says that a player picks a mode. Where a code is entered (FR-16), and where "back" leads from the first screen (FR-9), is not said. *Fix:* add a requirement "Setup" with the choices per mode, in release 1 only the offline ones.
8. **A press at the wrong moment** (FR-2, both releases). Only a full column is covered, not a press on the other side's turn or while a disc drops. At one screen a double tap would play the other player's move, and there is no undo. *Fix:* widen FR-2 to every column that cannot be played now.
9. **The fun** (section 1, FR-12, FR-14, release 1). The PRD says why the game is well made, not why people enjoy it. Nora wins on Easy, yet Easy blocks every four that is one move away, and the playtest only compares the levels. *Fix:* half a sentence in section 1, and in FR-14 and A-3 that a casual tester can win on Easy.

### Low

10. **The rules text** (NFR-7, release 1). No requirement shows it to a player. *Fix:* say where it is found, or drop it from NFR-7.
11. **"Abandoned" with a point** (FR-6, FR-19 to FR-21, release 2). Iris would read "abandoned" while her score goes up. *Fix:* in FR-6, the end says why the game ended and who gets the point.

## For the UX step

Besides the two questions in section 8:

- who has the solid discs, also in a rematch
- what shows while the computer thinks, and how soon its disc follows
- a win with more than one line
- the look of the clock, and where it is explained
- where online events are read out
- what a failed join offers next
- the words of the confirmation
- a phone held sideways
