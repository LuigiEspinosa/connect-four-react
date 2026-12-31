---
title: 'technical research: browser Connect Four'
type: 'technical'
topic: 'browser Connect Four'
decision: 'Which stack, server and feature choices to carry into the PRD and the architecture'
source: 'native run'
status: complete
preset: 'standard'
validation: 'normal'
created: '2026-12-30'
updated: '2026-12-30'
claims_verified: 28
claims_unverified: 31
claims_disputed: 2
claims_overturned: 0
---

# Technical research: browser Connect Four

**Decision this research serves:** Which stack, server and feature choices to carry into the PRD and the architecture.

**Checked:** 61 claims carry a source below: 28 verified by a second source or by the primary artifact, 31 not independently checked, 2 disputed, 0 overturned. "Not independently checked" means that the source was read or seen in a search result, but no second source was consulted or found. The source appendix gives the result for every claim; the text labels only some of them. "(inference)" marks this report's own reasoning.

## Executive summary

**The evidence supports finishing the game on the current stack, with one small server for online rooms and few added libraries.**

- **Stack:** React, Vite, Vitest, TypeScript and Zustand are all alive and have a clear path to their current major versions [1] [2] [3] [5] [10] [11] [12] [13] [15] [17]. The browser itself can do the animation [9], so the GSAP animation library is not needed (inference).
- **Online play:** use coder/websocket, version 1.8.16 or later [20]. Plan for dropped connections from the first day: a kept token, a held seat, and a full snapshot on return [27].
- **Computer opponent:** a small solver in a Web Worker looks realistic by estimate, and five known techniques carry it [42]. It cannot be called unbeatable, because the first player can always win with perfect play [40].
- **Product:** no account, a room link plus a visible code [64] [67], labeled column buttons, which are one of several ways to build the board [65], and status messages that screen readers read aloud [66]. Keep Connect Four and Connect 4 out of the product name [60].

**Biggest caveat:** two things rest on estimates or opinion, not evidence: how strong the opponent can be on a phone, and which way of making it weaker feels fair [46]. Both need a short trial before the difficulty levels are promised, and two sources behind them are past their re-check date [46] [50].

**Scope limit:** the online mode was studied for a Go server from the start. Languages were not compared.

## Front-end stack

**Answer:** nothing in this stack is a dead end. Plan a stepwise move to the current major versions, one tool at a time, and leave the GSAP animation library out.

### Where each tool stands on 2026-12-30

| Tool | Current | What it means |
|---|---|---|
| React | 19.3.1 | 18.3.1, from April 2024, is the last release of 18. The policy still promises security fixes for affected older majors [1]. |
| Vite | 8.4.6 | 8.4 gets regular patches; 7.3 and 8.3 get important fixes and security patches; 6.4 and 8.2 get security patches only [2]. |
| Vitest | 5.1.2 | Needs Vite 6.4 or later and Node 22.12 or later [3]. |
| TypeScript | 7.1.2 | `tsc` is now the native compiler written in Go. 7.1 brought a new programming interface for tools [5]. |
| Zustand | 5.1.1 | Actively maintained. The newest changes touch two optional middlewares only [15]. |
| Node.js | 26 | Active long-term support (LTS). 24 is in maintenance until 2028-04-30, 22 ends on 2027-04-30, and 20 has ended [7]. |

### The order of the upgrades

This order is an inference from the version rules cited in each step. Cover the game rules and the state store with tests before step 1.

1. Set `coverage.include` and move to Vitest 4. Since version 4, the coverage report counts only files that a test loads, unless that setting is there. In one measured project, the coverage figure rose from 43 to 100 percent with no new test [4].
2. Move the Vite React plugin to 5.2, which accepts Vite 4.2 to 8 [11]. Vitest 4 accepts Vite 6 to 8 [17], so both can move before Vite does.
3. Move to Vite 8. It replaces esbuild and Rollup with Rolldown and Oxc, and raises the default browser floor to Chrome 111, Firefox 114 and Safari 16.4 [12].
4. Move the React plugin to 6, which needs Vite 8 [11], and Vitest to 5 [3].
5. Move TypeScript to 6.0, then 7, as Microsoft advises [13]. Versions 6 and 7 no longer include type packages automatically, so each one must be listed [13].

Three moves have no fixed place in that order:

- **React 19** mainly removes old interfaces and tightens some types. A codemod covers most of the replacements [10].
- **Zustand 5.1** changes only two optional middlewares [15].
- **jsdom** has the strictest Node requirement of these tools: jsdom 31.3 needs Node 22.22.2, 24.15 or 26 [14].

### Linting

No stable release of typescript-eslint accepts TypeScript 7. Vite's own React and TypeScript starter pairs TypeScript 7.1 with Oxlint [6]. A project that wants both current TypeScript and a linter can take Oxlint, or Biome, which does not depend on the `typescript` package [6]. A third route keeps TypeScript 6 installed beside 7 for typescript-eslint.

### Animation

- The browser can do a disc drop without a library: `Element.animate()` and its `finished` promise work in every browser that Vite 8 targets by default [9].
- GSAP is free, for commercial use too, but under Webflow's own license, which is not an open source license [8]. Its core adds about 28.5 KB compressed [16]. For one drop and a highlight on the winning line it is not needed (inference).

## Online mode

**Answer:** one small Go service that holds rooms in memory, uses coder/websocket, and treats a dropped connection as normal. Go was the starting point; languages were not compared.

### Library and Go version

- Use coder/websocket. Version 1.8.17 is current, and 1.8.16 is the lowest sensible version because it fixes a high-severity advisory [20]. The public advisory databases did not carry that advisory on 2026-12-30, so a scanner fed by them would stay silent: pin the minimum by hand [20].
- gorilla/websocket is not archived, but it has had no release since June 2024 and no commit since March 2025 [21].
- coder/websocket makes concurrent writes safe with an internal lock, limits an incoming message to 32,768 bytes, and refuses cross-origin browser handshakes by default [22]. The server still authenticates every connection itself, because an origin check is not authentication [22].
- Go 1.27 and 1.26 are the supported releases, at 1.27.5 and 1.26.12 [23].

### Rooms and moves

- The official chat examples of coder/websocket and gorilla/websocket differ on locking (a mutex in one, a single owning goroutine in the other) but agree on the rest: a bounded queue per client, sends that never block, a time limit on every write, and dropping a slow client instead of waiting for it [31]. For two players and a small board, one mutex per room is the smaller design (inference).
- A turn-based server should refuse a move whose state number is not the current one. boardgame.io, a game framework, does this by dropping the move without answering the client [28]. The count of discs played, called the move number below, is a natural state number for one game, and a rematch needs a game number beside it (inference). Answering a refused move with a full snapshot is this report's own design, not something boardgame.io shows.

### Lost connections

- The proven pattern has three parts: a token the client keeps, a seat held for a grace period, and a full state snapshot on return. Colyseus, a game server framework, documents all three, and Photon, Socket.IO and boardgame.io together confirm them [27] [28]. For the grace period, Colyseus suggests about 5 minutes for turn-based games; Photon asks for at least 12 seconds, and a Socket.IO sample uses 2 minutes [27].
- Proxies may close a silent connection. nginx and the AWS load balancer both do so after 60 seconds by default [25]. A server ping at intervals well under 60 seconds is a documented remedy, and it should be tested through the reverse proxy that will be used, because not every vendor says whether ping frames count as activity [25].
- Cloudflare closes idle WebSockets after a time it does not state, and may drop open ones when it releases its own code [32]. Behind it, reconnecting is needed even if the server never restarts (inference).
- **Unverified:** the entry point timeouts of Traefik, a reverse proxy, are not expected to affect a connection once it has switched from HTTP to WebSocket. This rests on reading the source code; no test or maintainer statement was found [26]. One test settles it: hold a silent socket open for more than 180 seconds, which is the default idle timeout of a Traefik entry point [26]. Traefik 3.8 also added read and write timeouts toward the backend. They are off by default and should stay off here [30].

### Restarts and size

- Go's `Shutdown` neither closes nor waits for WebSockets, so the server must tell its players itself [24]. Colyseus shows the pattern in an optional override: warn everyone in each room, wait, then stop [35].
- When two versions of the server run side by side, rooms held in memory are split between them: a returning player may reach the server that does not hold the game (inference). Cloudflare warns of the same effect when there are several origins without session affinity [32]. For one small service, stop the old version before starting the new one, and let the client say plainly when a game is gone (inference).
- **Unverified as a figure:** memory is tens of kilobytes per connection. One vendor measured about 27 KB when idle, and a benchmark under load works out at about 40 KB for coder/websocket [29]. At 40 KB, 1,000 players need about 40 MB, so memory should not drive the choice of host (inference).

### Alternatives that do not pay off here

- WebTransport has worked in the latest version of every major browser since March 2026, but it needs an HTTP/3 server and older devices need a fallback [33].
- WebRTC still needs a server so that players can find each other, and sometimes a relay [34]. It also leaves no neutral party to check moves (inference).
- Cloudflare Durable Objects remove the need to run a server, but not the need for snapshots and reconnecting: a forced code update still cuts connections [36].

## Computer opponent

**Answer:** write a small solver in TypeScript, run it in a Web Worker with a time limit, and build the levels on top of its move scores. Test the feel of the levels with people.

### What the game allows

- Connect Four is solved. With perfect play the first player wins from the center column. The two columns beside the center lead to a draw, and the four outer columns lose [40]. An opponent that never loses is therefore possible only when it moves first: a person who starts and plays perfectly wins (inference).
- There are 4,531,985,219,092 legal positions [41]. A complete result table takes 89.6 GB, so no browser can carry it (inference), while an opening book (a stored table) of all positions after 8 discs has only 184,275 entries [48].

### Which techniques to build

- These five are the ones to build:
  - **alpha-beta search:** skips moves that cannot change the result
  - **center-first order:** tries the strongest columns first
  - **bitboards:** store the board as numbers, so a win check takes a few operations
  - **a transposition table:** remembers positions already solved
  - **ordering by threats:** tries moves that build a line first
- A 2025 research solver uses all five. An older independent one uses alpha-beta, bitboards and a transposition table, plus a move ordering of its own [42].
- One tutorial measured each step: every one of the five made its solver about 5 to 12 times faster, while most other refinements gave about 1.1 to 1.5 times [43]. The steps were not all measured on the same positions. No second source measured the steps one by one.

### Speed on a phone

**Estimate, not a measurement:** exact play from about disc 15 looks practical on a phone. Before that, the search needs a time limit. A short benchmark on a real phone should come before any promise about strength.

| Stage of the game | Average time for one exact solve on a phone |
|---|---|
| Middle game | 12 to 43 ms |
| Late opening | 0.4 to 1.3 seconds |
| Hard opening positions | 20 to 71 seconds |

- Scoring every legal move can take seven solves.
- The estimate multiplies three figures: the tutorial solver's speed [43]; a phone slowdown of 3.7 times, from one published example [47]; and a JavaScript cost between 1 time (assumed, the best case) and 3.5 times (measured for Java, not JavaScript) [50].
- No current JavaScript solver with a published speed was found in two rounds of searching.
- Chrome's developer tools can imitate a mid-range phone, calibrated to the computer in use. They do not replace a real device [47].

### Running it in a worker

- A worker inside one long loop cannot read a cancel message. `terminate()` stops it at once and throws away its memory [44]. Shared memory would also work, but it needs a cross-origin isolated page [51].
- The simplest design is a search that watches the clock and stops itself, with `terminate()` as the fallback, and a move number on each request so that a late answer is ignored (inference).
- Module workers run in Chrome 80, Safari 15 and Firefox 114 or later [45]. Vite bundles a worker written as `new Worker(new URL(...))` when the `new URL()` sits directly inside `new Worker()` and the options are fixed values. An import ending in `?worker` works too [52].

### Levels that feel fair

- **Disputed:** that choosing a slightly worse move from scored moves feels more human than searching less deeply. A chess study found that a depth limit imitates weaker players poorly, but two engine authors dislike random weaker moves, and no source tested either method with Connect Four players [46]. Treat it as a design bet and check it by playing.
- In a sample of reviews of one older app, filtered for words about difficulty and mostly from 2020 and 2021, people complain about a computer that is predictable, repeats itself, or misses an obvious block. In a second app, 8 of 150 reviews praise the challenge and 9 call it too easy or too hard [49]. Three cheap rules follow (inference): always take a win that is one move away, always block a loss that is one move away, and vary the choice between equally good moves.

## Product

**Answer:** let people play at once, share a room by link and code, and make the board work without color, without a mouse and without sight of the screen. Keep the trademarked name out of the product name.

### What live games offer

- Starting without an account and playing a friend through a link or code are both common in current browser versions of the game [64]. The sample is small and leans toward games that offer this, so it gives no percentage.
- First-player advantage is handled by alternating: one site swaps colors on every rematch, and a comparable Reversi game has an option to alternate the start [72].
- Some games add a best-of series, a sound switch, or an undo control [73]. No source showed how much players value them.
- **Weak evidence, one or two voices each:** players complain about ads, about losing on a clock they did not understand, about a disconnect counted as a loss, and about opponents who leave without losing [71]. A room for friends with a clear message on every ending avoids most of this (inference).

### Accessibility

- The rules that shape this game, from the Web Content Accessibility Guidelines (WCAG) 2.2: discs must differ by more than color, slots and discs need a contrast of 3 to 1, everything must work from the keyboard with a visible focus, targets need at least 24 by 24 pixels, and players must be able to turn a time limit off, adjust it or extend it [68]. The last two have exceptions, and a turn clock between two live players may be one.
- **Disputed as the only pattern, sound as a choice:** one labeled button per column. It follows the general advice to prefer native elements, and one game built for screen readers ships it, but another live game ships a grid role instead [65]. No game was tested with a screen reader here.
- Announce moves, turns and results as whole sentences in a `role="status"` region. Such a region is "polite", meaning that a screen reader does not interrupt itself to read it, and it is read as one message [66].
- Keep focus on the column after a move. One publisher had to fix this in December 2026, and Lichess changed its board so that a player returns to the last square used [69]. Replace "waiting" text with a new message instead of removing it [66].

### Sharing a room

The browser's share sheet covers the main phone browsers but not desktop Firefox [67]. Offer it where it exists, and always show the room code with a copy link button.

### Names

- CONNECT FOUR and CONNECT 4 are live US registrations of Hasbro for physical games [60]. A further US application, for television and multimedia entertainment, is pending; the site refused the request for a second check, so this claim stays unverified [61]. A search result also shows an EU record; whether it is still in force is unknown [70].
- **Unverified:** "Find Four", the name chosen for this game, appears as an everyday alias for Connect Four, and two web searches found no trademark for it [62]. No register was searched for it: the EU, UK and World Intellectual Property Organization (WIPO) sites could not be read by automated request [70], and the US register was searched only for the Hasbro names. A person should search them once before launch.
- US copyright does not cover a game's idea, name or way of playing [63]. Rules text and artwork can be protected [63], so write and draw your own.
- This is research, not legal advice.

## What the findings show together

Everything in this section is this report's own reasoning on top of the cited facts (inference).

- **Alternating the start answers the first player's advantage** [40]. It makes online rooms fair over two games. Against the computer it shares the advantage too, but it does not make "unbeatable" true.
- **One move number protects both modes.** The server needs it to refuse stale moves [28], and the page needs it to ignore a late answer from the worker, which cannot be interrupted by a message [44]. Add a game number for rematches and the same rule serves everywhere.
- **The platform covers three needs without a library.** The animation API [9] and Web Workers [45] are in all current browsers, and the share sheet [67] is in most, but not in desktop Firefox.
- **A clock must be explained and adjustable.** Online rooms need time limits so that seats are released [27], accessibility rules ask that most limits can be adjusted [68], and at least one player complaint is about losing on a clock [71].

## Recommendations

### For the PRD

| Recommendation | Goes into | Confidence and basis |
|---|---|---|
| Give each player a seat token, hold the seat of a player whose connection drops, and send a full snapshot on return | PRD, architecture | High for the pattern [27]; the holding time is a product choice |
| Make levels by choosing among scored moves, never missing a win, or a block, that is one move away, and test them with people | PRD, UX | Low for the feel: that claim is disputed [46] |
| Do not promise an unbeatable level | PRD | High [40] |
| Alternate who starts between two people, online and at one screen | PRD | High for the advantage [40]; medium for the practice [72] |
| Use labeled column buttons, whole-sentence status messages, and a second cue in addition to color | PRD, UX | High for how the status role works [66] and for the color rule [68]; its use for a game is an inference; the button pattern is one of several [65] |
| Offer the share sheet where it exists, and always a visible code and a copy link button | PRD, UX | High [67] |
| Keep Connect Four and Connect 4 out of the product name, write your own rules text and draw your own art, and have a person search the registers for the chosen name | PRD | High for the US records [60] and the copyright rule [63]; the chosen name is unverified [62] |
| Meet the WCAG rules named above for contrast, keyboard, visible focus and target size, and keep focus on the column after a move | PRD, UX | High for the rules [68]; medium for the focus rule [69] |
| Explain any time limit to the player, and settle whether the turn clock can be adjusted | PRD, UX | High for the rule [68], though a clock between two live players may be an exception; low for the complaint [71]; joining them is an inference |

### For the architecture, the UX and the epics

| Recommendation | Goes into | Confidence and basis |
|---|---|---|
| Cover the game rules and the state store with tests, then move to the current major versions one tool at a time, with a check after each step | Architecture, epics | High for the versions [1] [2] [3] [5]; the order is an inference |
| Set `coverage.include` before choosing a coverage threshold | Architecture | High [4] |
| Use Oxlint or Biome if a linter is added together with TypeScript 7 | Architecture | High that typescript-eslint does not fit today [6] |
| Animate with the browser's own API and leave GSAP out | Architecture, UX | High for support [9]; "enough for this game" is an inference |
| Use coder/websocket 1.8.16 or later on a supported Go version | Architecture | High [20] [23] |
| Hold rooms in memory, one mutex per room, with bounded queues and no blocking sends | Architecture | Medium: the examples agree on the queues [31], the mutex is an inference |
| Refuse any move that does not carry the current move number | Architecture | High for the check [28]; the number itself is an inference |
| Send a server ping at intervals well under 60 seconds and test it through the real proxy | Architecture | High for the need [25]; how Traefik treats a silent socket is unverified [26] |
| Tell players before a restart, and never run two copies of the room server at once | Architecture | High that Go does not do this by itself [24]; the second half is an inference |
| Build the solver with the five techniques, with a time limit inside the worker | Architecture | High for the techniques [42]; the speed on a phone is an estimate |
| Check every connection on the server by its room code or seat token, whatever its origin | Architecture | High that an origin check is not authentication [22]; the means are an inference |

## Open questions

| Question | What would answer it |
|---|---|
| How fast is the solver on a mid-range phone, in plain JavaScript? | A benchmark on a real phone, before the levels are fixed |
| Which way of weakening the opponent feels fair? | A short playtest of two versions |
| Does Traefik leave a silent WebSocket open? | One test: hold a silent socket for more than 180 seconds behind the real proxy |
| Do WebSocket ping frames keep a Cloudflare connection open? | The same test through Cloudflare, with ping frames as the only traffic |
| Is the chosen name free in the US, EU, UK and WIPO registers? | One interactive search by a person |
| Who starts against the computer? Is a score kept between visits? Does the first release include a series, a sound switch or an undo [73]? | No source was found: these are product choices |
| Do column buttons work well with the main screen readers? | A test with NVDA and VoiceOver on the finished board |

## Source appendix

Every source was accessed on 2026-12-30. "Living" means the page carries no date. The last column gives confidence, then the result of the independent check. Numbers run in blocks: 1 to 17 front end, 20 to 36 online, 40 to 52 opponent, 60 to 73 product. The gaps are not missing rows.

| [n] | Claim or finding | Publisher | Published | Accessed | Confidence |
|---|---|---|---|---|---|
| [1] | React 19.3.1 is current; 18.3.1 is the last 18; security fixes promised for affected majors | [React team](https://react.dev/community/versioning-policy), [endoflife.date](https://endoflife.date/api/v1/products/react) | living | 2026-12-30 | high, verified |
| [2] | Vite 8.4.6 is current; which lines get which patches | [Vite team](https://vite.dev/releases), [Vite team, release rules](https://raw.githubusercontent.com/vitejs/vite/main/docs/releases.md) | living | 2026-12-30 | high, verified |
| [3] | Vitest 5.1.2 is current and needs Vite 6.4 and Node 22.12 or later | [Vitest team](https://raw.githubusercontent.com/vitest-dev/vitest/v5.1.2/packages/vitest/package.json) | 2026-11-25 | 2026-12-30 | high, verified |
| [4] | Since Vitest 4, coverage counts only loaded files unless coverage.include is set | [Vitest team](https://v4.vitest.dev/guide/migration), [Supercov](https://supercov.com/blog/vitest-coverage-all-files) | 2026-12-24 | 2026-12-30 | high, verified |
| [5] | TypeScript 7.1.2 is stable, native, and has a new programming interface | [Microsoft](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/), [PkgPulse](https://www.pkgpulse.com/guides/tsgo-vs-tsc-typescript-7-go-compiler-2026) | 2026-12-17 | 2026-12-30 | high, verified |
| [6] | No stable typescript-eslint accepts TypeScript 7; Vite's React starter uses Oxlint | [typescript-eslint](https://raw.githubusercontent.com/typescript-eslint/typescript-eslint/main/packages/typescript-eslint/package.json), [Vite team](https://raw.githubusercontent.com/vitejs/vite/main/packages/create-vite/template-react-ts/package.json), [npm registry, Biome](https://registry.npmjs.org/@biomejs/biome) | living | 2026-12-30 | high, verified |
| [7] | Node.js support dates | [Node.js](https://raw.githubusercontent.com/nodejs/Release/main/schedule.json), [endoflife.date](https://endoflife.date/api/v1/products/nodejs) | living | 2026-12-30 | high, verified |
| [8] | GSAP is free for commercial use under a license that is not open source | [Webflow](https://gsap.com/community/standard-license/), [CloudsPress](https://www.cloudspress.com/gsap-is-free-for-commercial-use-with-one-important-license-exception/) | 2025-05-30 | 2026-12-30 | high, verified |
| [9] | Element.animate() and Animation.finished work in every browser of Vite 8's default floor | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Animation/finished), caniuse feature data, address left out because it runs through a personal account | living | 2026-12-30 | high, verified |
| [10] | What React 19 removes and changes | [React team](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) | 2024-04-25 | 2026-12-30 | high, unverified |
| [11] | The Vite React plugin: 5.2.0 accepts Vite 4.2 to 8, 6.x needs Vite 8 | [npm registry](https://registry.npmjs.org/@vitejs/plugin-react) | 2026-12-22 | 2026-12-30 | high, unverified |
| [12] | What Vite 8 replaces, and its browser floor | [Vite team](https://vite.dev/guide/migration) | living | 2026-12-30 | high, unverified |
| [13] | TypeScript 7 defaults, and the advice to pass through 6.0 | [Microsoft](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) | 2026-07 | 2026-12-30 | high, unverified |
| [14] | jsdom 31.3 sets the strictest Node floor | [npm registry](https://registry.npmjs.org/jsdom) | 2026-12-13 | 2026-12-30 | high, unverified |
| [15] | Zustand 5.1.1 is current; 5.1 changed only two middlewares | [Zustand maintainers](https://github.com/pmndrs/zustand/releases/tag/v5.1.0), [Zustand maintainers, 5.1.1](https://github.com/pmndrs/zustand/releases/tag/v5.1.1) | 2026-12-22 | 2026-12-30 | high, unverified |
| [16] | GSAP 3.15.1 core is 28,511 bytes compressed | [npm registry, measured](https://registry.npmjs.org/gsap) | 2026-11-04 | 2026-12-30 | high, unverified |
| [17] | Vitest 4.1.12 accepts Vite 6, 7 or 8 | [npm registry](https://registry.npmjs.org/vitest) | 2026-10-15 | 2026-12-30 | high, unverified |
| [20] | coder/websocket 1.8.17 is current; 1.8.16 fixes a high-severity advisory | [Go module proxy](https://proxy.golang.org/github.com/coder/websocket/@latest), [Coder advisory](https://github.com/coder/websocket/security/advisories/GHSA-33vc-2298-wqj8) | 2026-12-18 | 2026-12-30 | high, verified |
| [21] | gorilla/websocket is dormant, not archived | [GitHub API](https://api.github.com/repos/gorilla/websocket) | 2025-03-19 | 2026-12-30 | high, verified |
| [22] | coder/websocket: safe concurrent writes, 32,768-byte default limit, cross-origin refused by default | [Coder, accept.go](https://raw.githubusercontent.com/coder/websocket/v1.8.17/accept.go), [Coder, read.go](https://raw.githubusercontent.com/coder/websocket/v1.8.17/read.go), [websocket.org](https://websocket.org/guides/languages/go/) | 2026-12-18 | 2026-12-30 | high, verified |
| [23] | Go 1.27.5 and 1.26.12 are the supported releases | [Go project](https://go.dev/dl/?mode=json), [endoflife.date](https://endoflife.date/api/go.json) | 2026-12-08 | 2026-12-30 | high, verified |
| [24] | Go's Shutdown neither closes nor waits for WebSockets | [Go project, server.go](https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/server.go) | 2026-12-08 | 2026-12-30 | high, verified |
| [25] | Proxies may close a silent WebSocket, by default after 60 seconds | [nginx](https://nginx.org/en/docs/http/websocket.html), [AWS](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html) | living | 2026-12-30 | high, verified |
| [26] | Traefik entry point timeouts do not affect a WebSocket after its upgrade | [Traefik, proxy.go](https://raw.githubusercontent.com/traefik/traefik/v3.8.2/pkg/proxy/httputil/proxy.go), [Go project, reverseproxy.go](https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/httputil/reverseproxy.go), [Traefik, entry points](https://doc.traefik.io/traefik/reference/install-configuration/entrypoints/) | 2026-12-10 | 2026-12-30 | medium, unverified |
| [27] | Reconnect pattern: kept token, held seat, full snapshot | [Colyseus](https://docs.colyseus.io/room/reconnection), [Photon](https://doc.photonengine.com/realtime/current/troubleshooting/analyzing-disconnects), [Socket.IO](https://socket.io/docs/v4/connection-state-recovery) | living | 2026-12-30 | high, verified |
| [28] | boardgame.io drops an action whose state number is not current | [boardgame.io, master.ts](https://raw.githubusercontent.com/boardgameio/boardgame.io/main/src/master/master.ts) | living | 2026-12-30 | high, verified |
| [29] | Memory per connection is tens of kilobytes | [Centrifugal Labs](https://centrifugal.dev/blog/2026/08/17/tuning-idle-connections), WebSocket benchmark README, address left out because it runs through a personal account | 2026-08-17 | 2026-12-30 | medium, unverified |
| [30] | Traefik 3.8 adds backend read and write timeouts, off by default | [Traefik docs](https://github.com/traefik/traefik/blob/v3.8.2/docs/content/reference/routing-configuration/http/load-balancing/serverstransport.md) | 2026-12-10 | 2026-12-30 | high, unverified |
| [31] | Both official chat examples use bounded queues, sends that never block, write limits, and drop slow clients | [Coder example](https://github.com/coder/websocket/blob/HEAD/internal/examples/chat/chat.go), [Gorilla example](https://github.com/gorilla/websocket/tree/HEAD/examples/chat) | living | 2026-12-30 | high, unverified |
| [32] | Cloudflare closes idle WebSockets, may drop open ones on its own releases, and may reconnect a client to another origin when there are several without session affinity | [Cloudflare](https://developers.cloudflare.com/network/websockets/) | living | 2026-12-30 | high, unverified |
| [33] | WebTransport is Baseline 2026 and needs HTTP/3 | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API) | 2026-11-13 | 2026-12-30 | high, unverified |
| [34] | WebRTC needs a signaling server and sometimes a relay | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Protocols), [MDN, signaling](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Signaling_and_video_calling) | living | 2026-12-30 | high, unverified |
| [35] | Colyseus warns rooms and waits before it stops | [Colyseus](https://docs.colyseus.io/server/graceful-shutdown) | living | 2026-12-30 | high, unverified |
| [36] | Durable Objects: a forced code update disconnects WebSockets, and hibernation resets memory | [Cloudflare](https://developers.cloudflare.com/durable-objects/best-practices/websockets/) | living | 2026-12-30 | high, unverified |
| [40] | Perfect play: center wins, the two beside it draw, the outer four lose | [arXiv](https://arxiv.org/html/2507.05267v1), [gamesolver.org](https://connect4.gamesolver.org/solve?pos=) | 2025-07 | 2026-12-30 | high, verified |
| [41] | 4,531,985,219,092 legal positions | [OEIS](https://oeis.org/A212693), [arXiv](https://arxiv.org/html/2507.05267v1) | 2025-07 | 2026-12-30 | high, verified |
| [42] | The five solver techniques worth building. The second solver is an older hobby project whose address is left out because it contains a name | [arXiv](https://arxiv.org/html/2507.05267v1) | 2025-07 | 2026-12-30 | high, verified |
| [43] | Measured gain and speed of each solver step, parts 3 to 12 | [gamesolver.org, part 3](http://blog.gamesolver.org/solving-connect-four/03-minmax/), [part 12](http://blog.gamesolver.org/solving-connect-four/12-lower-bound-transposition-table/) | undated | 2026-12-30 | medium, unverified |
| [44] | A busy worker cannot read messages; terminate() stops it at once | [WHATWG](https://html.spec.whatwg.org/multipage/workers.html), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Worker/terminate) | living | 2026-12-30 | high, verified |
| [45] | Module workers from Chrome 80, Safari 15, Firefox 114 | [MDN data](https://github.com/mdn/browser-compat-data), [Mozilla](https://www.mozilla.org/en-US/firefox/114.0/releasenotes/), [WebKit](https://webkit.org/blog/11989/new-webkit-features-in-safari-15/) | living | 2026-12-30 | high, verified |
| [46] | A lower-scored move feels more human than a shallower search | [Game Developer](https://www.gamedeveloper.com/programming/intelligent-mistakes-how-to-incorporate-stupidity-into-your-ai-code), [arXiv, Maia](https://arxiv.org/abs/2006.01855), [TalkChess](https://talkchess.com/viewtopic.php?p=605447) | 2020-06 | 2026-12-30 | low, disputed |
| [47] | Chrome's calibrated phone throttling, 3.7x in one example, does not replace a device | [Chrome for Developers](https://developer.chrome.com/blog/devtools-grounded-real-world), [Microsoft](https://learn.microsoft.com/en-us/microsoft-edge/devtools/settings/throttling) | 2025-04-04 | 2026-12-30 | high, verified |
| [48] | Full result table 89.6 GB; 184,275 positions in an 8-disc book | [arXiv](https://arxiv.org/html/2507.05267v1) | 2025-07 | 2026-12-30 | high, unverified |
| [49] | What app reviews say about difficulty | [App Store, largest app](https://apps.apple.com/us/app/id604921715), [App Store, older app](https://apps.apple.com/us/app/id1106220562) | 2026-12 | 2026-12-30 | medium, unverified |
| [50] | Java took 3.5 times as long as C on one Connect Four engine, a stand-in for the cost of JavaScript | README of the Score4 engine, address left out because it contains a name | 2022-12 | 2026-12-30 | low, unverified |
| [51] | Shared memory needs a cross-origin isolated page | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer) | living | 2026-12-30 | high, unverified |
| [52] | Two worker forms Vite can bundle | [Vite](https://vite.dev/guide/features) | living | 2026-12-30 | high, unverified |
| [60] | CONNECT FOUR and CONNECT 4 are live US registrations of Hasbro in class 28 | [USPTO, CONNECT FOUR](https://tsdr.uspto.gov/statusview/sn73019915), [USPTO, CONNECT 4](https://tsdr.uspto.gov/statusview/sn76660213), [Furm](https://furm.com/trademarks/connect-4-76660213) | living | 2026-12-30 | high, verified |
| [61] | A US class 41 application for CONNECT 4 is pending | [USPTO](https://tsdr.uspto.gov/statusview/sn98347444) | living | 2026-12-30 | medium, unverified |
| [62] | Find Four is an everyday alias (Wikipedia). Two web searches on 2026-12-30 found no trademark for it | [Wikipedia](https://en.wikipedia.org/wiki/Connect_Four) | living | 2026-12-30 | low, unverified |
| [63] | US copyright does not cover a game's idea, name or way of playing | [US Copyright Office](https://www.copyright.gov/register/tx-games.html), [Cornell LII](https://www.law.cornell.edu/uscode/text/17/102) | living | 2026-12-30 | high, verified |
| [64] | Play without an account and private rooms by link or code are common | [Playnook](https://playnookgames.com/games/connectfour), [papergames.io](https://papergames.io/en/connect4), [FourRow](https://fourrow.com/) | living | 2026-12-30 | high, verified |
| [65] | One labeled button per column is the accessible pattern | [Playnook](https://playnookgames.com/accessible-games), [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA), [Mungomash](https://mungomash.com/games/four-in-a-row/) | 2026-12 | 2026-12-30 | medium, disputed |
| [66] | role="status" with whole sentences suits moves, turns and results | [W3C WAI](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role) | living | 2026-12-30 | high, verified |
| [67] | The share sheet covers phone browsers, not desktop Firefox | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share), caniuse feature data, address left out because it runs through a personal account | living | 2026-12-30 | high, verified |
| [68] | WCAG 2.2 rules on color, contrast, keyboard, target size and time limits | [W3C](https://www.w3.org/TR/WCAG22/) | 2024-12-12 | 2026-12-30 | high, unverified |
| [69] | Two accessible games repaired where focus or the player's place goes | [Playnook](https://playnookgames.com/accessible-games), [Lichess](https://lichess.org/page/blind-mode-changelog) | 2026-12 | 2026-12-30 | high, unverified |
| [70] | An EU record for CONNECT 4 appears in search results; the EU, UK and WIPO registers could not be read by automated request | [Trademark Elite](https://www.trademarkelite.com/europe/trademark/trademark-detail/009483331/CONNECT-4), [UK IPO](https://trademarks.ipo.gov.uk/ipo-tmtext), [EUIPO](https://euipo.europa.eu/eSearch/), [WIPO](https://branddb.wipo.int/en/quicksearch) | living | 2026-12-30 | medium, unverified |
| [71] | Player complaints: ads, clocks, lost connections, leavers | [Google Play listing](https://play.google.com/store/apps/details?id=com.donkeycat.fourinarow), [App Store listing](https://apps.apple.com/us/app/id681144299), [second Google Play listing](https://play.google.com/store/apps/details?id=com.mobirix.connectfour) | 2026-11 | 2026-12-30 | low, unverified |
| [72] | Games alternate who starts | [Rare Pike](https://rarepike.com/connect-four/), [GNOME](https://help.gnome.org/iagno/alternate.html) | living | 2026-12-30 | medium, unverified |
| [73] | Some games offer a series, a sound switch or an undo control | [Playnook](https://playnookgames.com/games/connectfour), [Math is Fun](https://www.mathsisfun.com/games/connect4.html), [Connect 4 Solver](https://connect4.gamesolver.org/en/) | living | 2026-12-30 | high, unverified |

## Staleness map

Living pages, versions, ecosystem facts and settled facts count from the day they were checked. Landscape and pattern claims count from their publication date. A row marked "due" is older than its window: use it with care.

| Kind and window | Re-check by | Rows | State |
|---|---|---|---|
| Patterns, 24 months | 2022-06-01 | 46 | due |
| Landscape, 12 months | 2023-12-01 | 50 | due |
| Versions and compatibility, 1 month | 2027-01-30 | 1, 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 20, 22, 23, 26, 30, 33, 45, 51, 52, 67 | fresh |
| Patterns, 24 months | 2027-04-04 | 47 | fresh |
| Ecosystem, 6 months | 2027-06-30 | 6, 8, 21 | fresh |
| Patterns, 24 months | 2027-07-01 | 42 | fresh |
| Landscape, 12 months | 2027-08-17 | 29 | fresh |
| Landscape, 12 months | 2027-11-01 | 71 | fresh |
| Landscape, 12 months | 2027-12-01 | 49 | fresh |
| Landscape, 12 months | 2027-12-30 | 60, 61, 62, 64, 70, 73 | fresh |
| Patterns, 24 months | 2028-12-01 | 65, 69 | fresh |
| Patterns, 24 months | 2028-12-08 | 24 | fresh |
| Patterns, 24 months | 2028-12-30 | 25, 27, 28, 31, 32, 34, 35, 36, 44, 66, 72 | fresh |
| Settled facts, 10 years | 2036-12-30 | 40, 41, 43, 48, 63, 68 | fresh |
