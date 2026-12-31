# Digest: the computer opponent in a browser Connect Four game (round 1)

All sources accessed 2026-12-30. Board is 7 columns by 6 rows unless stated.

**How each source was read.** "Read" means the page was fetched and the relevant passages were read as excerpts, not end to end. "Snippet" means only a search result summary was seen and the page itself was not opened: snippet claims are capped at medium confidence and should be opened before anything rests on them.

## Claims

### The game itself

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C1 | The game was first weakly solved in a result announced on 1988-10-01. A second, independent solution was announced 15 days later. | the 8-ply dataset author's page (address left out, it contains a name) (read); same account in https://arxiv.org/html/2507.05267v1 (read) | 8-ply dataset author's page; arXiv | not shown; 2025-07 | 2026-12-30 | high | landscape |
| C2 | With perfect play the first player wins on ply 41 by opening in the center column. Confirmed by computation in the 2025 paper. | https://arxiv.org/html/2507.05267v1 (read) | arXiv (TU Wien) | 2025-07 | 2026-12-30 | high | landscape |
| C3 | Result by opening column with perfect play: center is a first-player win, the two columns next to the center are draws, the four outer columns let the second player force a win. | https://en.wikipedia.org/wiki/Connect_Four (snippet) | Wikipedia | not shown | 2026-12-30 | medium | landscape |
| C4 | The author of the 8-ply dataset built a database of all 8-ply positions with their theoretical result, which took about 40,000 hours on Sun and SGI workstations. With it, any position can be evaluated in seconds. A subset of 67,557 unfinished, unforced positions is available as a public dataset. | the 8-ply dataset author's page (address left out, it contains a name) (read) | 8-ply dataset author's page | not shown (workstation-era timing) | 2026-12-30 | high | performance/scale |
| C5 | A 2025 paper produced a full win, draw, loss look-up table: 89.6 GB, 47 hours, one CPU core, 128 GB of memory. The paper also reports that it confirms the position counts published on the 8-ply dataset author's page. | https://arxiv.org/html/2507.05267v1 (read) | arXiv | 2025-07 | 2026-12-30 | high | performance/scale |

### Solver techniques and timings

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C6 | The 2025 paper's alpha-beta search needs 128 seconds from the empty board without its table, and 9.2 seconds with it. Without the table it explores 6 times as many positions. The CPU model and the thread count of this run were not in the passages read. | https://arxiv.org/html/2507.05267v1 (read) | arXiv | 2025-07 | 2026-12-30 | high for the figures, medium for comparing them with other machines | performance/scale |
| C7 | That search combines bitboards, a transposition table that uses mirror symmetry and always overwrites, move ordering by distance to the center and by number of threats created, and early detection of decided positions such as a double threat. | https://arxiv.org/html/2507.05267v1 (read) | arXiv | 2025-07 | 2026-12-30 | high | pattern |
| C8 | The paper's opening book scores all 184,275 8-ply positions. Generating it took 5 h 11 min on 16 cores, with help from the large table. | https://arxiv.org/html/2507.05267v1 (read) | arXiv | 2025-07 | 2026-12-30 | high | performance/scale |
| C9 | The finished gamesolver.org solver (part 12 of the tutorial) runs at about 11 to 13 million positions per second in exact-score mode. Mean per position solved: End-Easy 4.568 microseconds (51 positions), Middle-Medium 3.212 ms (39,900), Begin-Medium 96.63 ms (1,201,000), Begin-Hard 5.490 s (65,920,000). Hardware and year were not in the passages read. | http://blog.gamesolver.org/solving-connect-four/12-lower-bound-transposition-table/ (read) | gamesolver.org, author's own tutorial | not shown | 2026-12-30 | high for the figures, low for transfer to other hardware | performance/scale |
| C10 | Asking only for win, draw or loss (the tutorial's "weak" mode) helps on hard positions and hurts on some easy ones: Begin-Hard 3.149 s and 38,120,000 positions, but Begin-Easy 1.870 ms against 254.6 microseconds in exact-score mode. | http://blog.gamesolver.org/solving-connect-four/12-lower-bound-transposition-table/ (read) | gamesolver.org | not shown | 2026-12-30 | high | performance/scale |
| C11 | A Rust solver author got about a 3.3x speedup by ignoring, in the cache key, the color of discs that can no longer be part of any four. The same author warns that not every bit trick repays its cost. | the solver author's blog, address left out because it contains a name (read) | personal blog of the solver's author | not shown | 2026-12-30 | medium (one author, hardware not given) | performance/scale |
| C12 | A Go solver claims more than 4 million boards per second on a regular laptop. | a Go package page, address left out because it runs through a personal account (snippet) | project README | not shown | 2026-12-30 | low | performance/scale |

### JavaScript, WebAssembly and phones

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C13 | A tic-tac-toe bitboard tutorial reports that its ordinary JavaScript grid operations were consistently faster than the equivalent BigInt bitwise operations. Different game, no figures seen. | https://objetos.github.io/docs/demos/ttt_bb (snippet) | course material | not shown | 2026-12-30 | low | performance/scale |
| C14 | The chess library chessops represents 64-bit boards as two 32-bit numbers in JavaScript, which is the alternative to BigInt. | a documentation mirror for chessops, address left out because it contains a name (snippet) | documentation mirror for chessops | not shown | 2026-12-30 | medium | pattern |
| C15 | At least one packaged Connect Four solver, written in Rust, ships WebAssembly bindings. | https://lib.rs/crates/connect-four-ai (snippet) | lib.rs crate page | not shown | 2026-12-30 | medium | ecosystem |
| C16 | On single-core speed, mid-tier Android phones (300 to 350 USD) are more than 3.5 times slower than contemporary iPhones, and low-end ones (100 to 150 USD) are 9 times slower. The two groups are more than two thirds of new device sales in the author's segments. The baseline is an iPhone, not a desktop. | https://infrequently.org/2025/11/performance-inequality-gap-2026/ (read) | the author's own site, from Geekbench 6 and GSMArena data | 2025-11 | 2026-12-30 | high for the ratios (about 13 months old, just past the 12-month bar) | performance/scale |
| C17 | The same analysis says JavaScript-heavy pages track single-core speed closely, and that low-cost phones have had no meaningful CPU gain since 2020. | https://infrequently.org/2025/11/performance-inequality-gap-2026/ (read) | Infrequently Noted (author's own site) | 2025-11 | 2026-12-30 | medium (one author's analysis) | performance/scale |
| C18 | Shopify's developer docs recommend a 4x CPU slowdown in desktop dev tools as an approximation of a mid-range Android phone (Moto G Power class), and note that emulation does not reproduce thermal throttling. | https://shopify.dev/docs/storefronts/themes/best-practices/performance/improve-mobile-page-load-speed (snippet) | Shopify developer docs | not shown | 2026-12-30 | medium | performance/scale |

### Web Worker with Vite

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C19 | Vite's recommended form is `new Worker(new URL('./worker.js', import.meta.url))`, optionally with `{ type: 'module' }`. Detection works only when `new URL()` sits directly inside `new Worker()` and every option is a static literal. | https://vite.dev/guide/features (read) | Vite official docs | live docs, version not captured | 2026-12-30 | high | version/compatibility |
| C20 | With the `?worker` import form, the worker is a separate chunk in the production build by default, or can be inlined with `?worker&inline`. ESM imports inside the worker rely on native browser support in development and are compiled away in production. | https://vite.dev/guide/features (read) | Vite official docs | live docs, version not captured | 2026-12-30 | high | version/compatibility |

### Difficulty that feels fair

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C21 | A game programmer's essay argues that weakening an opponent by cutting its computation produces mistakes no human would make, which breaks the illusion of a real opponent. | https://www.gamedeveloper.com/programming/intelligent-mistakes-how-to-incorporate-stupidity-into-your-ai-code (read) | Game Developer | about 2009-03 (dated from a Slashdot link of 2009-03-18) | 2026-12-30 | medium (practitioner essay, far past the 2-year pattern bar) | pattern |
| C22 | The essay's alternative, used for poker opponents: every level runs the same full evaluation, then weaker ones deliberately pick a lesser move as long as it does not look stupid. | same page as C21 (read) | Game Developer | about 2009-03 | 2026-12-30 | medium | pattern |
| C23 | The same article reports that people playing a computer dislike an open handicap and prefer a full board against an opponent near their own level. | same page as C21 (read) | Game Developer, relaying a computer chess expert | about 2009-03 | 2026-12-30 | medium | pattern |
| C24 | A Stanford student project ran a skill-adjusted minimax search and then a blunder parameter that chooses between the best and a lesser move. | https://web.stanford.edu/class/aa228/reports/2018/final9.pdf (snippet) | Stanford course report | 2018 | 2026-12-30 | low (student work, not opened) | pattern |
| C25 | A game team replaced its opponent with random moves, saw better retention, and later brought the serious opponent back at higher levels. | https://code.tutsplus.com/making-ai-fun-when-good-enough-is-good-enough--cms-23460a (snippet) | Tuts+ | not shown | 2026-12-30 | low | pattern |
| C26 | In the few app store reviews surfaced for four-in-a-row games, the usual complaint is that the computer is too easy even on its hard setting. A smaller number say a level can never be beaten. | https://apps.apple.com/us/app/four-in-a-row-expert-ai/id1149461817?uo=4 and sibling listings (snippet) | Apple App Store user reviews | not shown | 2026-12-30 | low (a handful of reviews, not a count) | landscape |

## Inferences (mine, not sourced facts)

- **I1. The full table cannot ship to a browser.** 89.6 GB (C5) rules it out on size alone.
- **I2. An 8-ply opening book could ship.** 184,275 entries (C8) x 5 bytes = 921,375 bytes, about 0.9 MB before compression. The 5 bytes (4 for a key, 1 for a score) are my assumption.
- **I3. Generating such a book is an offline job.** 5 h 11 min = 18,660 s; x 16 cores = 298,560 core-seconds; / 184,275 = about 1.6 core-seconds per position, and that is with the large table helping.
- **I4. Phone estimate, mostly a guess.** Take 12 million positions per second (C9), divide by 4 for a mid-range phone (C18), and divide by J for the cost of JavaScript against native code. No source for J was found, so J = 1 is an optimistic bound and J = 3 is a plain guess. All of it also assumes the C9 machine resembles the desktop that the 4x rule has in mind.

| case (mean positions, C9) | J = 1 (3 million/s) | J = 3 (1 million/s) |
|---|---|---|
| Middle-Medium, 39,900 | about 13 ms | about 40 ms |
| Begin-Medium, 1,201,000 | about 0.4 s | about 1.2 s |
| Begin-Hard, 65,920,000 | about 22 s | about 66 s |

  A low-end phone would be about 2.6 times slower again (9 / 3.5, from C16). What seems safe to say: exact play from the middle game on looks feasible on a phone, and exact play in the opening does not without a book or a depth or time limit. The absolute numbers need a measurement on a real device.
- **I5. Solving from the empty board on a phone is not interactive.** 128 s (C6) x 4 (C18) = 512 s, about 8.5 minutes, before any JavaScript cost.
- **I6. A 32-bit split is needed without BigInt.** 7 columns x 7 bits (6 rows plus one guard bit) = 49 bits, and JavaScript's bitwise operators work on 32 bits. Whether BigInt is too slow here is unmeasured: C13 only hints at it.
- **I7. Immediate wins and blocks are cheap to guarantee.** Checking 7 columns for an own win and 7 for the opponent's is at most 14 win tests, so any level can have the rule "never miss a win or a block in one" at no real cost, applied before any deliberate weakening.
- **I8. Letting the human start is a real advantage.** The first player wins with perfect play (C2). By C3, a perfect opponent that moves second can still force a win against four of the seven openings and a draw against two more.
- **I9. C21 to C24 point to one shape:** score every legal move, then choose among the scores by level, instead of relying on shallow depth alone.

## Leads worth chasing

- The 8-ply dataset author's page for the exact 7x6 position count and its table of results by board size. The page was indexed but that part was not read.
- Parts 2 to 11 of the gamesolver.org tutorial, which should give the gain of each technique (alpha-beta, ordering, bitboard, table, iterative deepening) step by step, and the hardware used.
- A direct micro-benchmark on a real mid-range phone: BigInt against two 32-bit halves against WebAssembly, same search. This would replace J in I4 with a number.
- MDN on `Worker.terminate()` and on message handling during long tasks, plus WebKit and Chromium trackers for worker problems on mobile.
- https://ar5iv.labs.arxiv.org/html/2310.16581 (snippet only): a minimax and Monte Carlo hybrid aimed at adjustable difficulty.

## Contradictions

- **Phone slowdown.** 4x against a desktop (C18), more than 3.5x and 9x against an iPhone (C16), and a secondhand "25 times slower" at parsing on a personal blog, address left out because it contains a name (snippet). These use different baselines and workloads, so they are not averaged here. The 25x figure concerns parsing, not running code, and its original study was not traced.
- **Limited depth as a difficulty dial.** C21 argues against it. No source measuring players of this particular game was found on either side.
- **Too easy or unbeatable.** Reviews (C26) complain in both directions, which fits several levels better than one, but the sample is tiny.

## Looked for and not found

- **A measured JavaScript or TypeScript Connect Four solver**: no positions per second, full solve time, or depth per time budget turned up in one search. The C9, C11 and C12 figures must not be quoted as browser speeds.
- **A published BigInt against two 32-bit halves benchmark** for this kind of search: only the hint in C13.
- **A direct mid-range phone against desktop JavaScript ratio from a benchmark**: only the 4x rule of thumb (C18) and the iPhone-based ratios (C16).
- **The number of legal positions**: not retrieved. Unverified belief, from memory: 4,531,985,219,092 for 7x6. Do not cite it until it is checked.
- **The separate gain of each solver technique**: only the finished solver's figures were read.
- **A source for softmax move choice**, or for "never miss a win or block" as a published design rule. I7 and I9 are reasoning, not evidence.

**Not searched, for lack of budget (so absence here means nothing):** cancelling a search by `terminate()` against a flag, and worker trouble on mobile browsers. Unverified belief: a worker running one long synchronous search cannot read a cancel message until it yields, so the choices are to terminate and recreate it, or to search in time slices.
