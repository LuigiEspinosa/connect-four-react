# Digest: front-end stack, open questions (round 2, last)

Scope: the questions round 1 left open on Vite, Vitest, React types, TypeScript and linting, Zustand, the Web Animations API and the GSAP 4 beta, as of 2026-12-30.

How to read it: every row was accessed on 2026-12-30. "Read" means the page or package was fetched in this run; the long guides were read as extracts, not in full. "Search summary" means the row rests on a search result for that page and carries lower confidence. "npm registry" rows come from package metadata or from the published package files, and `pub_date` is the publish date of the version named. "Undated" marks a living page. Rows marked "inference" combine other rows. Ids continue from round 1 (`frontend-stack-r1-1.md`, C01 to C56).

## 1. Vite support policy

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C57 | Vite 8.4 gets regular patches. Vite 7.3 and 8.3 get important fixes and security patches. Vite 6.4 and 8.2 get security patches only. Everything older is unsupported. Confirms C15. | https://vite.dev/releases (read) | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C58 | The rule behind those lines: the current minor gets regular fixes; the previous minor and the last minor of the previous major get important fixes and security patches; the second-to-last minor and the last minor of the second-to-last major get security patches. | https://vite.dev/releases (read) | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C59 | Vite has no fixed release cycle. The page gives usual rhythms: patches weekly, minors about every two months, majors about yearly and generally aligned with the Node.js end-of-life schedule. | https://vite.dev/releases (read) | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C60 | Inference from C58: when Vite 9 ships, 7.3 drops to security patches only and 6.4 loses support. | https://vite.dev/releases (read) | Vite team | undated | 2026-12-30 | medium | version/compatibility |

## 2. Vitest 3 to 4

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C61 | Vitest 4 requires Vite 6 or later and Node 20 or later. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated; 4.0.0 is from 2025-10-22 | 2026-12-30 | high | version/compatibility |
| C62 | `coverage.all` and `coverage.extensions` are removed. Without `coverage.include`, the report covers only files loaded during the run, so a source file that no test imports disappears from it. The guide recommends setting `coverage.include`, which brings uncovered files back. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C63 | The v8 provider now maps results by syntax tree analysis, and this is the only method. `coverage.ignoreEmptyLines` and `coverage.experimentalAstAwareRemapping` are removed. The guide tells users to expect different coverage numbers. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C64 | Inference from C62 and C63: percentages from Vitest 3 and 4 are not comparable. A coverage threshold needs a new baseline, taken with `coverage.include` set. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | medium | pattern |
| C65 | `poolOptions` is removed and its settings move to the top level. `maxThreads` and `maxForks` become `maxWorkers`; `singleThread` and `singleFork` become `maxWorkers: 1` with `isolate: false`; `minWorkers` is gone. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C66 | Mocks called with `new` now construct an instance, so an arrow function as implementation throws; it must be a `function` or a `class`. `vi.restoreAllMocks` restores only spies made with `vi.spyOn` and no longer resets their state. The default mock name changes, which can alter snapshots. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C67 | The `basic` reporter is removed; `default` with `summary: false` replaces it. `verbose` now prints a flat list, and `tree` gives the old nested output. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C68 | By default only tests inside `node_modules` and `.git` are skipped. `dist` is no longer excluded, so compiled test files there would be collected. The guide prefers `test.dir` to longer exclude lists. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C69 | Also removed: `environmentMatchGlobs`, `poolMatchGlobs` and `workspace` (use `projects`), and an options object as third argument of `test` or `describe` (it moves to second place). A plain timeout number may stay last. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C70 | Vitest sets no jsdom version: 3.2.7, 4.1.12 and 5.1.2 all declare the jsdom peer range as `*`. The jsdom version is therefore limited by jsdom's own Node range (C34). | https://registry.npmjs.org/vitest (read) | npm registry | 2026-11-25 | 2026-12-30 | high | version/compatibility |

## 3. Vite 6 to 7

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C71 | Vite 7 drops Node 18 and needs 20.19 or later within 20, or 22.12 and later. Agrees with C17. | https://v7.vite.dev/guide/migration (read) | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C72 | The default browser target rises: Chrome 87 to 107, Edge 88 to 107, Firefox 78 to 104, Safari 14.0 to 16.0. The default is now called `baseline-widely-available`, and the older name `modules` is gone. The end values match the starting values in C21. | https://v7.vite.dev/guide/migration (read) | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C73 | Removed in Vite 7: the Sass legacy API with its `api` option, `splitVendorChunkPlugin`, and the hook-level `enforce` and `transform` keys of `transformIndexHtml` (now `order` and `handler`). | https://v7.vite.dev/guide/migration (read) | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C74 | Inference from C71 to C73: for a small React app without Sass, custom HTML hooks or that plugin, 6 to 7 comes down to the Node floor and the browser target. The larger change is 7 to 8 (C18 to C22). | https://v7.vite.dev/guide/migration (read) | Vite team | undated | 2026-12-30 | medium | version/compatibility |

## 4. React 19 types and React 19.3

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C75 | `useRef` now requires an argument, for example `useRef(undefined)`. All refs are mutable, `useRef` always returns `RefObject`, and `MutableRefObject` is deprecated. `useRef<T>(null)` yields `RefObject<T \| null>`. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide (read) | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C76 | The global `JSX` namespace is removed in favor of `React.JSX`. Custom element typings must sit inside a `declare module` block whose name depends on the `jsx` compiler option. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide (read) | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C77 | A ref callback may return only a cleanup function, so TypeScript rejects an arrow function that implicitly returns an assignment. The fix is a block body. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide (read) | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C78 | `ReactElement` props default to `unknown` instead of `any`. `useReducer` no longer takes the full reducer type as its type argument; the advice is to pass none and annotate the reducer's parameters. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide (read) | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C79 | Inference: in a small app with only function components, the likely edits are empty `useRef()` calls, `JSX.Element` annotations that use the global namespace, ref callbacks with implicit returns, and explicit `useReducer` type arguments. The `ReactElement` change matters only to code that inspects element props. The `types-react-codemod` tool with `preset-19` covers most of these. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide (read) | React team | 2024-04-25 | 2026-12-30 | medium | version/compatibility |
| C80 | React 19.3 in one line: `<ViewTransition>` became stable, fragments accept refs, `react-dom` gained `browser()` for browser-only rendering, and Trusted Types are supported. | https://react.dev/blog/2026/09/09/react-19-3 (search summary) | React team | 2026-09-09 | 2026-12-30 | medium | version/compatibility |

## 5. TypeScript 7.1 and linting

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C81 | TypeScript 7.1 shipped the programmatic API promised in 7.0. It is a new design split into entry points such as `typescript/sync`, `typescript/async` and `typescript/ast`, not the old single API. | https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/ (read) | Microsoft, TypeScript team | 2026-12-17 | 2026-12-30 | high | version/compatibility |
| C82 | In the 7.1.2 package the root entry resolves only to a version file. Inference: a tool that imports `typescript` and expects the old compiler API does not work on it unchanged. | https://registry.npmjs.org/typescript (read, package files) | npm registry | 2026-12-17 | 2026-12-30 | high | ecosystem |
| C83 | No stable typescript-eslint release declares support for TypeScript 7. The newest, 8.79.0, has a `typescript` peer range of 4.8.4 up to but not including 6.1.0, and the 30 latest stable releases all carry the same range. | https://registry.npmjs.org/typescript-eslint (read) | npm registry | 2026-12-28 | 2026-12-30 | high | ecosystem |
| C84 | typescript-eslint tracks TypeScript 7.1 support in an open issue. It is reached only through experimental, opt-in native backends that are still being hardened, with usage documentation unfinished. | https://github.com/typescript-eslint/typescript-eslint/issues/13457 (search summary) | typescript-eslint project | undated in the summary | 2026-12-30 | medium | ecosystem |
| C85 | Choice 1, typescript-eslint 8.79.0 with ESLint 8.57, 9 or 10 (current 10.17.0): it needs TypeScript 6 beside 7. Microsoft's `@typescript/typescript6` 6.0.2 supplies a `tsc6` command and re-exports the version 6 API. | https://registry.npmjs.org/typescript-eslint and https://registry.npmjs.org/@typescript/typescript6 (read) | npm registry | 2026-12-28 | 2026-12-30 | high | ecosystem |
| C86 | Choice 2, Oxlint 1.100.0 (MIT): it declares no peer dependency on `typescript`. Type-aware rules come from the add-on `oxlint-tsgolint` 7.1.2000, which targets TypeScript 7 and reports 61 of 63 targeted typescript-eslint type-aware rules implemented. | https://registry.npmjs.org/oxlint and https://registry.npmjs.org/oxlint-tsgolint (read) | npm registry | 2026-12-28 | 2026-12-30 | high | ecosystem |
| C87 | Choice 3, Biome 2.6.12 (MIT or Apache 2.0): one tool that both lints and formats TypeScript and JSX, with more than 750 rules by its own count and no peer dependency on `typescript`. | https://registry.npmjs.org/@biomejs/biome (read) | npm registry | 2026-12-22 | 2026-12-30 | high | ecosystem |
| C88 | Vite's own React and TypeScript starter (`create-vite` 9.4.2) pairs React 19.3, Vite 8.4 and TypeScript 7.1 with Oxlint. Its lint configuration turns on the React, TypeScript and Oxc plugins and the rules of hooks. | https://registry.npmjs.org/create-vite (read, template files) | npm registry (Vite team) | 2026-12-21 | 2026-12-30 | high | ecosystem |
| C89 | For the empty default `types` list, the same starter sets `"types": ["vite/client"]` in the app configuration and `"types": ["node"]`, with `@types/node` installed, in the configuration that covers `vite.config.ts`. | https://registry.npmjs.org/create-vite (read, template files) | npm registry (Vite team) | 2026-12-21 | 2026-12-30 | high | version/compatibility |
| C90 | Vitest publishes its global test types as a types-only entry, `vitest/globals`. Inference: a project that turns on `globals` must list it in `types`, while one that imports `describe`, `it` and `expect` from `vitest` needs no entry. | https://registry.npmjs.org/vitest (read) | npm registry | 2026-11-25 | 2026-12-30 | medium | version/compatibility |
| C91 | `@testing-library/jest-dom` 8.0.0 publishes a `./vitest` entry with its own types. Inference: importing it in a setup file that the TypeScript configuration includes brings in the matcher types without a `types` entry. | https://registry.npmjs.org/@testing-library/jest-dom (read) | npm registry | not retrieved | 2026-12-30 | medium | version/compatibility |
| C92 | Vitest 4 stopped pulling in `@types/node` by accident. Together with C39, test or configuration code that uses Node globals must now ask for `node` types itself. | https://v4.vitest.dev/guide/migration (read) | Vitest team | undated | 2026-12-30 | high | version/compatibility |

## 6. Zustand, Web Animations API and GSAP 4

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C93 | Zustand 5.1.0 changed two middlewares. `persist` accepts promise-like results from storage and migrations, and `persist.rehydrate()` returns a native promise. `devtools` can dispatch store actions through a new `actionCreators` option. The notes list no breaking change. | https://github.com/pmndrs/zustand/releases/tag/v5.1.0 (read) | Zustand maintainers | 2026-11-06 | 2026-12-30 | high | version/compatibility |
| C94 | Zustand 5.1.1 holds one fix: `persist` invalidates a hydration in progress when the storage target changes. Inference from C93 and C94: a store that uses neither middleware sees no change from 5.0.16. | https://github.com/pmndrs/zustand/releases/tag/v5.1.1 (read) | Zustand maintainers | 2026-12-22 | 2026-12-30 | high | version/compatibility |
| C95 | `Element.animate()` works from Chrome 36, Firefox 48 and Safari 13.1, with Edge following Chromium. MDN labels it Baseline widely available, across browsers since March 2020, and notes that some parts vary in support. | https://developer.mozilla.org/en-US/docs/Web/API/Element/animate (read, with MDN compatibility data) | MDN | 2025-12-17 | 2026-12-30 | high | version/compatibility |
| C96 | `Animation.finished`, a promise that resolves when the animation ends, works from Chrome 84, Firefox 63 and Safari 13.1. MDN labels it Baseline widely available, across browsers since July 2020. | https://developer.mozilla.org/en-US/docs/Web/API/Animation/finished (read, with MDN compatibility data) | MDN | 2024-07-26 | 2026-12-30 | high | version/compatibility |
| C97 | Inference from C21, C95 and C96: both features predate the default browser floor of Vite 7 and Vite 8, so a disc drop can be animated and awaited with no library and no fallback. A bounce written as explicit keyframes also avoids the newer floor of `linear()` (C55, C56). | https://developer.mozilla.org/en-US/docs/Web/API/Element/animate (read) | MDN | 2025-12-17 | 2026-12-30 | medium | pattern |
| C98 | GSAP 4.0.0-beta.6 in one line: its files cite the same standard license as version 3, and `gsap.min.js` is 78,691 bytes, or 33,595 with gzip at level 9, about 18 percent more compressed than 3.15.1 (C53). Measured from the published package in this run; the beta may still change. | https://registry.npmjs.org/gsap (read, package files) | npm registry | 2026-12-11 | 2026-12-30 | high | performance/scale |

## Round 1 claims revisited

| round 1 id | verdict | detail |
|---|---|---|
| C15 | Confirmed, confidence raised to high | Read at first hand (C57, C58). |
| C17 | Confirmed for Vite 7 | The guide states the same Node floor (C71). |
| C21 | Confirmed as a chain | The Vite 7 end values are the Vite 8 starting values (C72). |
| C28 | Confirmed for Vitest 4 on Vite | Guide and metadata agree on Vite 6 or later (C61). On Node the metadata is narrower; see Contradictions. |
| C35 | Confirmed, with a detail | 7.1.2 is the first stable 7.1 release, published and announced on 2026-12-17. It was 13 days old at access. |
| C38 | Updated | The new API did arrive in 7.1 (C81). The advice to run typescript-eslint on TypeScript 6 still holds for stable releases (C83, C85). |
| C43 | Corrected | The 5.1.0 notes exist and list middleware changes only (C93). "Unconfirmed" no longer applies. |
| C48 | Confirmed, with a date | beta.6 was published on 2026-12-11. |
| C56 | Kept, with a simpler option beside it | Keyframes through `Element.animate()` need no `@supports` check (C97). |
| Lead on Vitest 4 coverage and pools | Belief confirmed | C62, C63 and C65. |
| Lead on the empty `types` list | Belief confirmed for `vite/client`; by inference for test globals | C89 and C90. |

No round 1 claim was overturned.

## Contradictions

- TypeScript 7 and typescript-eslint: the peer range excludes version 7 (C83), while the tracking issue describes a working experimental path for 7.1 (C84). Both can hold. The stable, declared contract is the peer range.
- Secondary articles in the search results disagree on when 7.1 shipped; some still describe a beta or an October date. The registry and the announcement settle it: 2026-12-17.
- Vite's official starter already uses TypeScript 7.1, and typescript-eslint cannot follow it there without a second TypeScript. The starter avoids the conflict by using Oxlint (C88).
- Node range for Vitest 4: the guide says 20 or later, while the package metadata leaves out Node 21 and 23 (C28). Package managers check the metadata.

## Looked for and not found

- Any jsdom instruction in the Vitest 4 guide. The extracts read contain none; only the peer range speaks to it (C70).
- The "Advanced" section of the Vite 7 guide item by item. The guide says those changes affect few users; its list was not read.
- The full list of removed React type names. The guide has the section, but its table was not in the extracts read.
- A date by which typescript-eslint will support TypeScript 7 in a stable release.
- The complete list of behavior changes in TypeScript 7.1. The announcement has such a section and warns that updated DOM types can surface new errors; the rest was not read.
- Vitest's own documentation on `vitest/globals` and TypeScript 7. C90 rests on the package's exports.
- The `LICENSE.md` file of the GSAP 4 beta and a release date for version 4. The license statement in C98 comes from the file headers and the README.
- Biome's coverage of type-aware rules, and measured lint times for a small project.
- What happens to the `finished` promise when an animation is cancelled. Unverified belief: it rejects, so an interruptible animation needs a handler.

## Sources read

Eight sources were read: the Vite releases page, the Vitest 4 migration guide, the Vite 7 migration guide, the React 19 upgrade guide, the npm registry (counted once, package files included), the Zustand release notes, the TypeScript 7.1 announcement and MDN (pages and compatibility data). The React 19.3 post and the typescript-eslint tracking issue were used through search summaries only. The React 19 upgrade guide (2024) is older than the freshness bar but is still the governing document for the type changes.
