---
title: Find Four, experience
name: Find Four
status: final
created: 2026-12-31
updated: 2026-12-31
sources:
  - ../../prds/prd-connect-four-react-2026-12-31/prd.md
  - ../../prds/prd-connect-four-react-2026-12-31/addendum.md
  - mockups/tokens.css
---

# Find Four: experience

How the game behaves. [DESIGN.md](DESIGN.md) says how it looks. The [PRD](../../prds/prd-connect-four-react-2026-12-31/prd.md) says what it must do: its ids stand in brackets, and section 4 of its [addendum](../../prds/prd-connect-four-react-2026-12-31/addendum.md) defines words such as win, abandoned, restart, rematch, new game, session and seat. **R2** marks what belongs to release 2.

## Foundation

One web page in English, for phones first, then for desktops (NFR-3, NFR-4, NFR-7). Its UI system is the Cuatro token contract v2.0.0, without a component library (NFR-1). It asks for nothing before the first game: no account, no name, no consent (FR-18, NFR-6).

## Information Architecture

The game has two screens and no menu, in release 2 too.

**Start** opens when the page loads, after New game and, R2, from an invitation link or after a failed return to a room. The player picks a mode (FR-24) in one step, so nothing in it needs a way back. From top to bottom ([picture](mockups/start-phone.html)):

1. The name, and "Drop a disc into a column. Four in a row wins: across, up and down, or diagonal."
2. **Against the computer**: "You start, with the solid discs." Easy, Medium, Hard, without any promise (FR-11 to FR-14).
3. **At one screen**: "Player 1 starts, with the solid discs." Two players (FR-10).
4. **Online**, R2: "Whoever joins starts, with the rings. Each move has 5 minutes. When they run out, the other player gets the point. Keep this page open while you play." Create a room, and below it the code field with Join (FR-15, FR-16).

R2: an invitation link puts the group **Your invitation** first: "You start, with the rings.", then the last three sentences of Online (FR-19), and Join. The seat is taken only by pressing Join, not by opening the link (NFR-11). Once Join has worked, the code leaves the address, so this group does not come back.

**Game** opens after one press on a button of the Start screen and, R2, after a reload while the seat is held. From top to bottom: name and mode label, score, status line, board, action row ([picture](mockups/game-phone.html)).

## Voice and Tone

Short, plain, whole sentences that say what happened and what to do next: "Column 4 is full. Choose another one.", not "Invalid move!" A button says what it does: "End game", not "Yes". FR-18 names the players, and NFR-7 names the trademarks that no text uses.

## Component Patterns

| Component | Behavior |
|---|---|
| **Name and icon** | The main heading of both screens, not a link. The icon is silent. The page title is "Find Four" |
| **Mode group** | Named by its heading and described by its hint. One press on a button starts that game. Nothing has a chosen state |
| **Button** | Keeps its place. One that does not apply is absent, not grey |
| **Mode label** | The level, "Two players" or, R2, "Online". R2: "Friend away" or "No connection" for as long as that lasts |
| **Score** | You or Player 1 on the left. The shape beside a name is also read out: "You, solid discs" (FR-7) |
| **Status line** | A sentence for what happened and a headline for the turn or the result, read out as one message (FR-3) |
| **Board** | A table, read cell by cell: caption "Board", seven column headings, 42 cells with the player's name or "empty", plus "winning disc" |
| **Column button** | The heading of its column, named "Column 4" or "Column 4, full". A full one can still be reached and pressed (FR-2) |
| **Disc** | Solid for Player 1, for you against the computer and, R2, for the player who made the room. So online "You" can be the ring (FR-4) |
| **Action row** | One line of text, which is read out with the first button below it, and up to three buttons, as below |
| **Clock**, R2 | Always visible on both pages while a game runs, and counts for the player whose turn it is. Named "Time left", and outside the status message, so it does not speak by itself |
| **Room code**, R2 | Eight characters in two groups of four, without characters that look alike (NFR-11). Read out letter by letter |
| **Code field**, R2 | The only field in the game, for a code and nothing else (NFR-17). Small letters and spaces do no harm, a pasted link counts as its code, and Enter works like Join. The phone's keyboard starts in capitals and corrects nothing |

| Action row | First place | Second place | Third place |
|---|---|---|---|
| Game running, offline | Restart | Leave | |
| The question | Keep playing | (the same button) | End game |
| Game over | Rematch, where the addendum offers one | New game | |
| R2: waiting for the second player | Copy link | Share, where the browser has a share sheet | Leave |
| R2: game running, online | More time, in your last minute | Leave | |

**The question** (FR-9). While a game runs, Restart and Leave ask once, in place: "End this game?" ([picture](mockups/game-desktop.html)), online "End this game? Friend gets the point." End game appears where no button was, so a double press never ends a game. The game goes on meanwhile. A press on a column closes the question, and FR-2 decides whether the move counts. When the game ends meanwhile, the question goes away and the end shows as always. The browser's back, reload and close do not ask: an offline game is over then. R2: while an online game runs, back asks first, like Leave, and a second press on back lets the browser go back. At any other time, back does not ask. Going back is then a lost connection (FR-20), not leaving.

## One Move

1. A line shows around the column while it is pressed. Then the disc falls for 420 ms, or with reduced motion is simply there (FR-1, FR-5).
2. Then board, score, turn and status line change together.
3. The computer's disc starts to fall half a second to one second later (FR-13).

While a disc falls, a press does nothing. With reduced motion, the same applies for 420 ms after each move (FR-2). It also applies in the first 420 ms of a screen or a game, and for 420 ms after the question opens, after Keep playing, or after a game ends. So a double press counts once. A key that is held down is one press.

R2: online, the disc falls when the server has accepted the move, so both pages show the same board (NFR-10). Until then the column keeps its line, and another press on a column does nothing. If the connection is lost first, the line goes and the move is not sent again. After the return, the board shows what counted.

## State Patterns

While a game runs, the headline is the turn: "Your turn", "Computer’s turn", "Player 2’s turn", R2 "Friend’s turn".

| What happens | Sentence | Headline |
|---|---|---|
| A game begins | "A new game." | the turn |
| A move | "Computer played column 4." | the turn |
| A press on a full column (FR-2) | "Column 4 is full. Choose another one." | the turn |
| A win (FR-6, [picture](mockups/game-phone-won.html)) | "You played column 4." | "You win", "Computer wins", "Player 1 wins", R2 "Friend wins" |
| A draw | "You played column 1." | "Draw" |
| A game is left, offline | "The game was left. Nobody gets a point." | "Game ended" |

Any other press that does not count (FR-2) shows no message. After the end, the line in the action row says who begins (FR-7, FR-8): "Computer starts the rematch.", or after a game that was left "You start again." A page that the phone puts to sleep goes on where it was, but if the phone closes it, that is a reload.

R2, on Start. A message stands in the group whose button was pressed. After a failed return to a room it stands first, where Your invitation would be, and takes the focus:

| What happens | Message |
|---|---|
| Create a room, Join | "Creating a room.", "Joining." While it stands, no other press on Start counts |
| No answer within 5 seconds, to either of them, or no connection at all (FR-15, FR-17) | "The server cannot be reached. Try again later, or play offline." A join that was given up takes no seat |
| No room can be created (FR-15, NFR-13) | "The server is full. Try again later, or play offline." |
| The server refuses a join or a return, for any reason (FR-17) | "This room is not available. Check the code, or create a new room and send your friend the link." In Online it is also read out with the code field. All other choices stay |
| Join without a code | "Type the code from your friend first." |
| Create a room, Join or a return, from a page older than the server | "This page is out of date. Reload it to play online." |

R2, on Game. Where a slash stands, each player reads one of the two:

| What happens | Sentence | Headline |
|---|---|---|
| Waiting for the second player (FR-15) | "Send the link or the code, then come back to this page." | "Waiting for Friend" |
| Copy link | "The link is copied. Send it, then come back to this page." or "The link could not be copied. Use the code." | the same |
| Share | No new sentence, also when the sheet is closed. In the last minute the first sentence comes back. If the browser refuses: "The link could not be shared. Use Copy link or the code." | the same |
| One minute left for the invitation (FR-16) | "One minute left. Press Copy link for 10 more minutes." | the same |
| The second player joins | "Friend joined." / "You joined.", or, if the creator is away, "You joined. Friend is away. The seat is held for up to 5 minutes." | the turn |
| One minute left (FR-19), also on returning | "One minute left. Press More time for 5 more minutes.", after ten times only "One minute left." An open question goes away | "Your turn" |
| More time | "You have 5 more minutes." / "Friend took 5 more minutes." | the turn |
| Time is up (FR-19) | "Your time ran out. Friend gets the point." / "Friend’s time ran out. You get the point." | "Game ended" |
| A connection is lost (FR-20) | "You lost the connection. Your seat is held for up to 5 minutes.", or, if the second player has not joined yet, "You lost the connection. The invitation stays open." / "Friend lost the connection. The seat is held for up to 5 minutes." | "Coming back" / the turn or the result |
| Back in time | "You are back.", then what happened last in the game, such as "Friend played column 3." In the last minute only the sentence of that row, and for a creator who still waits only "You are back." / "Friend is back." | the turn, the result or "Waiting for Friend" |
| The room closes during a game (FR-20, FR-21, FR-23, NFR-14) | "Friend did not come back. You get the point.", "Friend left. You get the point.", "You left. Friend gets the point.", "The game server restarted. Nobody gets a point." or "Something went wrong in this room. Nobody gets a point." | "Game ended" |
| The room closes while no game runs (FR-16, NFR-15) | The same reasons without the point, "Nobody used the invitation in 10 minutes." or "This room was open for too long." | "Room closed" |
| Rematch (FR-22). The button stays, and a second press repeats the sentence | "You asked for a rematch. Friend has to agree." / "Friend asks for a rematch." | the result |

- **A creator who waits** reads "The invitation is open until 14:35." in the action row. Each press on Copy link or Share starts the 10 minutes again (FR-16). Leave goes to Start without a question.
- **A closed room** says so in the action row, "The room is closed.", and leaves New game as the only button. Board and score stay to look at.
- **A connection** counts as lost when a move has no answer for 5 seconds or the server is silent for 20. The same holds for a seat that was just taken: Game opens then, and says so. The architecture step may change both numbers. A page that wakes up, because the player unlocks the phone or returns from another app, checks first and takes the clock from the server. It reports a loss only if that fails. When the time of the seat is over, it stops trying, and that is a failed return.
- **Without a connection** a press on a column does nothing. The only button is Leave, which asks while a game runs, or New game after the end. It works at once without the server, and the page forgets the seat. A running game ends with the same sentence as with a connection, "You left. Friend gets the point.", and a creator who waits goes to Start. After a reload the same applies, and the board is empty until the server answers (FR-20, NFR-12).
- **More time** sets the clock back to 5 minutes, up to ten times in one move (FR-19).

## Interaction Primitives

- **A press** is a click, a tap, or Enter or Space on a focused button. There is no drag, swipe, long press or shortcut, and the arrow keys have no special meaning.
- **Focus** follows FR-1. When the button with the focus goes away, pressed or not, the focus goes to the name. A second press there does nothing. The next Tab reaches column 1 or, while no game runs, the first button of the action row, because the columns then leave the Tab order.
- **The question** moves the focus to Keep playing. A press on Keep playing moves the focus back to where it was.
- **Never:** popups, toasts or sound.

## Accessibility Floor

WCAG 2.2 AA (NFR-2). DESIGN.md holds the contrasts.

- One event is one polite message: "Computer played column 4. Your turn." The element for the messages is on the page before the first message comes. Each message replaces the whole line as one element, even when the words are the same. If the focus moves too, it moves first.
- R2: More time and the longer invitation meet WCAG 2.2.1. The age limit of a room (NFR-15) needs no warning if it is above 20 hours.
- A zoom of 400%, wide text spacing and high contrast mode cut nothing off. The page may scroll then, but not sideways.

## Responsive & Platform

- **Upright, from 360px wide:** one column. From 530px of height on, everything fits without scrolling. 320px wide is the same, with columns of 40px.
- **Wider than high, from 616px wide** (a phone held sideways, a desktop): the board on the left, the rest beside it. From 640 by 280px on, everything fits without scrolling.
- The layout follows the element that the game stands in, not the window, so the hub can embed it (NFR-5).
- Start may scroll. Every screen opens at its top.
- **On a phone**, two quick taps do not zoom, a tap leaves no flash, a long press selects no label, and pulling the page down does not reload it (NFR-9). Zooming with two fingers works. The page stays clear of notches, because it does not ask for the space beside them. R2: during an online game it keeps the screen on, where the browser can.

## Key Flows

### Flow 1: UJ-1, Nora plays a quick game (release 1)

1. Nora opens the game from the portfolio on her laptop and presses Easy.
2. The board is empty: "A new game. Your turn."
3. She presses column 4. Her solid disc falls, then a ring: "Computer played column 5. Your turn."
4. **Climax:** some moves later her disc lands and closes a diagonal. Four discs get their outline, the headline says "You win", the score says 1 to 0, and nothing on the page has moved.
5. She reads "Computer starts the rematch." and presses Rematch.

If it goes wrong: she presses Leave by mistake, reads "End this game?", presses Keep playing, and plays on.

### Flow 2: UJ-2, Teo plays against Iris (release 2)

1. Teo presses Create a room on his phone. Above the empty board stands the code K7MQ 2XRT. He presses Share and sends the link to Iris.
2. Iris opens it. "Your invitation" stands first, and one tap on Join takes her to the board: "You joined. Your turn." She has the rings.
3. They play. Teo's train enters a tunnel, and both read that his seat is held.
4. **Climax:** Teo's page comes back by itself, with the same board and the disc that Iris dropped meanwhile: "You are back. Friend played column 3. Your turn."
5. Teo wins. Both press Rematch, and this time he starts.

If it goes wrong: Teo does not come back. Iris reads "Friend did not come back. You get the point.", and New game takes her to Start.
