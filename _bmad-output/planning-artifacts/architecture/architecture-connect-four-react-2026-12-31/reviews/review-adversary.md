# Review: the adversary

Task: build two units that both obey every AD to the letter and still do not fit together. Read for it: the whole spine, the PRD with its addendum, EXPERIENCE.md, and the code in `src/utils`, `src/store` and `src/types`. Everything here was worked out on paper. Nothing was run.

**Verdict:** The core holds (one match, one `state`, numbered moves, one lock per room), but at its edges six holes let two sound stories clash, and all of them close with a sentence or two inside the existing ADs, without a new one.

## The six that matter

### 1. New game while the room is still open

- **Units:** the store's actions against the room server and the friend's page.
- **Both obey:** AD-1 says that an online action only sends a message and that each `state` replaces the match. No line says which message New game sends, or when the page goes to Start.
- **Clash:** Teo and Iris finish a game, and Iris presses New game.
  - Builder A sends `leave` and waits for the answer. Iris gets "Room closed" and has to press New game a second time, although EXPERIENCE.md takes her to Start at once.
  - Builder B keeps the New game of release 1, which only resets the store. The connection stays open, so Teo is not told. His rematch waits for nobody, and the `state` that it causes takes Iris from Start back into the old room.
  - The creator who presses Leave while waiting meets the same choice.
- **Related:** a `leave` whose answer gets lost. AD-9 deletes the token because the player left, and AD-10 wants to `return` with it. The page says "Coming back" and has nothing to come back with.
- **Change, AD-1.** Replace "The one exception is Leave without a connection: the store ends the match itself." with:

  > Two exceptions: New game, and Leave while the creator waits, send `leave`, close the connection and go to Start at once. Leave in a running game without a connection, or without an answer after 5 seconds, is ended by the store itself.

### 2. The last `state` arrives while a disc falls

- **Units:** the store's landing (AD-2) against the connection (AD-10, AD-11).
- **Both obey:** the store lets a `state` wait for the landing. The server sends the last `state` and ends the connection. The page treats an ended connection as a loss and sends `return`. Close codes mean nothing to it.
- **Clash:** Iris's disc is falling when the server restarts, or when Teo's `leave` crosses her move. The `state` with `closed` waits up to 420 ms, but the connection ends now. The connection code looks at the match, finds `closed` null, and sends `return`. The answer is `refused`, so Iris lands on Start with "This room is not available" instead of "The game server restarted. Nobody gets a point." The addendum wants every connected player to be told why.
- **Change, AD-10.** Add after the sentence about 20 seconds:

  > A connection that ends after a `state` with `closed` is no loss, even while that `state` waits for a landing.

### 3. A `confirm` that arrives after the `return`

- **Units:** the page's seat code against the room server.
- **Both obey:** the page sends `confirm`, gets no `state` for 5 seconds, counts the connection as lost and sends `return` with the new token (AD-9, AD-10). The server knows that only `confirm` takes a seat, so for it this token holds none, and it answers `refused`.
- **Clash:** the first connection was slow, not dead. Its `confirm` arrives after the refusal and takes the seat. Iris's page has already forgotten the token. Teo reads "Friend joined.", then that she is away, and waits 5 minutes. When she tries again, the room is not available. That is what AD-9 promises to prevent. With `create`, the same order leaves a room that nobody owns until its invitation ends.
- **The same at a return:** the late `confirm` of an earlier offer can arrive between the next `return` and its own `confirm`.
- **Change, AD-9.** Add after "in `confirm` or in another `return`.":

  > A `return` whose token still waits for its `confirm` counts as that `confirm` and ends the connection on which the token was offered.

  If that connection has already ended before its `confirm`, nothing was taken and `refused` is right.

### 4. Game before the first `state`

- **Units:** `online/` (seat and reload) against the store and the Game screen.
- **Both obey:** AD-9 shows Game right after `confirm`, and after a reload. The state section says that a game runs while `result`, `closed` and `invite` are null. Before the first `state` nothing has set them, so all three are null.
- **Clash:** Teo creates a room, or reloads while he waits or between two games. The screen takes the nulls for a running game: Leave asks "End this game? Friend gets the point.", and the clock has no value. The word in session storage knows better, but no line says that it beats the nulls. In addition, whoever loses the race of two joins sees an empty Game before the refusal, although its message belongs on Start.
- **Change, AD-9.** Replace "The page stores it, sends `confirm` and shows Game." with:

  > The page stores it and sends `confirm`. It shows Game with the first `state` or, if the connection is lost before that, as after a reload.

  And in "The state of a game", after "A game runs while ...":

  > After a reload, until the first `state`, the board is empty, `link` is lost, and the word in session storage says whether a game runs.

### 5. Two images, one script that only the owner changes

- **Units:** the workflow in the repository against the script on the server.
- **Both obey:** every push builds the images and deploys them (AD-14). The script on the server accepts this game's images, and the workflow cannot change it (AD-15). In release 1 that is one image.
- **Clash:** the first story with a `server/` folder makes the workflow hand over two digests. The script on the server still knows one, until the owner has done step 12. Step 12 cannot come first, because the image must exist before it can be made public. In between, the script refuses the whole call, and no fix of the page goes out either. The spine also does not say how a digest is handed over, so the two sides can disagree about the order.
- **Change, AD-15.** Replace "The key starts one script on the server, which accepts only the digests of this game's images." with:

  > The key starts one script on the server, once for each image, the page first, with the image's name and digest. It accepts only this game's images, and a refused call changes nothing for the other image.

### 6. The question "End this game?" has no home

- **Units:** the action row of release 1 against `online/` and the clock of release 2.
- **Both obey:** the table of fields does not list the question, so release 1 may keep it inside the component. AD-1 speaks only about the match.
- **Clash:** the lock in the store must know when the question opened (420 ms, AD-2). In release 2 the browser's back opens it from `online/`, the only folder that touches the history (AD-5), and the last minute closes it. None of them can reach a component's own state, so release 2 takes the action row apart again.
- **Change, table of fields, row "Page only".** Add one field:

  > `mode`, `level`, `falling`, `question` (whether "End this game?" is open) and, R2, `link`: open or lost

## The smaller ones

Each is one phrase. They stand in the order of their weight.

| # | Units | What goes wrong | Smallest change |
|---|---|---|---|
| 7 | Server's `hold` against the page's retries | The creator waits without a connection, and the friend joins in the last minute of the invitation. The server now holds the seat 5 minutes longer (FR-16), but a `hold` equal to `left` makes the page stop. A page that counts from the last `state` instead of the loss stops too early in every long move | Table, `hold`: "How long this player's seat is held at most, counted from the loss of the connection: 5 minutes, while the creator waits `left` plus 5 minutes" |
| 8 | Room (pure) against the connection code | The server counts a sleeping laptop as lost, but the socket still works after the wake-up and answers `sync`. The player plays on while the friend reads "away", and after 5 minutes the room closes | AD-10: "Whoever counts a connection as lost closes it." |
| 9 | Page that wakes up against the strict server | `sync` is allowed "Always", so a page that wakes up between `return` and `offer` sends it. There is no `state` to answer with, and a strict server closes the connection | Messages, `leave` and `sync`: "After `confirm`" instead of "Always" |
| 10 | Old page against new server | A message of another version has other fields, so the strict check can close the connection before `v` is read, and the page keeps trying instead of getting `refused: version`. Nothing says when `v` goes up | AD-8: "The server reads `v` before it checks the rest. Every change of a message raises `v`, which stands in `shared/messages.json`." |
| 11 | Page's seat code, two sentences of the spine | "Without an offer after 5 seconds" also covers `return`, so a page that was reloaded would give up a held seat. FR-20 and AD-10 say the opposite | AD-9: "Without an offer to `create` or `join` after 5 seconds" |
| 12 | Worker against the store | `game` starts at 1 again in a new session. An answer that a stalled worker still owes from the old session can carry the same two numbers as the new game | AD-3: "A worker that still owes an answer when its game ends is replaced." |
| 13 | Two runs of the workflow | Two pushes shortly after each other: the checks of the older one take longer, so it deploys last and puts the old version back, room server included | AD-15: the deploy job runs "only for the newest commit of main and never twice at once" |
| 14 | Store against `online/` | The store must send, and `online/` must deliver. If each imports the other, the build without online play depends on what the bundler removes | AD-5: "The store never imports it, but gets its function for sending from it." |
| 15 | Room server against Vite on the developer's computer | The server refuses a connection without the address header, and locally nobody adds one, so the two do not connect | Below the diagram: "Vite passes `/play` on to a local room server and adds the address header", so that NFR-13 has one rule everywhere |
| 16 | Story "invitation link" against story "return" | Both act when the page loads. With a token in session storage and a code in the address, one shows Start and the other Game | AD-9: "When the page loads, a stored token goes before a code in the address." |

If the spine must stay at its length, 7 to 11 are worth their words more than 12 to 16.

## What was played through and holds

- **Create, join and return, each message lost:** a lost `create`, `join`, `offer` or first `state` ends well on both sides. Only the late `confirm` does not (hole 3).
- **Two joins at the same moment:** the first `confirm` wins, the other page is refused.
- **A return while the old connection seems alive, and a duplicated tab:** the new token ends the old connection. The first tab is refused once and does not fight back.
- **Move, time and leave at the same moment:** the lock and "due times first" give one order, and both pages get the same `state`.
- **More time at the edge:** the page's clock runs slightly behind the server's, so its last minute always lies inside the server's. A second press finds a full clock and changes nothing.
- **Rematch with one player away:** `rematch` stays in the `state`, so the player who returns sees the request. If both had asked, the game begins and the clock runs, as confirmed.
- **Asleep for one, four and ten minutes:** back in the same game twice, then refused. Hole 8 is the only doubt.
- **A restart of the server:** every connected page gets `closed: restart`, except in hole 2. A page that slept gets the reply of FR-17, as the addendum says.
- **The computer's late answer after restart, leave and rematch:** the game number goes up each time. Only a new session starts again at 1 (row 12).
- **The example of a `state`:** 42 digits, three discs, and `turn`, `last`, `starter` and `move` fit together. The order of the rows is that of `src/utils/board.ts`.

Looked at and dropped, because no sensible builder would fall into them or because the harm is under a second: two due times in the same instant, a clock that starts at the landing instead of the arrival, and a second press on a column when an unrelated `state` comes before the answer.
