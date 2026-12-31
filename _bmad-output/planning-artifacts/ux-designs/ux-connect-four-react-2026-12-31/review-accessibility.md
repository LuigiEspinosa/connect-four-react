# Accessibility review: Find Four UX

2026-12-31, against WCAG 2.2 AA: [DESIGN.md](DESIGN.md), [EXPERIENCE.md](EXPERIENCE.md) and the four pictures. Colors are computed from tokens.css. Sizes, pixels, focus and accessibility events are measured in Edge 159 on Windows. No screen reader was run: what one says is marked "likely". **R2** is release 2.

## Verdict

Release 1 breaks no criterion as written, every contrast is confirmed and a whole game works from the keyboard, but the rules for the spoken message and the focus need a few more words before the build (findings 2 and 3). Release 2 breaks 2.2.1 with the invitation that ends after 10 minutes, and that fix needs the owner.

## Findings

High breaks a criterion as written, medium leaves one open or hurts in every game, low is a small gap.

1. **High, R2, 2.2.1, the invitation of 10 minutes (FR-16). Needs the owner.** It ends without a warning or a way to extend it. Whoever writes slowly, or with a switch or a screen reader, may never get a friend in. No exception applies: no game has begun, so nothing happens in real time. Fix, without a fourth button: one minute before the end the sentence says "One minute left. Press Copy link or Share for 10 more minutes.", and each press on either starts the 10 minutes again.
2. **Medium, 4.1.3, FR-3, "One event is one polite message".** When both parts of the line change, Edge raises two "text inserted" events, and NVDA likely reads the whole line twice, at every move. The same words again raise none, so a second press on a full column is silent. Beside a focus change (a new game, End game, More time), JAWS and VoiceOver likely drop the message. Fix: "Each message replaces the whole line as one element, also with the same words. If the focus moves too, it moves first." Measured: one event, each time.
3. **Medium, 2.4.3, 2.4.7, FR-1, "When a pressed button goes away".** Buttons also go away without a press: Keep playing, when the computer wins while the question stands, and, R2, Copy link, when the friend joins. The focus then falls to the page (measured), and a screen reader loses its place. As a target, the board is risky on a phone: the columns cover all of it, so a second double tap with VoiceOver likely drops a disc, and there is no undo. Nothing says that the target shows the focus line, and the browser's own has 1.07 to 1. R2: a creator who waits passes seven columns without a use before Copy link. Fix, for the whole paragraph: "**When the button with the focus goes away**, pressed or not, the focus goes to the name, which shows the focus line. A second press there does nothing. The next Tab reaches column 1 or, while no game runs, the first button below the board, because the columns then leave the Tab order." Measured: Tab goes the same way from the name.
4. **Medium, R2, 4.1.3, FR-17, "When the seat is gone".** The reply stands in the last group of Start, about 750px down (measured), but Start opens at its top. On a lower screen, such as a small phone or a zoomed page, a player who returns too late sees and hears no reason. Fix: "After a failed return the focus goes to the reply", which also scrolls to it.
5. **Medium, R2, 3.3.1, 3.3.3, a failed join.** Whoever mistypes the code, for example with dyslexia or low vision, is sent to the friend for a new room. Fix: "This room is not available. Check the code, ask your friend for a new one, or pick another game.", still one reply for every reason (FR-17), and "The message also describes the field."
6. **Low, R2, 2.2.1, 1.3.1, the clock.** "4:32" has no name, and inside the status line every second would be read out. A player who returns in the last minute gets no warning, and an open question hides More time. Fix: 'Named "Time left", outside the status message. The warning also comes on returning, and puts an open question away.'
7. **Low, R2, 2.2.1, "This room was open for too long." (NFR-15).** No warning. Fix, in the architecture: an age limit above 20 hours, which WCAG exempts.
8. **Low, 1.3.1, the line in the action row.** "The room is closed." and "The invitation is open for 10 minutes." are not read out, and TalkBack likely skips the name of the question's group. Fix, in place of both rules: "The line describes the first button below it."
9. **Low, 2.4.2, 2.4.6, Start.** No page title is given. With Tab, a screen reader says "Easy, button" without the group, and an invitation brings a second Join. Fix: 'The page title is "Find Four". Each group is named by its heading and described by its hint.'
10. **Low, 1.4.11, the slot outline. Needs the owner, optional.** It passes, because WCAG counts the color in the code. On an ordinary monitor (one dot per pixel) the smoothed 1px circle reaches 3 to 1 on a third of its length. Fix: 2px on such screens (measured: 97%).

## Contrast, computed

All twelve values in DESIGN.md are right. The row with a star is not in it.

| What | What touches it | Ratio | Needed |
|---|---|---|---|
| Empty slot, its outline | the board, its own middle | 3.35, 3.50 | 3 |
| Ring | the board, its own middle | 16.82, 17.56 | 3 |
| Solid disc | the board | 16.82 | 3 |
| Winning outline | the board, on both sides | 5.94 | 3 |
| Focus line | the board, the page | 11.24, 11.73 | 3 |
| Focus line* | the winning outline, up to 360px of width | 1.89 | see below |
| Line under the turn; outline of a button | the page | 6.20; 3.50 | 3 |
| Column number; other small text | the board; the page | 6.73; 7.03 | 4.5 |
| Headline, points, question, button label | the page | 17.56 | 4.5 |

After a win from the keyboard, the focus line touches the winning outline at 360px and overlaps it by 0.8px at 320px. Both stand out from the board, so this passes.

**Greyscale:** the three looks stay apart. At 360px their mean luminance is 0.01 (empty), 0.54 (ring) and 0.84 (solid). The hole of a ring is 19px wide, and 13px on the smallest disc (24px). They also hold when blurred and in high contrast mode.

## Checked and met

- **1.1.1, 1.3.1, 1.3.2:** discs and shapes have words, the board is a real table, the reading order is the visible one.
- **1.3.3, 1.4.1, 1.4.3, 1.4.11:** turn, result and connection stand in words, the players differ by shape, contrasts as above.
- **1.3.4, 1.4.4, 1.4.10, 1.4.12:** both orientations, zoom with two fingers. At 320 by 256px (400%) nothing scrolls sideways, and wide spacing cuts nothing off, also with the longest sentences.
- **2.1.1, 2.1.2, 2.1.4:** Tab and Enter on Easy, Tab to a column, Enter, the focus stays. After the win Tab reaches Rematch, and Enter starts the next game. No trap, no shortcut.
- **2.2.1:** the clock warns 60 seconds before the end, and one press extends it, without a limit. For the held seat the real-time exception applies: the other player sits and waits, and the page returns by itself, so nobody has to act in time.
- **2.2.2, 2.3.1, 2.4.7, 2.4.11:** a disc moves for 0.42 seconds, nothing flashes, a running clock is essential. Columns and buttons show their focus line, and nothing covers it.
- **2.5.1, 2.5.2, 2.5.7:** a press is a click, so it can be taken back before the release. No gesture, no dragging.
- **2.5.3, 4.1.2:** real buttons, and "Column 4, full" contains the visible "4".
- **2.5.8, NFR-2:** columns are at least 40 by 226px, buttons 75 by 44px.
- **3.1.1, 3.2.1 to 3.2.4, 3.3.2, 3.3.8:** English, nothing happens on focus or while typing, one word for one action, a visible label, and the link saves typing the code.
- **PRD:** NFR-2, NFR-3, FR-4 and FR-5 are met. FR-1, FR-2 and FR-3 are, but for findings 2 and 3.

## What only the real game can show

- Whether each move is heard once. The computer's disc lands 0.9 to 1.4 seconds after yours, while your own move is still being read. If the second message cuts off the first, no harm is done.
- Whether the one-minute warning (R2) is heard while a player reads the table. If not, it should be the one message that interrupts.
- Whether a blind player can follow the game on a phone: a finger on the board finds only the seven columns (42 of 42 cells measured), so the cells are read by swiping.
- Whether words in capitals are read as words (Edge hands over "YOUR TURN"). Odd but harmless: "Column 4, column 4", because the table counts its columns too, and "Friend asks for a rematch. You win.", because the headline is read again.
