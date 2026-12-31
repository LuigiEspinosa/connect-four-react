# Reconciliation of the PRD with the inputs file

> This is about the first draft of 2026-12-31. The findings were answered afterwards, so section numbers and quotes can differ from the final prd.md and addendum.md.

**Verdict:** The PRD and its addendum carry the whole inputs file except one sentence, but 14 lines shifted a little in meaning, mostly in the summaries of prd.md, and several new decisions carry no assumption tag.

| Inputs section | Lines | Covered | Changed | Missing |
|---|---|---|---|---|
| 1 Product | 6 | 3 | 2 | 1, in part |
| 2 Releases | 2 | 2 | 0 | 0 |
| 3 Features | 19 | 18 | 1 | 0 |
| 4 Not in this product | 1 | 1 | 0 | 0 |
| 5 Constraints | 8 | 7 | 1 | 0 |
| 6 Safe play | 61 | 53 | 8 | 0 |
| 7 Defaults | 10 | 8 | 2 | 0 |
| 8 Technical choices | 8 | 8 | 0 | 0 |
| 9 Known unknowns | 3 | 3 | 0 | 0 |
| **All** | **118** | **103** | **14** | **1** |

A line is one bullet, table row or paragraph. It counts as changed when either document changes its meaning, even if the other has it word for word. All 60 details of section 6 are word for word in the addendum. All ten defaults are recorded in addendum 3 (default 10 as names only) and applied. Section 8 is in the addendum only, and prd.md names no technology beyond section 5. Of the tone and purpose, only the "feel" of the levels shrank (row 7).

## Gaps and shifts

Rows 1 to 9 matter for the next steps, the rest are small. The number after a heading is the line under it.

| # | Inputs | Where | What differs | Suggested wording |
|---|---|---|---|---|
| 1 | 7, default 5 | FR-7, A-1 | The confirmed default names no mode. A-1 limits it to online play without saying so. | A-1: "Confirmed default 5 is read as online only. Offline, ..." |
| 2 | 6 The page, 4 | PRD 3, Session | A reload ends a running offline game. Only a deliberate action may do that. | "Offline it also ends when the page is closed." Ask about the reload in PRD 8. |
| 3 | 6 Release and operation, 1 | NFR-18, prd.md | Wider than its detail (any known vulnerability) and shorter (no data race, no checksum). | "A known vulnerability in code that the server calls, a data race or a changed module checksum blocks a release." |
| 4 | 6 Privacy, 5 | NFR-17, both files | The rule for the proxy's log ships in release 2, but the hostname is in use from release 1. The summary hides the 7 days. | Addendum: "From release 1 on, the proxy's log ..." prd.md: "The game server's logs hold ..." |
| 5 | 6 Timeouts, 5 | FR-20, FR-6 | FR-20 omits that the room closes, so FR-6 offers a rematch that cannot start. | FR-20: "... and the room closes." FR-6: "... and, while both players are there, a rematch." |
| 6 | 6 Timeouts, 6 | NFR-15, prd.md | The time limit for rooms lost "never during a game". | "The age limit of a room never ends a running game." |
| 7 | 3 Against the computer, 3 | FR-14, A-3 | "Feel" shrank to the order of difficulty, and a check became a pass condition. | "... the feel of the levels. At the least, testers find ..." |
| 8 | 6 The page, 3 | NFR-9, prd.md | "A late move" can also mean one after a time limit. | "A move that answers an earlier turn or game" |
| 9 | 1 Name | nowhere | Missing: the name is settled, after a free trademark search. | NFR-7: "The name Find Four is settled (2026-12-31, after a free trademark search)." |
| 10 | 1 Money | NFR-6 | "Nothing in it is paid for" shrank to its three examples. | "Nothing in the game is paid for: no paid service, ..." |
| 11 | 1 Place | PRD 1, addendum 2 | "Existing" is lost, so a new server would fit too. | "on the owner's existing server" |
| 12 | 6 Limits, 6 | NFR-13, prd.md | Omits the reply that the server is full, which players see. | FR-15: "When the server is full, the reply says so." |
| 13 | 6 Rooms, 1 | NFR-11, prd.md | "At random" is weaker than its detail. | "from a secure random source" |
| 14 | 6 The page, heading and 4 | Addendum NFR-9 | "Release 1", not both releases. The added exception is right, but misses that a failed room ends its game. | "(both releases)" and "FR-19, FR-20, FR-23 and NFR-14" |
| 15 | 7, default 9 | SM-2 | "Against NFR-2" leaves out the accessibility rules in FR-1 to FR-5. | "against NFR-2 and FR-1 to FR-5" |
| 16 | 5 Accessibility | PRD 8, item 2 | The question about the clock lost its reason. | "... be adjustable to meet NFR-2?" |
| 17 | 7, as a whole | PRD, opening | No pointer to the confirmed defaults. | "Its section 3 records the ten confirmed defaults." |

## Unsupported statements

1. **PRD 1, "the computer plays fair":** nothing defines fair. Use "no level promises more than it keeps".
2. **UJ-2, "Iris sees that his seat is held for him":** no FR asks for it. Add to FR-20: "Meanwhile the other player sees that the seat is held."
3. **FR-7, "A win gives one point, a draw none":** the tag A-1 does not name it. Add it there.
4. **PRD 3, the meanings of abandoned, rematch, new game and session:** no tag. Add A-4.
5. **FR-8, A-2:** the tag hides that release 1 needs the names "Player 1" and "Player 2" (FR-18, release 2), and that the online starter stands in a release 1 row. "The offline modes have no clock" (FR-19) belongs to release 1 too. Move names and clock to PRD 4.2, the online starter to 4.3. (The inputs file also has names and clock under Online.)
6. **FR-21:** if the player who waits leaves, the absent one gets the point. Two inputs lead there, neither says it. Say it plainly and tag it.
7. **SM-1, "In release 2 it is an online game", and PRD 8, item 3, the benchmark names the mid-range phone:** new. Tag both.
8. **PRD 8, "None of these blocks the UX, architecture or epics step":** items 1 and 2 wait for the UX step. Use "None of these stops the next step from starting."
9. **FR-2, "Pressing it changes nothing":** would also forbid saying that the column is full. Use "Pressing it leaves the board and the turn as they are."
10. **Harmless, may stay:** "You open the page and play" and "care, not size" (PRD 1), the research link, "What ships in release 1 stays true in release 2" (PRD 4), "in setup" (FR-11, FR-15), the win before the block (FR-12), "enters the code" (FR-16), "From release 2 on" (NFR-5), "are not goals" (PRD 7), the confirmation date (addendum 3).
