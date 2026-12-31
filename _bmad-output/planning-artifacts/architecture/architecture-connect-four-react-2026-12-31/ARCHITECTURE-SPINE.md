---
name: 'Find Four'
type: architecture-spine
purpose: build-substrate
altitude: initiative
paradigm: 'functional core, imperative shell, with a server that decides online games'
scope: 'The whole system: the page (release 1) and online rooms (release 2)'
status: final
created: '2026-12-31'
updated: '2026-12-31'
binds: [FR-1 to FR-24, NFR-1 to NFR-18]
sources:
  - ../../prds/prd-connect-four-react-2026-12-31/prd.md
  - ../../prds/prd-connect-four-react-2026-12-31/addendum.md
  - ../../ux-designs/ux-connect-four-react-2026-12-31/EXPERIENCE.md
  - ../../ux-designs/ux-connect-four-react-2026-12-31/DESIGN.md
  - ../../research/technical-browser-connect-four-2026-12-30/research.md
companions: []
---

# Architecture Spine: Find Four

What the stories of both releases must agree on. The rest is in the PRD, its addendum and the UX, or free for the story that builds it. **R2** marks release 2. NFR-7 and NFR-8 need no decision.

## Design Paradigm

**Functional core, imperative shell:** what decides a game is pure code, which gets everything as arguments, the time included. The browser, the network and the timers stand around it. The pure folders import nothing from the others, and the store imports no component.

```text
src/
  main.tsx, page.css       the page around the game, loads tokens.css and fonts.css first
  mount.tsx                the only way into the game
  screens/ components/     Start and Game
  store/                   the match and its actions
  types/ utils/            types and rules, pure
  computer/                search and levels, pure, and the worker
  online/                  R2: messages, connection, seat
  styles/cuatro-contracts/ the contract's files, never edited
server/                    R2: the Go module and its Dockerfile
  rules/ room/             pure
shared/                    boards.json and, R2, messages.json
ops/                       compose file, Caddyfile, deploy script
Dockerfile                 the page
```

```mermaid
flowchart LR
  subgraph browser [Browser]
    game[Game] <--> worker[Worker: the computer]
  end
  browser -->|four.cuatro.dev, encrypted| cf[Cloudflare] --> proxy
  subgraph host [The owner's server]
    proxy[Traefik] -->|everything else| page[find-four-page: Caddy, static files]
    proxy -->|/play and /health| rooms[find-four-rooms: Go, R2]
  end
  ci[GitHub Actions] -->|images| registry[GitHub's registry] --> host
  ci -->|starts the deploy script| host
```

There is no test server. On the developer's computer, Vite passes `/play` on to a local room server and adds the address header of AD-12.

## Invariants & Rules

### AD-1: One match, one way in

- **Binds:** FR-1 to FR-11, FR-18, FR-24, NFR-10
- **Prevents:** a screen or a mode with its own copy of the game.
- **Rule:** The store holds one match, with the fields of "The state of a game", in every mode. Components read it and call the store's actions. Nothing else changes it. Offline, an action applies the rules. Online, it only sends a message, and each `state` of the server replaces the match, with two exceptions. New game, and Leave while the creator waits, send `leave`, close the connection and go to Start at once. And a Leave in a running game that finds no connection, or gets no answer within 5 seconds, is carried out by the store itself. In every mode one function finds the winning discs, and one makes the sentences of the status line, from the match before and after and from what only this page knows, such as a full column.

### AD-2: A move falls, then lands

- **Binds:** FR-1, FR-2, FR-3, FR-5, NFR-9
- **Prevents:** screens that ignore presses by rules of their own, and a status line ahead of the disc.
- **Rule:** An accepted move first sets `falling`. 420 ms later, a timer of the store lets it land: board, turn, result and score change together. Reduced motion leaves out only the movement. One lock in the store decides whether a press counts, for every case of FR-2 and of "One Move" in EXPERIENCE.md. Only a held Enter key is out of its sight: every button stops the repeated `keydown` of Enter, and of no other key, before it becomes a click. Online, a `state` of the same game with exactly one more move starts a fall, and any other replaces the match at once. One that arrives during a fall waits for the landing, in order.

### AD-3: The computer always answers in time

- **Binds:** FR-11 to FR-14, NFR-9
- **Prevents:** a game that hangs, and a late answer that counts in another turn.
- **Rule:** The worker gets `{game, move, board, player, level}` and answers `{game, move, column}`. The store drops an answer with old numbers, and replaces a worker that still owes one when its game ends. Every level first asks one shared function for a win or a block that is one move away. The search stops itself after 600 ms, and the disc starts to fall 500 to 1,000 ms after the turn began. Without an answer after 900 ms, the store replaces the worker and plays the shared function's column, or a random open one.

### AD-4: The game is a guest in its element

- **Binds:** NFR-1 to NFR-5, NFR-9
- **Prevents:** a game that the hub cannot embed, and an open page that breaks when a new version goes out.
- **Rule:** `mount(element)` returns a function that removes everything it started. Whoever calls it gives the element a definite height, the page `100svh`. Only `main.tsx` and `page.css` touch the page around it. The game's outermost element is its only size container (`container-type: size`), and everything inside uses CSS Modules and measures it (`cqi`, `cqb`), never the window. It scrolls by itself (`overflow-y: auto`), because older browsers do not scroll the page to what sticks out of such a container. The contract's `--t-display` and `--page-pad` hold window units, so the game sets both again inside the container, with the same numbers in `cqi`. There is no router: Start and Game are states of the store. The worker starts with the game, and no other file is loaded later. What Chrome 111, Firefox 114 or Safari 16.4 lacks may only add something.

### AD-5: Online play is one folder behind one switch

- **Binds:** NFR-5, NFR-9, FR-15 to FR-23
- **Prevents:** unfinished online play on the live page, and a build for the hub that holds a connection.
- **Rule:** Only `src/online/` opens the connection and touches the address, the history and session storage. The store never imports it, but is handed its function for sending. The build variable `VITE_ONLINE` puts the folder in. It is off by default and for the hub, and goes on for the live page in one commit with the R2 policy of AD-7. CI builds both ways and checks that the build without it holds no connection.

### AD-6: One hostname, two containers [ADOPTED]

- **Binds:** NFR-6, NFR-13, NFR-16, NFR-18
- **Prevents:** names that clash with the owner's other apps, and a way to the room server around the proxy.
- **Rule:** Containers and services have the names of the diagram and publish no port. The room server joins only a container network of its own, whose one other member is the proxy and which has no way out. Both routes exist only on the encrypted entry point. The room server answers `/play` and `/health`, and everything else with 404.

### AD-7: The page's web server sends every header

- **Binds:** NFR-6, NFR-9, NFR-16
- **Prevents:** headers of the proxy that replace those of NFR-9, and a build that its own policy blocks.
- **Rule:** Both routes go without the proxy's shared header set. Caddy sends these with every answer:
  - `Content-Security-Policy: default-src 'none'; script-src 'self'; worker-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`. R2 changes only `connect-src`, to `wss://four.cuatro.dev`.
  - `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security: max-age=31536000`.

  So the build writes no inline script or style and no `data:` address (`assetsInlineLimit: 0`, no module preload polyfill). A test of the built image checks this and the headers. `index.html` is sent with `no-cache`, files with a hash in their name are kept for a year, and an unknown path gives 404 with `no-store`. Caddy writes no access log.

### AD-8: Strict messages, one answer (R2)

- **Binds:** FR-3, FR-17, FR-19 to FR-23, NFR-10, NFR-14, NFR-17
- **Prevents:** a page and a server that read the same message differently.
- **Rule:** "The messages" is complete. Each is one flat JSON object with its name in `type`, in one uncompressed text message. The server reads `v` first, then the rest with `encoding/json/v2`. It refuses unknown fields, and by a check of its own also missing ones and `null`, which the package reads as 0.
  - **Wrong form:** closes the connection, also a column that is not a whole number from 0 to 6. Only a `code` or `token` of the wrong form gets `refused`, like a wrong one. The page ignores a wrong message, and checks each by hand-written code.
  - **Wrong moment:** a message of the right form that does not fit the moment changes nothing and gets the unchanged `state`: old numbers, the other player's turn, a full column, a second `rematch`, an early `more`, a late `renew`. So does `sync`. Until its `confirm` succeeds, a connection may send only its first message, `confirm` and `alive`, and gets no `state`. Anything else closes it, and so does a later `create`, `join` or `return`.
  - **Answers:** every change sends one `state` to each seat. `refused` ends the connection. Close codes mean nothing to the page.

  The tests of both sides read the good and bad examples in `shared/messages.json`. Every change of a message raises `v`.

### AD-9: A seat is taken by `confirm` (R2)

- **Binds:** FR-15, FR-16, FR-17, FR-20, NFR-11, NFR-12
- **Prevents:** a seat taken by a join that the page gave up, and a player locked out by one lost message.
- **Rule:** `create`, `join` and `return` get an `offer` with a new token. The page stores it and sends `confirm`. Only that makes the room, takes the seat, or hands it over and ends the old connection.
  - **Offers** reserve nothing. The first `confirm` for a free seat wins, a later one is refused, and the limits for rooms are checked when the room is made. An offer to `create` or `join` ends with its connection. A `return` whose token still waits for its `confirm` counts as that `confirm`, and ends the connection on which it was offered.
  - **Tokens:** at a return, the old one stays good until a new one is used, in `confirm` or in another `return`. A seat remembers at most four unused ones, and using one ends all others. The server keeps only their hashes.
  - **The page** gives up without an offer to `create` or `join` after 5 seconds, and closes the connection. After `confirm`, a missing answer is a lost connection (AD-10). It shows Game with the first `state`, or as soon as it tries to come back. Session storage holds the token and the last `state`, until the page is refused, the room closes or the player leaves. Before the first `state` it holds `you` instead, 1 after `create` and 2 after `join`, and `hold` counts as 5 minutes. A stored token goes before a code in the address.

### AD-10: Staying connected (R2)

- **Binds:** FR-19, FR-20, FR-23, NFR-12, NFR-15
- **Prevents:** seats lost by a hidden tab, and clocks that differ between two devices.
- **Rule:** The server sends `alive`, and the page answers at once from its message handler, never by a timer. Each side counts the connection as lost after 20 seconds without a message, the page also when one of its messages, `alive` aside, has no answer after 5. Whoever counts it as lost closes it. A connection that ends after a `state` with `closed` is no loss, even while that `state` waits for a landing. A page that wakes up sends `sync`. After a loss it waits a random time of up to 1 second, doubles that limit after each failure up to 15 seconds, and sends `return`, until it is refused or `hold` is over. A try without an `offer` after 5 seconds has failed, also when the connection does not open. It never sends a move again. Times in messages are milliseconds left, measured by the server. The page counts them down itself, and so it also notices the last minute.

### AD-11: One lock per room, due times first (R2)

- **Binds:** FR-16, FR-19 to FR-23, NFR-10, NFR-14, NFR-15
- **Prevents:** two moves in one turn, a move that counts after the time ran out, and a deadlock.
- **Rule:** Every message and every timer goes through one function that locks the room, applies what is due, then the message. What a connection sends, and its end, count only while it holds the seat. If the function fails, it closes this room only, with `closed: fault`. A failure anywhere else ends only its connection. The list of rooms has its own lock, and the two are never held together. Sending never waits: a full queue ends the connection. A closed room sends its last `state`, ends its connections and is gone. A server that stops closes every room with `closed: restart`.

### AD-12: Who gets in, and how much (R2)

- **Binds:** FR-15, FR-17, NFR-11, NFR-13, NFR-15, NFR-16
- **Prevents:** limits that count the proxy instead of the player, and a check that two stories leave to each other.
- **Rule:** Before a connection opens, the server checks the path, the `Origin` by its own exact comparison, the player's address and the connection limits, in this order. The address comes from Cloudflare's `CF-Connecting-IP`, and only from a peer in the configured network of the proxy. Without it, the connection is refused. Without a valid origin and proxy network in its settings, the server does not start, and no setting turns a check off. When the server is full or a limit for rooms or joins is reached, `create` gets `full` and `join` gets `unavailable`. A `return` with a good token never gets `refused`: above the total, a reserve of places serves it alone, and gives `create` and `join` these same answers. When the reserve is full too, a connection is refused before it opens. For the page, a connection turned away before it opens is one failed try (AD-10). Every limit is a setting with the default of the table below, and has a test. The page knows the rows "Sign of life" and "Move, seat, invitation" too, so these change only on both sides.

### AD-13: What the server tells about itself (R2)

- **Binds:** NFR-11, NFR-16, NFR-17, NFR-18
- **Prevents:** personal data in a log line, and an alert that nobody sees.
- **Rule:** One function writes the log: a fixed event name, counts, and a random id per connection. Go's own web server and caught failures log through it, by event name only. What is refused before a connection opens is only counted, in one line a minute. `/health` answers 200, or 503 for 15 minutes after the alert for failed joins, always with an empty body. Only the uptime monitor acts on the 503: the container's own health check accepts both, and the proxy has none.

### AD-14: One workflow, from push to live

- **Binds:** NFR-6, NFR-9, NFR-10, NFR-14, NFR-18
- **Prevents:** a release around the checks, and games that end because only the page changed.
- **Rule:** Every push to main runs all checks, builds the images, starts each new one once under the rules of AD-15, pushes only what got healthy, then deploys, the room server before the page, one run at a time.
  - Page: Biome, types, tests, 80 percent coverage of rules and computer, `npm audit --omit=dev --audit-level=high`.
  - R2, server: `go vet`, tests with the race detector, 80 percent coverage, a short fuzz run, `go mod verify`, `govulncheck`.
  - Both rules: the boards of NFR-10 in `shared/boards.json`.

  The repository variable `DEPLOY` names the images that go out: none at first, then `page`, then `page rooms`. The room server's image is named after the git hash of the folder `server/` and built only when that name is new. A container is replaced only when the digest of its image changed: stop, then start, never two at once. If the new one does not get healthy, the script starts the old digest again and the job fails. The way back from a bad release is a revert.

### AD-15: Few rights for the deploy and the containers

- **Binds:** NFR-9, NFR-18
- **Prevents:** a deploy key that reaches more than this game.
- **Rule:** The key starts one script on the server, once for each image, with its name and digest. The script checks both, accepts only this game's images, and leaves the other container alone. The script and the compose file there belong to the owner, and the workflow cannot change them. The key, the server's host key, the address and the account are secrets of a GitHub environment that only main may use. Workflows run only for a push to main, and their token may only read, except in the job that pushes the images. Base images are pinned to a digest, and npm runs no install scripts. Both containers follow the container rules of NFR-18, the page's from release 1 on. Each gets half a processor, 64 processes and a log of 3 files of 10 MiB, the page 64 MiB and 1,024 open files, the room server 128 MiB and 4,096.

## The state of a game

The same names in the store, in `state`, in tests and in Go. They replace the names of today's store.

| Field | Meaning |
|---|---|
| `game`, `move` | Number of the game in the session, from 1, a restart included. Number of discs on the board |
| `board` | In the page the `Board` of `src/types/game.ts`. In messages and in `shared/` 42 digits, row by row from the top left: 0 empty, 1, 2 |
| `starter`, `turn`, `last` | Player 1 or 2. `turn` is null while no game runs. `last` is the column of the last disc, or null |
| `you` | 1 or 2, null at one screen |
| `result`, `why` | null, `win`, `draw` or `abandoned`. Why it was abandoned: `left`, `time`, `away`, `restart`, `fault`, otherwise null |
| `point`, `score` | Who got the point of this game: 1, 2 or null. The points of player 1 and player 2 |
| Page only | `mode`: `local`, `ai`, R2 `online`, null on Start. `level`: `easy`, `medium`, `hard`. `falling`: a column or null. `question`: null, or what End game will do, `restart` or `leave`. R2 `link`: `open`, `lost` |
| R2: `clock`, `more` | Time left for this move, null while no game runs. How often More time was used in it |
| R2: `away`, `hold` | Whether the friend is away, false while the creator waits. How long this player's seat is held at most, counted from the loss: 5 minutes, while the creator waits `left` and 5 more |
| R2: `rematch`, `invite` | The players who asked for one. `code` and `left` while the creator waits, otherwise null |
| R2: `closed` | null, or why the room closed: `left`, `away`, `unused`, `age`, `restart`, `fault` |

- **Player 1** has the solid discs: Player 1 at one screen, the person against the computer, the creator online. Player 1 starts the first game, online player 2 does (FR-8).
- **Columns** are 0 to 6 from the left, and 1 to 7 only in text.
- **A game runs** while `mode` is set and `result`, `closed` and `invite` are null. After a reload the store starts from session storage, with an empty board, no `clock` and `link` on `lost`, until the next `state`.
- **A room code** is eight characters from `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`. The page makes capitals and removes spaces before it sends one. The link is `https://four.cuatro.dev/#` and the code.

## The messages (R2)

| From the page | Fields | When |
|---|---|---|
| `create`, `join`, `return` | `v`, the version of the messages, now 1. `join` also `code`, `return` also `token` | First message |
| `confirm` | | After an `offer` |
| `move` | `game`, `move`, `column` | This player's turn |
| `more` | `game`, `move` | The last minute of this player's turn |
| `rematch` | `game` | After the end of that game |
| `renew` | | The creator waits, and presses Copy link or Share |
| `leave`, `sync` | | Any time after `confirm` |
| `alive` | | As the answer to `alive` |

| From the server | Fields |
|---|---|
| `offer` | `token` |
| `refused` | `why`: `full` only for `create`, `unavailable` for `join` and `return`, `version` for another `v` |
| `state` | All fields of a game, except those of the page only |
| `alive` | |

```mermaid
sequenceDiagram
  participant T as Teo's page
  participant S as Room server
  participant I as Iris's page
  T->>S: create
  S->>T: offer (token)
  T->>S: confirm
  S->>T: state (invite)
  I->>S: join (code)
  S->>I: offer (token)
  I->>S: confirm
  S->>I: state (game 1, move 0)
  S->>T: state (game 1, move 0)
  I->>S: move (game 1, move 0, column 3)
  S->>I: state (move 1)
  S->>T: state (move 1)
  Note over T,S: Teo loses the connection
  S->>I: state (away)
  T->>S: return (token)
  S->>T: offer (new token)
  T->>S: confirm
  S->>T: state (the whole game)
  S->>I: state (Teo is back)
```

An example of a `state`, in the second game, which player 1 started:

```json
{"type": "state", "you": 1, "game": 2, "move": 3, "board": "000000000000000000000000000000020000011000",
 "starter": 1, "turn": 2, "last": 2, "result": null, "why": null, "point": null, "score": [1, 0],
 "clock": 291000, "more": 0, "away": false, "hold": 300000, "rematch": [], "invite": null, "closed": null}
```

While the creator waits, `invite` is `{"code": "K7MQ2XRT", "left": 540000}`.

## Limits (R2)

| Limit | Value |
|---|---|
| Message from a page | 1 KiB, 100 in a minute with bursts of 10 |
| Control frames | 10 in 10 seconds |
| Messages waiting for one client | 16, and 5 seconds to write one |
| Connections | 1,000 in total, and 50 more for `return`, which must come within 3 seconds. For each address 10 at once and 30 in a minute |
| Rooms | 500 in total. For each address 10 open at once, and 5 new ones in 10 minutes |
| Failed joins | 10 in a minute for each address. The alert comes at 200 in 10 minutes from everyone together, only for codes that were looked up |
| Memory for counting | 10,000 addresses, each forgotten after 10 quiet minutes, the quietest first when it is full, never one with an open connection or room |
| Request headers | 5 seconds, 8 KiB |
| A connection without a room | 10 seconds until its `confirm` |
| Sign of life | Every 10 seconds, lost after 20 |
| Move, seat, invitation | 5 minutes, set back to 5 up to ten times. 5 minutes. 10 minutes |
| Age of a room | 24 hours, checked whenever no game runs, also while the creator waits |
| Shutdown | 10 seconds. The compose file allows 15 |

## Stack

The first story moves the page to these versions, in the order of research.md. Biome comes with the first new screen.

| Name | Version |
|---|---|
| React | 19.3.1 |
| Vite | 8.4.6 |
| Vitest | 5.1.2 |
| TypeScript | 7.1.2 |
| Zustand | 5.1.1 |
| Biome | 2.6.12 |
| Node.js, build only | 24.24 |
| Caddy | 2.11.9, never below 2.11.8 |
| Cuatro token contract | 2.0.0 |
| Go, R2 | 1.27.5, the same in go.mod and in the Dockerfile |
| coder/websocket, R2 | 1.8.17, never below 1.8.16 |

## Deferred

- **How deep each level looks,** and which phone is the mid-range one: a short benchmark before the levels are tuned (FR-13, FR-14).
- **The hub's embed:** which page may frame the game, and how the hub gets the build.
- **Automatic browser tests:** SM-1 and SM-2 are checked by hand.

## What the owner has to do

In this order. Stories 1.6 and 2.9 write the steps into `ops/README.md`. For a step in the hub they name the setting and the check.

**Release 1, before the first deploy**

1. Cloudflare: the hostname in the two bot rules, before its DNS record exists.
2. Cloudflare: TLS 1.2 as the oldest version, one setting for the whole zone, and HTTP always sent on to HTTPS (NFR-9). No feature that changes this hostname's pages or adds a script (NFR-6): check Bot Fight Mode, which has no exception for one hostname.
3. Hub: a placement row in the capacity gate, and the route to the page: encrypted entry point, without the shared header set.
4. Hub: no client address in the proxy's log for this hostname, or for 7 days at most (NFR-17).
5. Server: the compose file, the deploy script, and the key that can start only this script.
6. GitHub: the environment with the secrets of AD-15, the free alerts for known vulnerabilities and, after the first build, the page's image set to public.
7. Cloudflare: the DNS record. GitHub: `DEPLOY` set to `page`. The next push to main is the first release.
8. Uptime service: a monitor for the page. Hub: the entry in the Registry.

**Release 2, before online play is switched on**

9. Server: the room server's own container network, with the proxy as its only other member.
10. Hub: the second route, for `/play` and `/health`, like the first one, without a health check and without read or write timeouts.
11. Hub: this hostname is reachable only through Cloudflare. A request straight to the server gets no answer, over IPv4 and over IPv6 (NFR-13).
12. Server: the room server in the compose file and the script, with the allowed origin and the proxy's network. Hub: the same in the placement row.
13. GitHub: its image set to public, then `DEPLOY` set to `page rooms`. The next push to main puts the room server live, before the switch of step 14. Uptime service: a monitor for `/health`.
14. The switch of AD-5, then one waiting room left alone for nine minutes. If it loses its connection, the switch goes back.
