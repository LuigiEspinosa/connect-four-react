---
title: 'Buildable baseline'
type: 'chore'
created: '2026-12-30'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '26c22ebfb330f3361665e28b6e259f13ff2ecc0a'
context: []
---

<frozen-after-approval reason="human-owned intent: do not modify unless human renegotiates">

## Intent

**Problem:** The build fails on two pieces of code that nothing uses, and the win check reads one row too far, so no game gets past its first move. Nothing can be built on that.

**Approach:** Remove what is unused, correct the win check and test the rules and the store, bring the packages to their patched versions, tidy the build settings, and have GitHub build and test every push to `main`. Players see nothing new.

## Boundaries & Constraints

**Always:**
- The scope is the owner's rulings S1 to S9 of 2026-12-30, listed under Tasks in commit order: one coherent commit per task, on `main`, with a one-line Conventional Commit subject.
- Before each commit, `npx tsc -b`, `npm test -- --run` and `npm run build` pass on the tree being committed.
- Tests call `rematch`, `newGame` and `setDifficulty` only outside a running game, and `startGame` only from the setup screen: later stories decide what a running game allows.
- Stop and ask if the lockfile refresh would change `package.json`, if a package resolves to another version than the one named here, or if npm asks for another major version.

**Never:**
- Push, pull request, reset, rebase, stash, amend, force or global install.
- Lint, a coverage threshold, Vitest 5, or a new major version of React, Vite, TypeScript, Zustand or the testing libraries.
- Changes to the store's actions, to the unused images, or to layout, tokens, contrast or accessibility on the two screens, misspelled CSS properties included.
- Fixing a problem outside S1 to S9: report it.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| No winner | Empty board, one disc, three in a row, or full without four in a row | `checkWinner` returns 0; the full board is also `isBoardFull` | Never throws |
| Four in a row | All 69 lines of the board (24 horizontal, 21 vertical, 12 per diagonal), for both players | `checkWinner` returns that player | N/A |
| Win on the last free cell | 41 discs, then the winning one | A win, not a draw, in the rules and in the store | N/A |
| Drop a disc | `dropToken` on a free column | A new board with the disc on the lowest free cell; the given board is unchanged | Full or invalid column: `null` |
| Playable columns | `getValidColumns` with some columns full | Only the other columns | N/A |
| First move | `applyMove` in a new game | Disc placed, turn passed, still `PLAYING` | N/A |
| Winning move | Either player completes four | `GAME_OVER`, that `winner`, one point to that player only | N/A |
| Full board, no winner | The 42nd move | `DRAW`, no winner, score unchanged | N/A |
| Refused move | After a win or a draw, or into a full or invalid column | State unchanged | Ignored silently |
| `rematch` | After a finished game | Empty board, `PLAYING`; mode and score kept | N/A |
| `newGame` | After a finished game | `MENU`, score at zero | N/A |

</frozen-after-approval>

## Code Map

- `src/utils/board.ts:78`: the rising diagonal in `checkWinner`. Only this bound changes; the file stays free of store imports.
- `src/store/game.store.ts:72`: `applyMove`, the only caller of the rules. Do not edit. `useGameStore.getInitialState()` resets the store between tests.
- `src/types/game.ts`: `emptyBoard()`, `ROWS` and `COLS`, to reuse in tests.
- `src/components/Board/Board.test.tsx`: the test style to match, with explicit imports from `vitest`.
- `src/hooks/useGameBoard.tsx`, `src/ui/Header/`: nothing outside them imports them.
- `vite.config.ts:9`: the `test` block. `tsconfig.app.json:3`, `tsconfig.node.json:3`: the build info names. `tsconfig.node.json:21`: `include`.
- `.gitignore`, section `### Project ###`: on Windows an older rule already matches six tracked icons, so compare the list before and after.

## Tasks & Acceptance

**Execution:**
- [x] `src/hooks/useGameBoard.tsx`, `src/ui/Header/` (S2): delete. Commit `refactor: remove the unused hook and header`.
- [x] `src/utils/board.ts`, `src/utils/board.test.ts` (S1): loop while `r < rows`, and test the rules rows of the matrix. Put the old bound back once, record the failing output, and restore the fix. Commit `fix(rules): finish a move on a board without a winner`.
- [x] `src/store/game.store.test.ts` (S1): test the store rows through the store's own actions. Commit `test(store): cover moves, wins, draws and rematch`.
- [x] `package-lock.json` (S3): refresh within the current ranges, before any other package change. Commit `build(deps): refresh the lockfile within range`.
- [x] `package.json`, `package-lock.json` (S3): remove `gsap`, which nothing imports. Commit `build(deps): drop gsap`.
- [x] `package.json`, `package-lock.json`, `vite.config.ts` (S4): `vitest` and `@vitest/coverage-v8` 4.1.12 with `coverage.include` set to `["src/**/*.{ts,tsx}"]`, so files without tests still count; then `jsdom` 31.3.0. Proven together on Vite 6.4.6 and React 18.3.1. Commit `build(deps-dev): move to vitest 4 and jsdom 31`.
- [x] `tsconfig.node.json`, `tsconfig.app.json`, `package.json`, `src/global.d.ts`, `sonar-project.properties` (S5): include only `vite.config.ts` in the node config; name each build info file after its own config; delete the script `text:ui`; export `src` from the `.svg` declaration; delete the Sonar file. Commit `build: type-check the vite config and tidy the build settings`.
- [x] `package.json`, `package-lock.json`, `.nvmrc` (S6): `engines.node` `^24.24.0`, mirrored in the lockfile, and `24.24.0` in `.nvmrc`. Commit `build: pin node 24.24`.
- [x] `src/index.css` (S7): delete line 1 and take `"Inter"` out of `--font-base`, nothing else. Commit `style: use system fonts until the token contract arrives`.
- [x] `.gitignore` (S8): add `*.pem`, `*.key`, `*.p12`, `*.pfx`, `id_rsa*`, `id_ed25519*`, `id_ecdsa*`, `credentials*.json` and `service-account*.json`. Commit `chore(git): ignore key and credential files`.
- [x] `.github/workflows/ci.yml` (S9): on push to `main` only: checkout, Node from `.nvmrc` with the npm cache, `npm ci`, `npm run build`, `npm test -- --run`. Permission `contents: read` only, `persist-credentials: false`, a 10 minute timeout, no secret. Pin `actions/checkout` to `3d3c42e5aac5ba805825da76410c181273ba90b1` (v7.0.1) and `actions/setup-node` to `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` (v7.2.0), each with its version in a comment. Commit `ci: build and test every push to main`.

**Acceptance Criteria:**
- Given the final tree, when the commands under Verification run there and in a fresh clone with its own npm cache, then all pass and `npm audit` reports no advisory.
- Given the old loop bound, when the tests run, then rules and store tests fail.
- Given a type error in `vite.config.ts`, or an imported `.svg` used as a number, when `npx tsc -b` runs, then it fails.
- Given the new ignore rules, when `git ls-files -ci --exclude-standard` runs, then it lists the same files as before.
- Given the built page, when it loads, then text uses the system font stack and no font is requested.
- Given a case-sensitive file system, when `src/` is built, then every relative import matches its file name, and the lockfile lists the Linux x64 packages of rollup and esbuild.

## Implementation Notes

- S1: the rules tests build the 69 lines from the board size and also try each line with one disc missing, so every comparison is covered. With the old bound back, 7 rules tests and all 14 store tests fail.
- S1: the rules tests use a full board of their own; the two games from the Design Notes run in the store tests.
- S4: Vitest 4 leaves out only `node_modules` and `.git` by default. `dist` and `coverage` hold no test files, so the config has only what the task names.
- S7: `src/index.css` now opens with the blank line that followed the import, because the task allows nothing else.
- S9: the workflow runs on `ubuntu-latest`; the spec left the runner open.
- The built page differs from the original build only in its fonts and in the corrected loop bound. The build still warns about a misspelled CSS property, which the boundaries leave alone.

- Review: three commits followed, `test(rules): cover lines the other player blocks`, `test(store): cover a series of games and the full reset` and `build: restore two type checks on src`. With the old bound back, 7 rules tests and all 16 store tests now fail.

## Spec Change Log

## Review Triage Log

First pass, 2026-12-30: seven layers, one row per finding. Each claim was checked in the code or by running it in a scratch clone.

| # | Layer | Finding | Verdict, route | Evidence |
|---|-------|---------|----------------|----------|
| 1 | Blind | `src` lost two type checks when the node config stopped including it | medium, patch | A call newer than ES2020 and an import of a missing file passed `npx tsc -b`. Both fail again, through `lib` and `noUncheckedSideEffectImports` in `tsconfig.app.json`. |
| 2 | Blind | Nothing notices a misspelled export in `src/global.d.ts` | low, reject | True, because `skipLibCheck` skips the file. Nobody is likely to touch that word again, and S5 asks for one word, not a new file. |
| 3 | Blind | No test plays a second win | medium, patch | A win that always sets the score to 1, and one that clears the other player's score, passed every test. The new series test catches both. |
| 4 | Blind | The `rematch` test does not check who starts, nor a rematch after a draw or from the menu | medium, patch | Keeping the old turn and refusing after a draw both passed. The test now covers both. A rematch from the menu is left to the stories that decide when it is allowed. |
| 5 | Blind | The `newGame` test checks only the phase and the score | medium, patch | Keeping the board, the winner, the turn or the mode passed. The test now compares the whole state with the initial one. |
| 6 | Blind | `startGame` is tested only with `"local"`, and `setDifficulty` not at all | low, reject | There is no computer opponent yet, so nobody can meet a fault here. The stories that add it test both. |
| 7 | Blind | The draw test never looks at the board | medium, patch | A draw without its 42nd disc passed. The test now checks that no cell is empty. |
| 8 | Blind | No test makes a move in the menu or the setup | low, reject | True, but an accepted move would leave no trace: `startGame` resets the board, the turn and the winner. |
| 9 | Blind | The test for a move after a draw cannot fail | false, reject | It fails with the old loop bound. After a draw every column is full, so the move changes nothing whichever check refuses it. |
| 10 | Blind | The screens have no test | medium, defer | `App.tsx`, `SplashScreen.tsx` and `SetupScreen.tsx` are at 0% coverage. They had no test before this change either. |
| 11 | Blind | `align-items` is misspelled on both screens | medium, defer | The build warns twice and browsers ignore the line. Older than this change, and the boundaries leave it alone. |
| 12 | Blind | The logo badge gets no style on either screen | medium, defer | The class names in the components and the stylesheets differ. Older than this change. |
| 13 | Blind | `justify-center` in `Board.module.css` is not a CSS property | medium, defer | Browsers ignore it, so a disc sits at the left of its cell. The screens show only an empty board, so this appears with the game screen. |
| 14 | Blind | `--shadow-token` in `src/index.css` is not a valid shadow | medium, defer | Its second layer has five lengths, so browsers drop the whole value. S7 allows no other change in that file. |
| 15 | Blind | On Windows a new icon can go missing from a commit | medium, defer | A new file in `src/assets/icon/` did not show in `git status`, because an older ignore rule matches the folder. |
| 16 | | pre-existing security finding, tracked privately | | |
| 17 | | pre-existing security finding, tracked privately | | |
| 18 | Blind | The Node pin only advises outside the workflow | low, reject | True: npm warns on install and says nothing when a script runs. S6 rules the two settings, and a hard stop would be a third. |
| 19 | Blind | Nothing reports when the pinned versions go stale | low, reject | GitHub already reports new advisories for the packages. Renewing the pins is ordinary upkeep, and S9 rules what the workflow does. |
| 20 | Blind | The lockfile refresh left four direct packages behind their newest version in range | low, reject | True, and nothing is wrong with the versions in use. The commit subject is the ruled one, and changing it would need an amend. |
| 21 | Blind | `README.md` and `AGENTS.md` do not mention the Node version, the commands or the workflow | low, defer | True. The rulings name neither file. |
| 22 | Blind | Both new test files load a browser environment they do not use | low, reject | True, but the whole run takes 7.4 s instead of 8.1 s without it. The story that runs the rules in a worker tests them without a DOM. |
| 23 | | pre-existing security finding, tracked privately | | |
| 24 | Edge cases | npm does not check the Node version when a script runs | low, reject | As row 18. |
| 25 | Edge cases | "Players see nothing new" is not exact, because the font changes | low, reject | True, and ruled by S7. The fix would edit this build's spec. |
| 26 | Edge cases | Four direct packages are behind their newest version in range | low, reject | As row 20. |
| 27 | Gaps | No test shows the win check a line that the other player blocks | medium, patch | Two of the twelve comparisons could be loosened unnoticed. The test now also puts the other player's disc in the missing cell, and all twelve are caught. |
| 28 | Gaps | The score is tested only up to the first win | medium, patch | As row 3. |
| 29 | Gaps | A draw can lose its last disc unnoticed | medium, patch | As row 7. |
| 30 | Gaps | The `rematch` test does not check who starts | medium, patch | As row 4. |
| 31 | Gaps | The logo badge gets no style on either screen | medium, defer | As row 12. |
| 32 | Gaps | New icons can be left out of commits | medium, defer | As row 15. |
| 33 | ECC loop | `align-items` is misspelled on both screens | medium, defer | As row 11. |
| 34 | ECC loop | A phrase in the Intent could be worded otherwise | false, reject | The owner's rules allow this wording, and the fix would edit this build's spec. |
| 35 | Security | No finding. Note: a move from a computer or an online player counts only for its own game, player and turn | low, defer | Required behavior for the stories that add those players. |
| 36 | Design | No finding in the change. Outside it, the logo badge gets no style | medium, defer | As row 12. |
| 37 | Ponytail | `tsconfig.node.json` could extend the app config | low, reject | S5 rules small edits to both files, and they keep their shape. |
| 38 | Ponytail | One reference line could replace `src/global.d.ts` | low, reject | As row 2. |
| 39 | Ponytail | Digit strings would shorten the games in the store tests | false, reject | A matter of taste: it saves eight lines, and nothing goes wrong without it. |
| 40 | Ponytail | The two tests over all lines could be one | false, reject | The matrix names three in a row as a case of its own, and that test now also covers blocked lines. |

## Design Notes

Two complete legal games for the store tests, both checked against the corrected rules:

```ts
const six = (col: number) => Array<number>(6).fill(col);
// 42 moves without four in a row: a draw.
[...six(0), ...six(1), ...six(2), 6, ...six(3), ...six(4), ...six(5), 6, 6, 6, 6, 6];
// 42 moves, and the last one wins for player 2.
[...six(0), ...six(1), ...six(2), 6, 3, 3, 3, 3, 3, ...six(4), ...six(5), 6, 6, 6, 6, 6, 3];
```

## Verification

**Commands:**
- `npx tsc -b`, `npm run build`, `npm test -- --run`, `npm run coverage`: exit 0.
- `npm audit`: no advisory.

**Manual checks:**
- The workflow first runs after the owner reviews and pushes, so it stays unproven until then.
