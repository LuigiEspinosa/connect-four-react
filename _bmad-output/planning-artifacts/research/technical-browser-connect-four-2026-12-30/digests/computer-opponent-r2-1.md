# Digest: the computer opponent in a browser Connect Four game (round 2, last)

All sources accessed 2026-12-30. Board is 7 columns by 6 rows unless stated. Claims continue the round 1 numbering (C1 to C26 are in `computer-opponent-r1-1.md`).

**How each source was read.** "Read" means the page or its data was fetched and the relevant passages, tables or records were read, not every page end to end. "Snippet" means only a search result summary was seen: those claims are capped at medium confidence. Sources read, counted by site: 7 (8-ply dataset author's page, gamesolver.org, Chrome for Developers, MDN, Score4, Apple App Store, WebKit Bugzilla). Two more were tried and gave nothing usable: a Microsoft Research page (refused, 403) and the Stockfish wiki (opened, but the wanted passage was not in the returned page).

## What changed against round 1

| round 1 claim | verdict | why |
|---|---|---|
| C1, C4 | confirmed | 8-ply dataset author's page read again |
| C2 | confirmed, second source | the gamesolver.org solver gives the center opening a score of 1, which by its own definition is a win with the first player's last stone, ply 41 (C28) |
| C3 | confirmed, raised to high | no longer rests on Wikipedia (C28) |
| C9, C10 | confirmed | same table read again, now with parts 2 to 11 beside it (C30) |
| C13, C14 | still weak | more secondhand signs that BigInt is slow, still no controlled measurement (C37, C38) |
| C18 | superseded | Chrome's own docs advise calibrating per machine, not a fixed 4x (C39, C40). The Shopify page was not opened. |
| C21, C22 | partly corroborated | chess material points the same way, but only as snippets (C48, C49) |
| C26 | corrected | true of one older app only. The largest app's recent reviews mostly praise the challenge (C52 to C54). |
| position count, unverified in round 1 | confirmed | C27 |
| worker and cancel message, unverified in round 1 | supported | C43, by inference I16 |
| I4 (phone estimate) | replaced | by I12 and I13 |

## Claims

### The game itself

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C27 | There are exactly 4,531,985,219,092 legal 7x6 positions. The 8-ply dataset author's page credits an earlier 2008 result for the same number and links an OEIS entry (not opened). | the 8-ply dataset author's page (address left out, it contains a name) (read) | 8-ply dataset author's page | not shown | 2026-12-30 | high | landscape |
| C28 | Score of each opening column, left to right, with perfect play: -2, -1, 0, 1, 0, -1, -2. Positive is a first-player win, 0 a draw, negative a second-player win. A score of 1 means winning with one's last stone. | https://connect4.gamesolver.org/solve?pos= (read) and http://blog.gamesolver.org/solving-connect-four/02-test-protocol/ (read) | gamesolver.org, solver and tutorial | not shown | 2026-12-30 | high | landscape |

### What each solver technique gains

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C29 | The tutorial measures every part on the same machine and the same six sets of 1,000 positions. "Begin" means at most 14 stones played, "Middle" 15 to 28, "End" more than 28. "Easy" means fewer than 14 moves remain under perfect play, "Medium" 14 to 27, "Hard" 28 or more. No hardware turned up in a keyword search of parts 2 to 12. | http://blog.gamesolver.org/solving-connect-four/02-test-protocol/ (read) | gamesolver.org | not shown | 2026-12-30 | high | performance/scale |
| C30 | Mean time and mean positions per part are in the table below (exact-score mode). | parts 3 to 12, from http://blog.gamesolver.org/solving-connect-four/03-minmax/ to http://blog.gamesolver.org/solving-connect-four/12-lower-bound-transposition-table/ (read) | gamesolver.org | not shown | 2026-12-30 | high for the figures and their ratios, low for transfer of absolute times | performance/scale |
| C31 | The benchmarked transposition table is 64 MB: about 2^23 entries of 8 bytes, newest entry overwrites. Part 11 stores a shortened key (32 bits in the example) to save memory. | http://blog.gamesolver.org/solving-connect-four/07-transposition-table/ and http://blog.gamesolver.org/solving-connect-four/11-optimized-transposition-table/ (read) | gamesolver.org | not shown | 2026-12-30 | high | performance/scale |

Table for C30. "None" means the author reports no result for that set. The gain column is the ratio of Middle-Medium times against the row above, my arithmetic.

| part | technique added | End-Easy | Middle-Medium | Begin-Medium | Begin-Hard | gain |
|---|---|---|---|---|---|---|
| 3 | plain minimax | 790 us, 11,024 | none | none | none | start |
| 4 | alpha-beta | 69.6 us, 284 | 38.7 s, 453,614,000 | none | none | 11x (End-Easy) |
| 5 | center columns first | 40.9 us, 140 | 3.48 s, 40,396,700 | none | none | 11x |
| 6 | bitboard | 8.55 us, 140 | 644 ms, 40,396,700 | none | none | 5.4x |
| 7 | transposition table | 6.53 us, 93 | 52.45 ms, 1,731,000 | 8.200 s, 306,100,000 | none | 12x |
| 8 | iterative deepening, null window | 7.62 us, 132 | 48.30 ms, 1,699,000 | 4.817 s, 183,600,000 | none | 1.1x |
| 9 | skip moves that lose at once | 4.61 us, 71 | 32.37 ms, 1,135,000 | 2.758 s, 110,800,000 | none | 1.5x |
| 10 | order moves by threats created | 5.11 us, 55 | 4.108 ms, 48,290 | 126.2 ms, 1,449,000 | 6.454 s, 71,440,000 | 7.9x |
| 11 | shorter keys in the table | 4.72 us, 55 | 3.736 ms, 48,450 | 113.4 ms, 1,459,000 | 5.667 s, 72,490,000 | 1.1x |
| 12 | store lower bounds too | 4.57 us, 51 | 3.212 ms, 39,900 | 96.63 ms, 1,201,000 | 5.490 s, 65,920,000 | 1.2x |

Two gains hide in other columns. Part 8 cuts Begin-Easy from 4.727 s to 9.171 ms (515x) in exact-score mode, but only from 1.610 s to 1.113 s in win, draw or loss mode. Part 10 cuts Begin-Medium 22x and is the first part to finish Begin-Hard at all.

### JavaScript speed

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C32 | A JavaScript minimax for this game, looking 7 moves ahead on a 3 GHz Phenom II desktop, took per move: Chrome 12 2.147 s, Internet Explorer 9 4.007 s, Safari 5.1 4.754 s, Opera 11.5 5.016 s, Firefox 5 7.328 s. No positions-per-second figure is given. | the Score4 author's page, address left out because it contains a name (read) | Score4 author's own page | 2011-07 | 2026-12-30 | high for the figures, low for today (15-year-old engines) | performance/scale |
| C33 | The same author then lowered the look-ahead to 5 for phones and 6 for desktops so that moves stayed quick. | the Score4 author's page, address left out because it contains a name (read) | Score4 author | 2011-08 | 2026-12-30 | high, but dated | pattern |
| C34 | Same game engine in many languages on a Celeron N5095: C 0.070 s, Rust 0.126 s, Java 0.248 s, Go 0.491 s, Mono C# 0.617 s. JavaScript is not in this list. | README of the Score4 engine, address left out because it contains a name (read) | Score4 author | 2022-12 | 2026-12-30 | high for the figures, medium as a guide to JavaScript | performance/scale |
| C35 | A single-threaded Stockfish 14 development build reports 902,523 nodes per second as WebAssembly, against 1,155,380 native with SSE4.1 and 1,676,184 native with AVX-512. | https://m.nextchessmove.com/dev-builds/sf14/8e711c29fe7d5d9b317de46ec5f0cd848e56fbaf (snippet) | Next Chess Move | 2026-06 | 2026-12-30 | medium (hardware and WebAssembly runtime not seen) | performance/scale |
| C36 | The stockfish.js project offers a plain JavaScript (asm.js) build only as a last resort and describes it as very slow and weak. No figure is given. | https://unpkg.com/stockfish@19.0.1/README.md (snippet) | stockfish.js maintainers | not shown | 2026-12-30 | medium | performance/scale |
| C37 | The author of a BigInt-based JavaScript chess engine says BigInt makes the code easier to write but far slower than ordinary numbers. No figure seen. | README of the KhepriChess engine, address left out because it contains a name (snippet) | project README | not shown | 2026-12-30 | medium | performance/scale |
| C38 | Two informal figures against BigInt. A chess programmer's array-based move generator ran about 40% faster than the bitboard version, partly blamed on BigInt. An early Scala.js test found 64-bit math on BigInt about 60 times slower than on 32-bit pairs in V8. | TalkChess threads, for example https://www.talkchess.com/viewtopic.php?p=935655, and https://github.com/tc39/proposal-bigint/issues/117 or https://www.github.com/GoogleChromeLabs/jsbi/issues/53 (snippet; the summary did not say which page held which figure) | forum and issue trackers | not shown, the second one old | 2026-12-30 | low | performance/scale |

### Imitating a phone in Chrome DevTools

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C39 | Since Chrome 134, DevTools runs a short benchmark on the developer's own machine and creates "low-tier mobile" and "mid-tier mobile" CPU presets from it. Chrome recommends mid-tier as the typical phone, and low-tier when many users have slower devices. | https://developer.chrome.com/blog/devtools-grounded-real-world and https://developer.chrome.com/docs/devtools/settings/throttling (read) | Chrome for Developers | 2025-04-04 (blog) | 2026-12-30 | high | version/compatibility |
| C40 | In Chrome's example the mid-tier preset came out at 3.7x on the author's machine. One click handler took 67 ms unthrottled, 211 ms throttled and 189 ms on a real phone. | https://developer.chrome.com/blog/devtools-grounded-real-world (read) | Chrome for Developers | 2025-04-04 | 2026-12-30 | high for this one example | performance/scale |
| C41 | CPU throttling does not reproduce a phone's slower disk, tighter memory bandwidth or heat-related slowdown, so Chrome still advises testing on a real device. | https://developer.chrome.com/blog/devtools-grounded-real-world (read) | Chrome for Developers | 2025-04-04 | 2026-12-30 | high | performance/scale |

### Web Workers

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C42 | `Worker.terminate()` stops the worker at once and gives it no chance to finish. | https://developer.mozilla.org/en-US/docs/Web/API/Worker/terminate (read from MDN's source repository) | MDN | live docs | 2026-12-30 | high | version/compatibility |
| C43 | JavaScript finishes each job completely before starting another, and a running function cannot be interrupted by other code. MDN advises splitting long jobs into several short ones. | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model (read from MDN's source repository) | MDN | live docs | 2026-12-30 | high | pattern |
| C44 | `SharedArrayBuffer` needs a secure context and a cross-origin isolated document. Without isolation, sending one with `postMessage()` throws. | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer (read from MDN's source repository) | MDN | live docs | 2026-12-30 | high | version/compatibility |
| C45 | Module workers are supported from Chrome 80, Safari 15 and Firefox 114. The data gives phone browsers the same versions as their desktop siblings. Nested workers need Safari 15.5, and script loading inside them Safari 16.4. | https://github.com/mdn/browser-compat-data, file api/Worker.json (read) | MDN browser-compat-data | live data | 2026-12-30 | high | version/compatibility |
| C46 | In Safari 26.3 and 26.5, a module worker whose own entry script is imported again (by a cycle, `import()` or a lazy chunk) runs that script twice and duplicates its state. Rollup and Vite output can trigger this. Chrome and Firefox do not do it. A WebKit engineer asked for a retest on Safari 27, whose loader was rewritten. No retest was seen. | https://bugs.webkit.org/show_bug.cgi?id=324459 (read) | WebKit Bugzilla | reported 2026-09-17, last changed 2026-10-12 | 2026-12-30 | medium (one report, current status not captured) | failure |
| C47 | In Safari 26.6.2, starting a module worker while another one is still loading through a service worker fails with an error that carries no detail. A second person reproduced it on Safari 27.2 under narrower conditions. A secondhand comment says it did not occur on Safari 27.3 on iOS. The workaround is to start such workers one at a time. | https://bugs.webkit.org/show_bug.cgi?id=322883 (read) | WebKit Bugzilla | reported 2026-08-28, last comment 2026-11-12 | 2026-12-30 | medium (current status not captured) | failure |

### Believable mistakes in other products

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C48 | Stockfish weakens itself by searching several candidate moves and then, with a probability set by its Skill Level (0 to 20), playing a weaker one. `UCI_Elo` (1320 to 3190) is the rating-style version and overrides Skill Level when limiting is on. | https://github.com/official-stockfish/Stockfish/wiki/UCI-&-Commands (snippet; opened, passage not in the returned page) | Stockfish project wiki | not shown | 2026-12-30 | medium | pattern |
| C49 | Microsoft Research says that limiting Stockfish's search depth does not reproduce how weaker people play. It looks like normal Stockfish with noise added. | https://www.microsoft.com/en-us/research/?p=708031 (snippet; the page refused the fetch) | Microsoft Research | not shown | 2026-12-30 | medium | pattern |
| C50 | Lichess's eight computer levels are said to combine a skill value with a depth limit, from depth 5 at the lowest levels to 22 at the top. Forum posts disagree on the exact skill values. | https://lichess.org/forum/redirect/post/3QYFWpQF and https://lichess.org/forum/redirect/post/ZpDyUL0t (snippet) | Lichess forum | not shown | 2026-12-30 | low | pattern |
| C51 | Maia takes another route: a network trained on people's games, one model per rating band (1100 to 1900). The 1100 version learned from more than 10 million Lichess games. | https://lichess.org/@/lichess/blog/introducing-maia-a-human-like-neural-network-chess-engine/X9PUixUA and https://maiachess.com/blog/introducing_maia (snippet) | Lichess, Maia team | not shown | 2026-12-30 | medium | pattern |

### What app store reviews say about difficulty

Method: the newest written reviews (up to 150 per app) from Apple's public US review feed, filtered by keyword, then sorted by hand from the first 200 or so characters. Counts are therefore approximate and more likely too low than too high.

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C52 | "Four in a Row Expert AI" (the app behind C26) has only 4 written reviews in the feed: 1 says too hard, 1 too easy, 1 praises its strength, 1 complains about not being able to move first. | https://apps.apple.com/us/app/id1149461817 (read through the review feed) | Apple App Store user reviews | 2021-05 to 2025-09 | 2026-12-30 | high for the count, too few to generalize | landscape |
| C53 | "Four In A Row - Classic Games" (116,677 ratings, average 4.59): of 150 reviews, about 6 say the computer is too easy, 3 say it is too hard (one of them suspects a fake online opponent), and 8 praise the challenge. The rest do not judge its strength. | https://apps.apple.com/us/app/id604921715 (read through the review feed) | Apple App Store user reviews | 2025-07 to 2026-12 | 2026-12-30 | medium | landscape |
| C54 | "4 in a Row Classic Connect" (36,092 ratings, average 4.36): of 150 reviews, about 44 say the computer is too easy or predictable and 3 say too hard. About 18 of the 44 say it repeats the same moves or is predictable. At least 10 describe it failing to block a line or losing in about four moves. All but one of the 44 date from 2020 or 2021, and the app was last updated in 2025-06, so this may have been fixed. | https://apps.apple.com/us/app/id1106220562 (read through the review feed) | Apple App Store user reviews | 2020-03 to 2026-12 | 2026-12-30 | medium for the pattern, low for the app today | landscape |

## Inferences (mine, not sourced facts)

- **I10. Which techniques to include.** From C30: alpha-beta, center-first order, bitboard, transposition table and threat-based ordering (parts 4, 5, 6, 7 and 10) each give between 5x and 12x on Middle-Medium. Part 9 gives 1.5x to 2.6x and matches the rule "do not hand over a win". Part 8 is worth it only if exact scores are wanted, and there it matters a lot. Parts 11 and 12 give 1.03x to 1.2x in time and can wait. The gains are cumulative in this order, so another order would give other ratios.
- **I11. The cost of JavaScript (J in round 1) is still not measured, only bracketed.** WebAssembly: 1,155,380 / 902,523 = 1.3x and 1,676,184 / 902,523 = 1.9x slower than native (C35, snippet). As a stand-in for plain JavaScript, another language with a just-in-time compiler: Java 0.248 / 0.070 = 3.5x slower than C (C34). A range of 1.5 to 4 is a working assumption, and BigInt could be worse.
- **I12. Revised phone estimate.** 12 million positions per second (C9) / 3.7 (C40) / J. It still assumes that the tutorial's unknown machine resembles the Chrome author's.

| mean case | J = 1 (3.2 million/s) | J = 2 (1.6 million/s) | J = 3.5 (0.9 million/s) |
|---|---|---|---|
| Middle-Medium, 39,900 positions | 12 ms | 25 ms | 43 ms |
| Begin-Medium, 1,201,000 | 0.37 s | 0.74 s | 1.3 s |
| Begin-Hard, 65,920,000 | 20 s | 41 s | 71 s |

- **I13. Scoring every legal move costs up to seven solves, not one.** The design in I9 (score all moves, then choose by level) needs this. At J = 3.5: 7 x 43 ms = about 0.3 s in the middle game, and 7 x 1.3 s = about 9 s on Begin-Medium. A shared transposition table would lower it. These are means, so the worst positions will take longer.
- **I14. The conclusion of round 1 stands.** Exact play from about stone 15 on looks practical on a phone. Before that a time or depth limit is needed. An 8-ply book (I2) covers only the first 8 stones, so stones 9 to 14 stay the hard stretch.
- **I15. Table memory needs a phone budget.** 2^23 entries x 8 bytes = 67,108,864 bytes (64 MB). With a 4-byte key and a 1-byte value it is 2^23 x 5 = about 42 MB. A smaller table is possible, but its cost in speed was not found.
- **I16. Cancelling a search.** An incoming message is a job, and a job cannot start while another runs (C43), so a worker in one long synchronous loop will not see a cancel message until the loop ends. The options are: (a) `terminate()` and a new worker, which also loses the transposition table held inside it; (b) a search that checks the clock and stops itself; (c) a search cut into slices; (d) a shared flag, which brings the isolation requirement of C44. Option (b) with (a) as a fallback needs no special headers.
- **I17. Module workers are a low risk here.** Support is old (C45). Both Safari bugs need conditions a single small worker avoids: importing its own entry file (C46), or parallel worker starts through a service worker (C47). The second matters only if offline support through a service worker is added.
- **I18. What the reviews suggest.** Always take a win in one and always block a loss in one (I7), since failing to block is the most concrete complaint in C54. Vary the choice among equally good moves, since repetition is the other one. Offer real levels and a choice of who starts. This is a reading of a few dozen reviews, not a study.
- **I19. An upper bound for the 2011 JavaScript speed.** Seven plies with at most 7 moves each is 7 + 49 + ... + 823,543 = 960,799 positions. / 2.147 s (C32) = at most about 0.45 million positions per second, on 2011 hardware and without bitboards. It is a floor for expectations, not a forecast.
- **I20. A Maia-style opponent does not fit.** It needs a large collection of people's games by rating (C51). None was looked for in this game, and picking from exact scores is far simpler.

## Contradictions

- **App reviews.** C53 and C54 disagree: 6 of 150 against 44 of 150 say too easy or predictable. The apps and years differ, so they are not averaged. C53 is the more recent.
- **JavaScript against native.** The Score4 author calls JavaScript nearly as fast as compiled languages (C32 page), while the stockfish.js project calls its plain JavaScript build very slow (C36). Neither gives a ratio from one machine, so none is drawn here.
- **4x or 3.7x.** The rule of thumb (C18) and Chrome's example (C40) are close, but Chrome's point is that the right number depends on the developer's machine.
- **Depth limits.** C49 argues against weakening by depth alone, yet Lichess is reported to use depth as one of its dials (C50).
- **Rating calibration.** Two copies of the Stockfish wiki give different time controls for how `UCI_Elo` was calibrated (snippets). It does not affect this decision.

## Looked for and not found

- **A current JavaScript or TypeScript Connect Four solver with a published speed.** Two rounds, no result newer than 2011 (C32). This needs a benchmark of our own on a real phone.
- **A controlled BigInt against two 32-bit halves benchmark.** Only C37 and C38.
- **Plain JavaScript against WebAssembly in nodes per second** for a chess engine: only the wording in C36.
- **The tutorial's hardware and date.** Not found by keyword in parts 2 to 12.
- **Module worker trouble on Chrome for Android.** None surfaced, but no search was aimed at it alone.
- **Final status of the two WebKit bugs** (C46, C47): the status field was not captured, and the last visible activity is 7 to 11 weeks old. Check both before relying on them.
- **Not opened:** the Shopify page (C18), the 1988 thesis, the OEIS entry, and the pages behind C35 to C38 and C48 to C51.
