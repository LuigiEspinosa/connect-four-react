# Addendum: Find Four

Details for the [PRD](prd.md), for the UX, architecture and epics steps.

## 1. Details of NFR-9 to NFR-18

Numbers that are not given here are set in the architecture step, are configurable, and are tested.

### NFR-9 The page (both releases)

- It is served with a strict content security policy: it loads only its own files, opens connections only to the game server, and can be framed only by a page that is allowed to.
- It is served with "Referrer-Policy: no-referrer" and "X-Content-Type-Options: nosniff", over TLS 1.2 or newer, with HSTS.
- A move that answers an earlier turn or an earlier game changes nothing.
- A running game is ended or reset only by a deliberate action of a player. Online, the server also ends a game as FR-19, FR-20, FR-23 and NFR-14 say.
- In release 1 there is no game server, so the page opens no connection. No page is allowed to frame the game until the hub embeds it.
- The rule for the proxy's log in NFR-17 holds from release 1 on, because the page already uses the game's hostname.
- The page is deployed from release 1 on, so its releases follow three rules. The rules of NFR-18 for the credential that deploys and for actions from others hold for the page too. A known vulnerability rated high or critical in a package that ships with the page blocks a release.

### NFR-10 The server decides the game (release 2)

- The server gives each connection its seat. A move counts only from the seat whose turn it is.
- A move whose column is missing, empty, not a number, fractional or out of range is refused. A missing column never counts as the first column.
- A move into a full column is refused, and the board, the turn and the move number stay the same.
- A move before the second player joined, after the end of the game, or for another room is refused.
- Every move names its game and its move number. Any other pair is refused, and a move sent twice places one disc.
- Only the server decides the board, the winner, a draw and the score. A message that carries any of them is refused.
- When moves arrive at the same moment, exactly one is accepted per turn. The tests run with Go's race detector.
- The Go rules and the TypeScript rules give the same result for one shared set of test boards, and no legal board stops the server. The set holds a first move on an empty board, wins in all four directions at every edge, a win on the last free cell, and a draw.
- A rematch starts only after a game has ended, and only when both players asked for it.

### NFR-11 Rooms and invitations (release 2)

- The server makes every room code from a cryptographic random source. Codes have eight characters, without characters that look alike. They are not in sequence, not chosen by a player, and not reused while a room is open.
- A third person without a valid seat token is refused and sees no board, seat or move.
- An unknown, expired, finished or full room gives the same reply.
- Failed joins are limited for each client address, with IPv6 counted by its /64 network. A high total raises an alert.
- An invitation that nobody used expires. A code admits no one once both seats are taken.
- The invitation link carries the code after the "#". Opening the link never takes a seat: joining needs a click.

### NFR-12 Coming back to a seat (release 2)

- Coming back needs a secret token of at least 128 bits that only that seat's browser tab has. The room code alone never opens a taken seat.
- The token travels only in the first message, never in an address. Each return issues a new token and ends the old connection. The old token stops working once the new one is in use.
- The browser keeps the token in session storage and removes it when the player leaves or the room closes. So a reload brings the player back, and a new tab does not. It is never in local storage, in an address or in a log.
- After a lost connection the page waits a random time before it tries again, waits longer after each failure, and stops when the seat is no longer held (FR-16, FR-20).

### NFR-13 Limits (release 2)

- A message over the size limit closes the connection, also when it arrives in fragments.
- A connection that sends messages or control frames faster than its limit is closed.
- A client that stops reading is disconnected, and the messages waiting for it never grow past a fixed number.
- The server does not compress messages.
- The number of connections is limited in total, at once per address, and per minute per address. Over the total, new connections are refused and running games go on.
- New rooms are limited per address and in total. Over either limit, the reply says that the server is full.
- IPv6 clients are counted by their /64 network.
- The client address is taken from the proxy only when the request came from the trusted proxy, and the server can be reached only through that proxy.
- The memory used for counting is itself limited and forgets old addresses.

### NFR-14 Messages (release 2)

- A binary message, invalid text or JSON, extra data, a repeated or unknown field, or an unknown type is refused, and that connection is closed.
- Random input never stops the server. A fuzz test checks this.
- A failure in one room closes that room only.
- The page checks every message from the server before it uses it. A malformed one changes nothing on screen.

### NFR-15 Timeouts and cleanup (release 2)

- A client that sends its request too slowly, or with too many headers, is cut off.
- A connection that neither creates nor joins a room in time is closed.
- The server checks regularly that each connection is alive, and closes one that does not answer.
- When a player's clock runs out (FR-19), the game ends, even while both connections are alive.
- After 5 minutes without the dropped player, the other player is told and the room closes.
- Finished rooms are removed, and no room outlives a fixed age. That age is applied between games, never during one.
- When a connection ends, everything it used is released. After 1,000 connects and disconnects the counts are back where they started.
- On shutdown every player is told, and the server exits within a fixed time.

### NFR-16 Who may connect (release 2)

- Only the game's own page may open a connection: the origin must match exactly, and a missing origin is refused. Tests cover another site, a look-alike host, "http" instead of "https", and "null".
- The game connection is encrypted with TLS 1.2 or newer. An unencrypted connection never carries a game message.
- The server neither sets nor reads cookies, and sends no permissive cross-origin header.
- Only the game connection and the health check answer. The health check shows only whether all is well, and everything else gives 404.

### NFR-17 Privacy (release 2)

- The game accepts no free text from players.
- Room data lives in memory only and disappears with the room.
- No log line, at any level, holds a client address, a room code, a token or the content of a message. A test plays a scripted game with errors and searches all output for them.
- Refused requests are logged by type and count, as structured entries with a random id per connection, and never with text from a client.
- The proxy's log for the game's hostname keeps no client address. If that is not possible, it keeps them for 7 days at most.
- No message to a player reveals the other player's address, token or connection. Error replies are fixed codes without internal detail.

### NFR-18 Release and operation (release 2)

- A release is blocked by a known vulnerability in code that the server calls, a data race, or a changed module checksum.
- The server is built with a supported Go release.
- Its container runs without root, with a read-only file system, no extra capabilities, limits on memory, CPU, processes and open files, no access to the container engine, and a pinned base image.
- The server needs no secret to run. Its configuration holds only the allowed origin, the trusted proxy and the limits.
- The credential that deploys it lives only in the CI secret store, can deploy only this service, and is never available to a run started from a fork. Actions from others are pinned to a full commit id.
- A new version replaces the old one by a stop and a start. Two copies never run at once.

## 2. Technical choices, for the architecture step

Decided:

- React 19, and Vite 8 with its default browser floor.
- The browser's own animation, with no animation library.
- The page and the server run on the owner's server, and the server keeps rooms in memory only.
- A full column uses "aria-disabled", so that it keeps the focus.
- The online server is written in Go.

Recommended by the research, and settled in the architecture:

- The computer's move is worked out in a Web Worker that watches its own time limit.
- The Go library coder/websocket, version 1.8.16 or later.
- One hostname for the page and the server.

Found in the review, and settled in the architecture:

- A player who comes back to a held seat finds a place, also when the server is full (AD-12).
- The alert of NFR-11 reaches the owner through the uptime monitor on the health check (AD-13).

To test before release 2: whether a waiting room keeps its connection for nine minutes, with the sign of life of AD-10 as its only traffic.

The Cuatro token contract of NFR-1 is in the cuatro-portfolio repository, in its contracts folder.

## 3. What the owner confirmed

Ten defaults, all confirmed on 2026-12-31 without a change.

| # | Open point | Confirmed | Where |
|---|---|---|---|
| 1 | Names of the levels | Easy, Medium, Hard | FR-11 |
| 2 | Longest wait for the computer's move | 1 second on a mid-range phone | FR-13 |
| 3 | Who starts | The person starts the first game against the computer. After that it alternates after every game, draws included | FR-8 |
| 4 | Leaving or restarting a running game | Asks once for confirmation. A finished game does not ask | FR-9 |
| 5 | A player runs out of time, leaves, or does not come back | The other player gets the point. A server restart gives no one a point | FR-19 to FR-21, FR-23 |
| 6 | An invitation that nobody used | Expires after 10 minutes | FR-16 |
| 7 | Language | English only | NFR-7 |
| 8 | Visitor statistics | None at all | NFR-6 |
| 9 | How we know that a release is good | By hand, not by tracking: a few testers start and finish a game without help, on a phone and on a computer, and an accessibility check finds no failure | SM-1, SM-2 |
| 10 | Example players for the journeys | Nora opens the game from the portfolio on her laptop and plays a quick game on Easy. Teo creates a room on his phone and sends the link to Iris, who joins with one tap. All names and stories are made up | UJ-1, UJ-2 |

Seven more points came up in the review. The owner confirmed them on the same day.

| Point | Confirmed | Where |
|---|---|---|
| Leaving or restarting offline | The game does not count: no point, and the same player starts again. Default 5 is about online play | FR-7 |
| The very first game | Player 1 starts at one screen. Online the player who joins starts, because that player is surely on the page | FR-8, FR-16 |
| When a check is passed | Three testers, at least two of them for the levels. The accessibility check is one free automated scan, and one whole game with the keyboard and a screen reader | FR-14, SM-1, SM-2 |
| The creator's seat before the second player joins | Held as long as the invitation is open | FR-16 |
| The clock while a player is away | Keeps running | FR-20 |
| The room when a player leaves | Closes, and the other player is told | FR-21 |
| The seat token in the browser | Removed when the player leaves or the room closes, not after each game, because a room can hold several games | NFR-12 |

A last check of the final text found twelve small gaps. They were closed on the same day, as the owner confirmed, and the memlog lists them.

The UX step added three points about online play, also confirmed by the owner on that day: "More time" (FR-19), an invitation that starts its 10 minutes again (FR-16), and the question before the browser goes back (FR-9). The room code got its length then too (NFR-11).

## 4. Words, and how a game can end

- **Win:** a move completes a line of four or more discs of one player: across, up and down, or diagonal. When it completes more than four, or more than one line, every disc of those lines is highlighted.
- **Draw:** the board is full and nobody has won.
- **Abandoned:** the game ended before a win or a draw.
- **Leave:** end a running game as abandoned, go away from a finished one or, online, from a room that still waits for the second player. Online, closing, reloading or going away from the page is a lost connection (FR-20), not leaving.
- **Restart:** offline only, end the running game and begin a new one at once.
- **Rematch:** the next game between the same players, with the same settings. The score goes on.
- **New game:** back to setup, with the score at 0 to 0.
- **Session:** all games from one setup to the next. Offline it also ends when the page is closed or reloaded, online when the room closes.
- **Room:** a private place for one online session, with two **seats**, one for each player. A player whose seat is held counts as in the room. A finished room is one that has closed.
- **Invitation:** the code and the link of a room.

Every way a game can end:

| What happens | Mode | The end shows | Point | Rematch | Room |
|---|---|---|---|---|---|
| A line of four | every mode | win | the winner | yes | stays open, if online |
| The board is full | every mode | draw | no one | yes | stays open, if online |
| A player leaves (FR-9) | offline | abandoned | no one | yes, and the same player starts again | none |
| A player restarts (FR-9) | offline | nothing, a new game begins at once | no one | not needed, the same player starts again | none |
| The clock runs out (FR-19) | online | abandoned | the other player | yes, while both are in the room | stays open |
| A player leaves (FR-21) | online | abandoned | the other player | no | closes |
| A player does not come back (FR-20) | online | abandoned | the other player | no | closes |
| The server restarts (FR-23) | online | abandoned | no one | no | is gone |
| The room fails (NFR-14) | online | abandoned | no one | no | closes |

An abandoned game says why it ended (FR-6). When a room closes, each connected player is told why. A player who comes back later gets only the reply of FR-17. A room also closes when nobody used its invitation (FR-16), and when it reaches its age limit between two games (NFR-15).
