# Digest: front-end stack since 2026-04-01 (round 1, broad)

Scope: React, Vite, Vitest, TypeScript, Zustand, Node.js and GSAP as of 2026-12-30, for a small client-only browser game.

How to read it: every row was accessed on 2026-12-30. "npm registry" rows come from the package metadata, and `pub_date` is the publish date of the version named. "Undated" marks a living page with no date in the text read. Rows marked "search summary" rest on a search result for that page, not on a full read, and carry lower confidence for that reason. Rows marked "inference" combine other rows.

## 1. React

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C01 | The current stable release is React 19.3.1. React 19.3.0 (2026-09-09) is the only new minor since 2026-04-01. | https://registry.npmjs.org/react | npm registry | 2026-10-14 | 2026-12-30 | high | version/compatibility |
| C02 | Patches for four React 19 minors appeared on the same day: 19.0.9, 19.1.10, 19.2.9 and 19.3.1. Older 19 minors do receive backports. The reason for that patch day was not checked. | https://registry.npmjs.org/react | npm registry | 2026-10-14 | 2026-12-30 | high | version/compatibility |
| C03 | The last React 18.3 release is 18.3.1. Nothing has been published on that line since. | https://registry.npmjs.org/react | npm registry | 2024-04-26 | 2026-12-30 | high | version/compatibility |
| C04 | The official policy on old majors concerns security only. On learning of a vulnerability, "we release a backported fix for all major versions that are affected". The part of the page read gives no end-of-life date for any major. | https://react.dev/community/versioning-policy | React team | undated | 2026-12-30 | high | version/compatibility |
| C05 | Inference: React 19 is the maintained line. React 18 gets no routine releases, only the security promise in C04. The policy reserves patch releases for the most critical bugs and vulnerabilities, and puts new features in minors. | https://react.dev/community/versioning-policy | React team | undated | 2026-12-30 | medium | version/compatibility |
| C06 | React 18.3 equals 18.2 plus warnings for what React 19 removes, so it serves as the stepping stone. The React team also publishes a codemod recipe that covers most replacements. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C07 | React 19 requires the new JSX transform and no longer ships UMD builds. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C08 | React 19 removes `ReactDOM.render`, `ReactDOM.hydrate`, `unmountComponentAtNode` and `findDOMNode`. The replacements for the first three are `createRoot`, `hydrateRoot` and `root.unmount()`. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C09 | React 19 silently ignores `propTypes` and drops `defaultProps` on function components. It removes string refs, legacy context, module pattern factories and `createFactory`. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C10 | For tests, `act` now comes from `react`, and the other `react-dom/test-utils` helpers are gone. `react-test-renderer` is deprecated and its shallow renderer is removed. The guide recommends Testing Library. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C11 | Behavior changes in React 19: errors thrown in render are not re-thrown, `ref` is a regular prop, and reading `element.ref` is deprecated. StrictMode behavior also changed; those details were not read. | https://react.dev/blog/2024/04/25/react-19-upgrade-guide | React team | 2024-04-25 | 2026-12-30 | high | version/compatibility |
| C12 | `@testing-library/react` 16.3.3 accepts React 18 or 19. It needs `@testing-library/dom` 10 as a peer dependency. | https://registry.npmjs.org/@testing-library/react | npm registry | 2026-08-27 | 2026-12-30 | high | version/compatibility |
| C13 | Type packages for both majors are still updated: `@types/react` 19.3.4 and 18.3.33 were published on the same day. | https://registry.npmjs.org/@types/react | npm registry | 2026-12-14 | 2026-12-30 | high | version/compatibility |

## 2. Vite and @vitejs/plugin-react

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C14 | The current release is Vite 8.4.6. Vite 8.0.0 shipped on 2026-03-12, so no new major has appeared since 2026-04-01. New minors: 8.1 (2026-06-23), 8.2 (2026-07-30), 8.3 (2026-09-10) and 8.4 (2026-11-26). | https://registry.npmjs.org/vite | npm registry | 2026-12-24 | 2026-12-30 | high | version/compatibility |
| C15 | Supported lines: 8.4 gets regular patches; 7.3 and 8.3 get important fixes and security patches; 6.4 and 8.2 get security patches only. Anything older is unsupported. (Search summary.) | https://vite.dev/releases | Vite team | undated | 2026-12-30 | medium | version/compatibility |
| C16 | Publish dates fit C15: 6.4.6, 7.3.8 and 8.2.6 came out on 2026-11-09 and 8.3.8 on 2026-11-11. The last Vite 5.4 release is 5.4.21, from 2025-10-20. | https://registry.npmjs.org/vite | npm registry | 2026-11-09 | 2026-12-30 | high | version/compatibility |
| C17 | Node ranges: Vite 8.4.6 and 7.3.8 need 20.19 or later within 20, or 22.12 and later. Vite 6.4.6 accepts 18, 20, or 22 and later. | https://registry.npmjs.org/vite | npm registry | 2026-12-24 | 2026-12-30 | high | version/compatibility |
| C18 | Vite 8 replaces both esbuild and Rollup with Rolldown and Oxc. Rolldown also handles dependency pre-bundling in development. | https://vite.dev/guide/migration | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C19 | Many old options are converted automatically but deprecated: `esbuild` becomes `oxc`, and `optimizeDeps.esbuildOptions` becomes `optimizeDeps.rolldownOptions`. `build.rollupOptions` is renamed `build.rolldownOptions`, `build.commonjsOptions` does nothing, and the object form of `manualChunks` is removed. | https://vite.dev/guide/migration | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C20 | Oxc now minifies JavaScript and Lightning CSS minifies CSS. Going back to esbuild needs an explicit option and a separate install, because esbuild is now optional. CSS output may grow slightly. | https://vite.dev/guide/migration | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C21 | From Vite 7 to 8 the default browser floor rises: Chrome and Edge 107 to 111, Firefox 104 to 114, Safari 16.0 to 16.4. | https://vite.dev/guide/migration | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C22 | Default imports from CommonJS packages now resolve by one rule in development and build. A package that relied on the old difference can yield a different default value. | https://vite.dev/guide/migration | Vite team | undated | 2026-12-30 | high | version/compatibility |
| C23 | `@vitejs/plugin-react` 6.4.0 accepts Vite 8 only. Version 6.0.0 shipped on the same day as Vite 8.0.0. Version 5.2.0 accepts Vite 4.2 through 8, which makes it the bridge release. Both need Node 20.19 or later within 20, or 22.12 and later. | https://registry.npmjs.org/@vitejs/plugin-react | npm registry | 2026-12-22 | 2026-12-30 | high | version/compatibility |
| C24 | The only runtime dependency of `@vitejs/plugin-react` 6.4.0 is `@rolldown/pluginutils`. Babel and the React Compiler plugin appear as peer dependencies instead. | https://registry.npmjs.org/@vitejs/plugin-react | npm registry | 2026-12-22 | 2026-12-30 | high | version/compatibility |

## 3. Vitest

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C25 | The current release is Vitest 5.1.2. Vitest 5.0.0 shipped on 2026-09-03 and 5.1.0 on 2026-11-02. | https://registry.npmjs.org/vitest | npm registry | 2026-11-25 | 2026-12-30 | high | version/compatibility |
| C26 | Older majors still got patches in 2026: 4.1.12 came out on 2026-10-15, the same day as 5.0.5, and 3.2.7 on 2026-07-06. This is observed practice; no written support policy was read. | https://registry.npmjs.org/vitest | npm registry | 2026-10-15 | 2026-12-30 | medium | version/compatibility |
| C27 | Vitest 5 requires Vite 6.4 or later and Node 22.12 or later. The package metadata allows Node 22.12 and later within 22, 24, and 26 and later. | https://vitest.dev/guide/migration | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C28 | Vitest 4.1.12 accepts Vite 6, 7 or 8, and Node 20, 22, or 24 and later. Vitest 3.2.7 accepts Node 18, 20, or 22 and later. | https://registry.npmjs.org/vitest | npm registry | 2026-10-15 | 2026-12-30 | high | version/compatibility |
| C29 | In Vitest 5, `vite` is a required peer dependency instead of a direct one, so tests run on the project's own Vite. Yarn users must add it by hand. | https://vitest.dev/guide/migration | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C30 | In Vitest 5, `clearMocks` defaults to true. Calls recorded in setup files, at module level or in `beforeAll` are cleared before each test. | https://vitest.dev/guide/migration | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C31 | Vitest 5 is stricter: an async assertion that is not awaited fails the test, `vi.mock` and `vi.hoisted` must sit at the top level, `expect.poll` fails on timeout, and `toThrow("")` matches any message. | https://vitest.dev/guide/migration | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C32 | Coverage in Vitest 5: `coverage.include` and `coverage.exclude` match more precisely, glob thresholds no longer inherit `perFile`, and the `vitest/coverage` entry point gives way to `vitest/node`. Loose patterns can select different files after the upgrade. | https://vitest.dev/guide/migration | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C33 | Vitest 5 also removes `test.sequential`, writes generated reports to a `.vitest` directory, and stops looking for config files in parent directories. Global assignments in jsdom tests now reach the underlying window. | https://vitest.dev/guide/migration | Vitest team | undated | 2026-12-30 | high | version/compatibility |
| C34 | jsdom has had two majors since 2026-04-01: 30.0.0 (2026-07-27) and 31.0.0 (2026-11-05). Version 31.3.0 needs Node 22.22.2 or later within 22, 24.15 or later within 24, or 26 and later. | https://registry.npmjs.org/jsdom | npm registry | 2026-12-13 | 2026-12-30 | high | version/compatibility |

## 4. TypeScript

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C35 | The current stable release is TypeScript 7.1.2. Earlier stable points: 7.0.2 (2026-07-08), 6.0.3 (2026-04-16, the last 6.0) and 5.9.3 (2025-09-30, the last 5.9). | https://registry.npmjs.org/typescript | npm registry | 2026-12-17 | 2026-12-30 | high | version/compatibility |
| C36 | The native compiler written in Go is the stable `tsc` since TypeScript 7.0, in the normal `typescript` package. Version 7.1.2 depends on one binary package per platform. | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | Microsoft, TypeScript team | 2026-07 | 2026-12-30 | high | version/compatibility |
| C37 | Microsoft reports full builds typically 8 to 12 times faster than TypeScript 6. The figures are the vendor's own and come from large codebases, so a small app should expect less absolute gain. | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | Microsoft, TypeScript team | 2026-07 | 2026-12-30 | medium | performance/scale |
| C38 | TypeScript 7.0 shipped without a programmatic API; a new, different one was expected in 7.1. Tools that need the old API, such as typescript-eslint, were to run beside it on TypeScript 6 through `@typescript/typescript6` and npm aliases. | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | Microsoft, TypeScript team | 2026-07 | 2026-12-30 | high | ecosystem |
| C39 | Defaults that change after 5.9 (introduced in 6.0, kept in 7.0): `strict` is true, `module` is `esnext`, `types` is an empty list, `rootDir` is `./`, `noUncheckedSideEffectImports` is true, and `target` is the latest finished ECMAScript year. | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | Microsoft, TypeScript team | 2026-07 | 2026-12-30 | high | version/compatibility |
| C40 | TypeScript 7 no longer supports `baseUrl`, `target: es5`, `downlevelIteration`, `moduleResolution` set to `node`, `node10` or `classic`, or the AMD, UMD and SystemJS module formats. `esModuleInterop` cannot be false. `paths` entries become relative to the project root. | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | Microsoft, TypeScript team | 2026-07 | 2026-12-30 | high | version/compatibility |
| C41 | Microsoft advises moving to 6.0 first. Code that compiles cleanly there, with stable type ordering on and no ignored deprecations, should compile the same way in 7.0. | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | Microsoft, TypeScript team | 2026-07 | 2026-12-30 | high | version/compatibility |

## 5. Zustand and Node.js

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C42 | The current release is Zustand 5.1.1. Six stable 5.x releases have come out since 2026-04-01 (5.0.13 to 5.0.16, 5.1.0 and 5.1.1), so the package is actively maintained. | https://registry.npmjs.org/zustand | npm registry | 2026-12-22 | 2026-12-30 | high | ecosystem |
| C43 | No packaging break shows between 5.0.16 and 5.1.1: the entry points are identical and the major is still 5. Version 5.1.1 needs React 18 or later. The 5.1.0 release notes were not found, so behavior changes are unconfirmed. | https://registry.npmjs.org/zustand | npm registry | 2026-12-22 | 2026-12-30 | medium | version/compatibility |
| C44 | Node 26 is the Active LTS line. It entered LTS on 2026-10-28. | https://raw.githubusercontent.com/nodejs/Release/main/schedule.json | Node.js Release working group | undated | 2026-12-30 | high | version/compatibility |
| C45 | Node 24 has been in Maintenance since 2026-10-20 and ends on 2028-04-30. Node 22 is in Maintenance and ends on 2027-04-30. | https://raw.githubusercontent.com/nodejs/Release/main/schedule.json | Node.js Release working group | undated | 2026-12-30 | high | version/compatibility |
| C46 | Node 20 reached end of life on 2026-04-30 and Node 25 on 2026-06-01. | https://raw.githubusercontent.com/nodejs/Release/main/schedule.json | Node.js Release working group | undated | 2026-12-30 | high | version/compatibility |
| C47 | Planned for 2027: Node 27 is released on 2027-04-22 and becomes LTS on 2027-10-20. Node 26 moves to Maintenance the same day and ends on 2029-04-30. | https://raw.githubusercontent.com/nodejs/Release/main/schedule.json | Node.js Release working group | undated | 2026-12-30 | high | version/compatibility |

## 6. GSAP and the platform alternative

| id | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| C48 | The current release is GSAP 3.15.1. A 4.0.0 beta (beta.6) is published under the `beta` tag. | https://registry.npmjs.org/gsap | npm registry | 2026-11-04 | 2026-12-30 | high | version/compatibility |
| C49 | Webflow owns all rights in GSAP and grants a non-exclusive, worldwide license to use, reproduce, display and implement it for permitted uses only. The license took effect on 2025-04-30 and was last modified on 2025-05-30. | https://gsap.com/community/standard-license/ | Webflow (GSAP) | 2025-05-30 | 2026-12-30 | high | license/legal |
| C50 | Use on any website, web app or digital interface is free of charge, commercial use included. That covers the plugins that used to be reserved for paying members. | https://gsap.com/community/standard-license/ | Webflow (GSAP) | 2025-05-30 | 2026-12-30 | high | license/legal |
| C51 | Forbidden without written consent: using GSAP in tools that let people build visual animations without code in competition with Webflow. Also forbidden: reverse engineering it to make a competing product, and removing its notices. Inference: an ordinary game falls within permitted use. | https://gsap.com/community/standard-license/ | Webflow (GSAP) | 2025-05-30 | 2026-12-30 | high | license/legal |
| C52 | Webflow may end the license if its terms are broken and may revise it at any time. Someone who rejects a revision may keep using earlier versions under the earlier terms. Inference: these field-of-use limits make it a proprietary free license, not an open source one. | https://gsap.com/community/standard-license/ | Webflow (GSAP) | 2025-05-30 | 2026-12-30 | high | license/legal |
| C53 | The core file `gsap.min.js` in 3.15.1 is 73,357 bytes, or 28,511 bytes with gzip at level 9. Both were measured from the published package in this run. A tree-shaken bundle was not measured. | https://registry.npmjs.org/gsap | npm registry | 2026-11-04 | 2026-12-30 | high | performance/scale |
| C54 | The React helper `@gsap/react` 2.1.2 accepts React 17 or later and GSAP 3.12.5 or later within 3. It has had no stable release since 2025-01-15. | https://registry.npmjs.org/@gsap/react | npm registry | 2025-01-15 | 2026-12-30 | high | ecosystem |
| C55 | CSS `linear()` easing, which can approximate a bounce, works from Chrome and Edge 113, Firefox 112 and Safari 17.2. MDN labels it Baseline widely available, with support across browsers since December 2023. (Search summary.) | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear | MDN; versions from caniuse.com | undated | 2026-12-30 | medium | version/compatibility |
| C56 | Inference from C21 and C55: `linear()` needs newer Chrome, Edge and Safari versions than the Vite 8 default floor. An `@supports` check with a plain easing as fallback covers the gap. | https://vite.dev/guide/migration | Vite team | undated | 2026-12-30 | medium | pattern |

## Leads worth chasing

- Vitest 3 to 4: the current guide covers only 4 to 5 and links to https://v4.vitest.dev/guide/migration for the earlier step. That page was not read. Unverified belief: version 4 changed which files coverage reports by default, and restructured the worker pool options.
- Vite 6 to 7: the current guide starts at version 7. The earlier step is in the version 7 documentation at https://v7.vite.dev.
- Whether TypeScript 7.1 delivered the promised API, and whether typescript-eslint now runs on TypeScript 7 without the side-by-side setup (C38). This decides whether a linted project can use 7.x alone.
- The effect of an empty default `types` list (C39) on Vite and Vitest projects. Unverified belief: `vite/client` and any test globals must be listed explicitly.
- The Zustand 5.1.0 release notes, to settle C43.
- What the React patches of 2026-10-14 fixed (C02), and whether it affects client-only apps.
- The GSAP 4 beta: its license terms, size and release date.

## Contradictions

- Node range for Vitest 5: the guide says 22.12 or later, while the package metadata leaves out Node 23 and 25. The metadata is what package managers check. Both odd lines are past end of life, so the practical effect is small.
- Node floors differ across the tools. Vite 8 still accepts Node 20.19, but Vitest 5 does not, and Node 20 is past end of life. jsdom 31 is stricter than Vitest 5 within Node 22 and 24. For a project that uses all three, jsdom sets the floor.
- TypeScript 7.0 promised an API in 7.1, and 7.1 is out. No source read confirms that the API came with it.

## Looked for and not found

- An end-of-life date for React 18 or React 19. None appears in the part of the policy page read.
- A written Vitest support policy. Only publish dates were available (C26).
- Release notes for Zustand 5.1.0. One search returned only the README and older release pages.
- The features added in React 19.3. Only version numbers and dates were gathered.
- The details of the type changes in the React 19 guide. The section exists and has a codemod for the most common replacements, but its contents were not read.
- Browser support for the Web Animations API and for CSS keyframes and transitions. The one browser-support search covered `linear()` only.

## Sources read

Eight sources were read: the npm registry (counted once), the Node.js release schedule, the React versioning policy, the React 19 upgrade guide, the Vite migration guide, the Vitest migration guide, the TypeScript 7.0 announcement and the GSAP license. The long guides were read as extracts, not in full. The Vite releases page, MDN and caniuse.com were used through search summaries only. The React 19 upgrade guide (2024) and the GSAP license (2025) are older than the freshness bars, but each is still the governing document for its subject.
