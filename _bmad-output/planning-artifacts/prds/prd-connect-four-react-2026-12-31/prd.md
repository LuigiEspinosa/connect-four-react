---
title: Find Four
status: final
created: 2026-12-31
updated: 2026-12-31
---

# PRD: Find Four

This PRD turns decisions that are already made into requirements for the UX, architecture and epics steps. The details and everything that the owner confirmed are in [addendum.md](addendum.md), the facts behind the decisions in the [technical research](../../research/technical-browser-connect-four-2026-12-30/research.md).

## 1. Vision

Find Four is the classic "four in a row" game in the browser: seven columns, six rows, two players, and the first line of four wins. Everyone knows the rules, a game takes a few minutes, and a rematch is one press away. Nobody needs an account.

It is a small hobby project, made for fun and as a portfolio piece, for portfolio visitors, friends and family. It runs on its own cuatro.dev subdomain, on the owner's existing server. It earns its place through care, not size: no level promises more than it keeps, the game works from the keyboard, with a screen reader and without color, and nothing is stored between visits.

- **Release 1, offline:** against the computer, and two players at one screen. It is complete without release 2.
- **Release 2, online:** private rooms for two, through a small game server.

Today the rules, a store for one session and the first two setup screens exist, and will partly change. Everything else is still to be built: the game screen, the end screen, the computer opponent and the online server.

## 2. Journeys

All names and stories are made up.

**UJ-1. Nora plays a quick game (release 1).** Nora reads the portfolio on her laptop and opens the game from there. She picks the computer and the level Easy, and makes the first move. The status line tells her what the computer played and that it is her turn. She gets four in a row, the four are highlighted, and the score says 1 to 0. In the rematch the computer starts.

**UJ-2. Teo plays against Iris (release 2).** Teo creates a room on his phone and sends the link to Iris. She joins with one tap and makes the first move. Later Teo loses his connection. Iris sees that his seat is held, he comes back to the same board, and they play on. At the end both ask for a rematch.

## 3. Features

The release is the one in which a requirement ships. What ships in release 1 stays true in release 2. The addendum defines words such as abandoned, rematch and session, and lists every way a game can end.

### 3.1 Every game

| ID | Release | Requirement |
|---|---|---|
| FR-1 | 1 | **Drop a disc.** Seven column buttons drop the disc. They work with mouse, touch and keyboard. Keyboard focus always shows a ring, a mouse click does not. Focus stays on the column after a move. |
| FR-2 | 1 | **A press that does not count.** A full column keeps its focus and says that it is full. A press changes neither the board nor the turn when the column is full, when it is the other side's turn, while a disc is falling (with reduced motion, for the same short time), or while no game is running, for example after the end. In release 2, the same holds while the connection is lost or an earlier press waits for the server. A double press counts once, and so does a key that is held down. |
| FR-3 | 1 | **Status line.** One status line says each move, turn and result as a whole sentence, and screen readers read it out. |
| FR-4 | 1 | **Two shapes.** One player has solid discs, the other has rings. The difference holds in greyscale. Each player keeps the shape for the whole session and, in release 2, both pages of an online game show the same shapes. |
| FR-5 | 1 | **Drop animation.** The drop is animated without a bounce. With reduced motion switched on, nothing moves. |
| FR-6 | 1 | **End of a game.** The end shows win, draw or abandoned, highlights the winning four, and offers a new game and, where the table in the addendum says so, a rematch. An abandoned game says why it ended and who gets the point. |
| FR-7 | 1 | **Score.** A win gives one point, a draw none. The score counts the current session only, and nothing is stored between visits. Offline, a game that is left or restarted does not count: no point, and the same player starts again. |
| FR-8 | 1 | **Who starts.** The start alternates after every game that counts (FR-7), draws included, in every mode. Against the computer the person starts the first game, at one screen Player 1 does. |
| FR-9 | 1 | **Leave and restart.** A player can leave a game at any time. Leaving or restarting a running game asks once for confirmation. In release 2, so does the browser's back while an online game is running. A finished game does not ask. |
| FR-18 | 1 | **Names.** The players are "Player 1" and "Player 2" at one screen, "You" and "Computer" against the computer and, in release 2, "You" and "Friend" online. There is no typed name. |
| FR-24 | 1 | **Setup.** A player picks the mode: two players at one screen, or against the computer with a level. |

### 3.2 Offline modes

| ID | Release | Requirement |
|---|---|---|
| FR-10 | 1 | **Two players at one screen.** Two people take turns on the same device. |
| FR-11 | 1 | **Against the computer.** One person plays against the computer at the level Easy, Medium or Hard. |
| FR-12 | 1 | **Sensible at every level.** Every level takes a win that is one move away. If there is none, it blocks a loss that is one move away. It varies its choice between moves that it rates as equal. |
| FR-13 | 1 | **Quick answer.** Each level has a time limit for its move. The longest wait, from the start of the computer's turn to its move, is 1 second on a mid-range phone. |
| FR-14 | 1 | **Honest levels.** No level is called unbeatable, because the player who starts can always force a win. A short playtest checks the feel of the levels: at least two of three testers find Medium harder than Easy and Hard harder than Medium, and can win on Easy. |

### 3.3 Online rooms

| ID | Release | Requirement |
|---|---|---|
| FR-15 | 2 | **Create and share a room.** One player creates a room in setup and shares it with a visible code, a copy link button, and the phone's share sheet where it exists. When no room can be created, because the server is full or cannot be reached, the page says so. |
| FR-16 | 2 | **Join a room.** The second player opens the link, or enters the code in setup, joins with one click and starts the first game. An invitation that nobody used expires after 10 minutes, and its creator is told. The page warns the creator one minute before, and each press on the copy link or share button starts the 10 minutes again. Until the invitation expires, the creator's seat is held, also without a connection. If the creator is away when the second player joins, the 5 minutes of FR-20 start at that moment. |
| FR-17 | 2 | **One reply for a failed join.** A join that the server refuses gives one reply, whatever the reason: "This room is not available". Coming back to a room that has closed gives the same reply. When the server cannot be reached, the page says that instead. |
| FR-19 | 2 | **Clock.** Each move has a clock of 5 minutes, shown and explained. In the last minute the player is warned and can take 5 more minutes, up to ten times in one move. When the clock runs out, the game ends and the other player gets the point. The offline modes have no clock. |
| FR-20 | 2 | **Lost connection.** A player who loses the connection keeps the seat for 5 minutes, also through a page reload. The page tries to come back by itself for as long as the seat is held, the other player sees that the seat is held, and the clock keeps running. After the 5 minutes the other player is told, gets the point if a game is running, and the room closes. |
| FR-21 | 2 | **Leaving a room.** A player may leave at any time, also while the other one is away. The other one is told, if connected, and gets the point if a game is running. The room closes. |
| FR-22 | 2 | **Rematch for two.** An online rematch needs both players. It is offered while both are in the room, and begins when both have asked for it. |
| FR-23 | 2 | **Server restart.** A restart of the server ends running games. The players are told, and no one gets a point. |

## 4. Quality and safety

| ID | Release | Requirement |
|---|---|---|
| NFR-1 | 1 | **Looks.** The game follows the Cuatro token contract v2.0.0: dark only, one accent hue, no gradients, no bounce, and the contract's own fonts. |
| NFR-2 | 1 | **Accessibility.** The game meets WCAG 2.2 AA. Everything works from the keyboard. Slots and discs have a contrast of at least 3 to 1 against the colors next to them, targets are at least 24 by 24 pixels, and column buttons at least 44 pixels high. |
| NFR-3 | 1 | **Screens.** The game is playable from a phone 375 pixels wide up to a desktop. Everything except the board also works at 320 pixels, as WCAG 2.2 AA asks. |
| NFR-4 | 1 | **Browsers.** The game works in Chrome 111, Firefox 114, Safari 16.4, and later. |
| NFR-5 | 1 | **Ready for the hub.** The cuatro.dev hub may embed the game later, without sign-in, outside service or extra server load. So the game can be mounted into a given element, its components carry no page-wide CSS and, from release 2 on, a build can leave online play out. |
| NFR-6 | 1 | **No outside services.** The page loads nothing from another company, and there are no visitor statistics. Nothing in the game is paid for: no paid service, license or check. |
| NFR-7 | 1 | **Words and pictures.** The game is in English only. Its name, Find Four, is settled after a free trademark search. No text in it, spoken labels included, uses the trademarks "Connect Four" or "Connect 4". Any rules text and all artwork are our own. |
| NFR-8 | 1 | **README.** A short section explains the design choices to portfolio visitors. |
| NFR-9 | 1 | **The page.** The page loads only its own files, opens connections only to the game server, and can be framed only by a page that is allowed to. A move that answers an earlier turn or game changes nothing, and the page ends or resets a running game only on a deliberate action of a player. A release of the page follows the three release rules in the addendum. |
| NFR-10 | 2 | **The server decides the game.** Only the server decides the board, the winner, a draw and the score. It accepts exactly one legal move per turn, from the player whose turn it is. |
| NFR-11 | 2 | **Rooms and invitations.** The server makes every room code from a secure random source. A room admits two players, and anyone else is refused and sees no board, seat or move. |
| NFR-12 | 2 | **Coming back to a seat.** Only the browser tab that held a seat can take it back, with a secret token that changes at every return. The room code alone never opens a taken seat. |
| NFR-13 | 2 | **Limits.** Messages, connections and new rooms all have limits. When the server is full, new connections are refused and running games go on. |
| NFR-14 | 2 | **Messages.** The server and the page check every message before they use it. No message stops the server, and a failure in one room closes that room only. |
| NFR-15 | 2 | **Timeouts and cleanup.** Connections, moves, held seats and rooms all have a time limit, but the age limit of a room never ends a running game. What they used is released when they end, and on shutdown every player is told. |
| NFR-16 | 2 | **Who may connect.** Only the game's own page may open a game connection, and that connection is always encrypted. Besides it, the server answers only the health check. |
| NFR-17 | 2 | **Privacy.** The game accepts no free text from players, and room data lives in memory only. The game server's logs hold no personal data: no client address, room code, token or message. |
| NFR-18 | 2 | **Release and operation.** A known vulnerability in code that the server calls, a data race or a changed module checksum blocks a release. The server runs with the fewest rights it needs, never in two copies, and the existing uptime monitor can watch it through a health check. |

The addendum holds the details of NFR-9 to NFR-18. Numbers that it does not give are set in the architecture step, are configurable, and are tested.

## 5. Not in this product

Accounts, matchmaking with strangers, chat, spectators, leaderboards, typed names, sound, undo, saved scores, third-party tracking, a native app, and a level called unbeatable. Languages other than English and building the embed for the hub are not part of it either.

## 6. How we know that a release is good

By hand, not by tracking:

- **SM-1:** three testers start and finish a game without help, on a phone and on a computer. In release 1 they also try the levels (FR-14), and in release 2 they play online.
- **SM-2:** an accessibility check against NFR-2 and FR-1 to FR-5 finds no failure: one free automated scan, and one whole game with the keyboard and a screen reader.

Visits, number of games and time played are not goals, and nobody counts them.

## 7. Open for later steps

None of these blocks the next steps. The questions for the UX step are answered in [EXPERIENCE.md](../../ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md).

1. **Before the levels are tuned:** how strong can the computer play within its time limit on a real phone? One short benchmark answers it, and names the mid-range phone of FR-13.
2. **Before release 2:** does a waiting room keep its connection? The page and the server exchange a sign of life every 10 seconds, and one test of nine minutes shows whether that is enough.
