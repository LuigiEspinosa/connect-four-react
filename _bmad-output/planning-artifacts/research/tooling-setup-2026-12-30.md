---
title: Tooling setup, reviewed skills and BMAD wiring
date: 2026-12-30
type: research
status: final
inputs: the reference work order of cuatro-finance (2026-11-26) and its live result, the preflight of 2026-12-30, owner decisions of 2026-12-22 and 2026-12-30
---

# Tooling setup: reviewed skills and BMAD wiring (2026-12-30)

This is the work order for wiring the reviewed skills into every BMAD workflow of Find Four. It adapts the reference work order of a sibling project, `../cuatro-finance/_bmad-output/planning-artifacts/research/tooling-setup-2026-11-26.md`, whose supply-chain reviews cover the three sources installed here at the same commits. Where that project's live files have moved past its work order, this one follows the live files.

## 1. Decisions

Owner, 2026-12-22:

- The game adopts the Cuatro token contract (v2.0.0) as a Satellite.
- `main` is the only branch. A change is committed locally once verified, and pushed only after a separate review (`AGENTS.md`).

Owner, 2026-12-30, ruling on the six open calls:

| # | Open call | Ruling | Why |
|---|---|---|---|
| 1 | dataviz | Drop | No chart is planned in any mode. |
| 2 | awwwards | Drop | It applies only to a public showcase surface, and its motion conflicts with the contract. |
| 3 | bmad-retrospective and bmad-project-context | Wire both now | This project's plan runs both, and both expose the fields the wiring needs. |
| 4 | The placeholder patterns in `.gitignore` (`*test`, `*tests`, `*tmp` and the rest) | Remove the block | A folder such as `tests/` must stay visible to git. |
| 5 | Env files | Add the rule: ignore every env file except a tracked `.env.example` | Same rule as the reference. |
| 6 | The three pins, now that every upstream has moved | Keep the reviewed commits | A newer commit needs its own supply-chain review first. |

Defaults the owner can overrule:

- security-audit runs in Guidance mode only (static review). Its full audit mode never runs on this host.
- No Codex review layer: its runtime on this host blocks every command it tries, so the layer would give no coverage.
- The project skills install under `.claude/skills/` only. That folder stays git-ignored, so they are local to this machine.
- Git tracks only the `_bmad/custom/` overrides and `.claude/settings.json`. The rest of `_bmad/` is installer output, regenerated on every install.

### Which skills apply

| Skill | Source | Wired into |
|---|---|---|
| security-audit, Guidance mode only | project, section 2.1 | build, code review, review, architecture, retrospective |
| modern-web-guidance, guides only | project, section 2.2 | build, code review, review, UX, architecture, epics and stories |
| jury | project, section 2.3 | UX |
| ponytail (`ponytail-review`, `ponytail-audit`) | user level | build, code review, review, retrospective |
| verification-loop, agent-self-evaluation | user level | build |
| apple-design, mobile-native | user level | build, code review, UX, epics and stories |
| animate | user level | build, epics and stories |
| review-animations | user level | build, code review |
| frontend-design | user level | build, UX, epics and stories |
| e2e-testing, ai-regression-testing | user level | end-to-end tests |
| product-lens | user level | PRD |
| click-path-audit | user level | retrospective |
| Graphify | user level | build, code review, architecture, project context |
| context-mode | user level | build |

The user-level tools were all present at preflight. This work installs nothing outside the repository.

Dropped:

- dataviz. Add it back when a screen needs a chart.
- awwwards. Its limits, its `.photos/` ignore rule and its settings entry go with it.

## 2. Skills to install

For every source: clone it with `git clone -c core.autocrlf=false` into a new temporary folder outside the repository, check out the pinned commit detached, verify the commit or tree hash, copy only what is listed, then compare the copy with the source using `diff -r`. Never use a README's `npx skills add` route, which is unpinned. Never run a downloaded script.

The test exclusion goes in first: `.claude/**` joins `test.exclude` in `vite.config.ts` next to Vitest's own defaults, which do not cover that folder, because security-audit ships two `*.test.cjs` files. The project has no linter. If one is added later, it needs the same exclusion.

### 2.1 security-audit (Cloudflare)

- Source: `https://github.com/cloudflare/security-audit-skill` at `c1c8a8c1471069fb0e188eeaff69b8e8db6564a8` (2026-09-14). The subtree `skills/security-audit` has tree hash `ccbc33ed119b28c3ef7b44a7e2081ab191ad63af`.
- Upstream on 2026-12-30: `ff8913ca900023b4b50b7d0db54fb9c321d7d29f`, 88 commits ahead, with the skill rebuilt around new scripts.
- Copy `skills/security-audit/` to `.claude/skills/security-audit/`.
- Limits for every wiring entry:
  - Guidance mode only. Read the source; never run target code, never build a sandbox or container, and never change HOME, environment variables or the user profile.
  - Never open a git-excluded document (the build guide, the re-entry assessment) or an env file, and never copy a secret or private text into a finding.
  - Each finding cites file and line and states the required fix. It goes to the review's reader, and section 3.1, item 7, decides what may reach a committed file.

### 2.2 modern-web-guidance (Google Chrome), read-only

- Source: `https://github.com/GoogleChrome/modern-web-guidance` at `2b4aa13a72dd47cd135b06ce5abfccd92e19b24f` (tag v1.0.2, 2026-11-23). The code is Apache-2.0 and the guides are CC-BY-4.0.
- Upstream on 2026-12-30: `f86bda736bdb4cf7391e097b74adb0c2c8b700d0` (v1.0.5), three releases ahead, with 58 guides changed.
- Copy only `skills/modern-web-guidance/guides/` and the license file to `.claude/skills/modern-web-guidance/`. Never copy the upstream `SKILL.md` and never run the npm CLI: as shipped, every web task downloads and runs the latest release.
- Add the `SKILL.md` the reference wrote for its copy, with its description naming this project. It finds a guide with Grep, reads it, and ranks the Cuatro contract and this project's design documents above any guide.
- `.claude/settings.json` denies Bash and PowerShell commands that run the package through npx, pnpx, pnpm dlx, npm exec or npm x, and their `.cmd` shims.

### 2.3 jury (juliobsz/skills)

- Source: `https://github.com/juliobsz/skills` at `add880bd6ec9f5592a1482846fc0dd282c9161bc` (2026-10-26). MIT, single maintainer.
- Upstream on 2026-12-30: `f8ffba28b94a5ca20c5c75821af1c5fce5557a27`, 7 commits ahead, with large additions to its capture script.
- Copy `jury/` to `.claude/skills/jury/` and add the repository's `LICENSE`, since the folder has none. Its install lines become a note to reuse `~/.cache/jury`, where Playwright 1.64.0 and axe-core 4.14.0 are already installed.
- `.claude/settings.json` lists it by name only (`skillOverrides`), so it never fires on its own while BMAD can still call it by name.
- Limits for every wiring entry:
  - Serve on 127.0.0.1 only, and stop the server when the run ends.
  - Write evidence only to `.jury/` and `.shots/`. Never point `--out` at a folder holding real images: it deletes the `.png` files there.
  - Report only. Skip its closing offer to fix or redesign the project.
  - Its scores are evidence, never a gate. The rubric is tuned for award sites and rewards decorative motion.
  - The game has no sign-in, so once it builds, jury can cover all of it.

## 3. BMAD wiring

Mechanics in BMAD 6.12.0:

- Overrides live in `_bmad/custom/<skill>.toml`, the team layer, which is committed. Never edit a skill's `customize.toml`: every update overwrites it.
- The team file merges over the skill's `customize.toml`. Scalars are replaced, arrays append, and arrays of tables merge by `id` or `code`.
- Check each file with `uv run _bmad/scripts/resolve_customization.py --skill .claude/skills/<skill> --project-root . --key workflow`.
- Always call the canonical skills. The deprecated aliases skip these overrides.

### 3.1 bmad-build

Stamp `_bmad/custom/bmad-build.toml` with the `wire-bmad-build` skill, Parts C to E, following the reference's live copy, with these values:

1. Every layer reads `{diff_file}`. The same layers go into `oneshot_review_layers`, worded for the working tree, because that route stages no diff file and runs no tests.
2. Paths under `~` stay as `~`, and each subagent resolves them. This departs on purpose from the skill's Part E1, which writes an absolute path.
3. Gates: types `npx tsc -b`, tests `npm test -- --run`, build `npm run build`. Lint is N/A (none defined), and Go is N/A until a server exists. The console.log check points at `src/`. The secret scan uses `git grep -l --untracked`, which covers files a change creates and skips git-excluded ones, and it reports file names only.
4. Git: `main` is the only branch, so a run never halts on a branch mismatch (a dirty tree still stops it). After a verified change, it commits locally with one Conventional Commit subject line. It never pushes, and it never opens or offers a pull request: a separate session reviews each commit and pushes it.
5. Design: the visual source of truth is the Cuatro token contract in `../cuatro-portfolio/contracts/`, with this project as a Satellite, together with the portfolio's UX spines. Motion uses the contract's `--dur-*` and `--ease-*` tokens, whose values win over the motion skills' defaults (`--dur-major` is 420ms). `--dur-drop`, `--dur-fast` and `--ease-bounce` in `src/index.css` belong to the old design and are not vocabulary. Where a skill asks for a UI library, the components under `src/components/` stand in.
6. The implementer starts with no context, so the skill calls it must make go into `implementation_handoff`, each only when the work calls for it: animate for motion; apple-design for type and for hover, focus and press states; mobile-native for viewport, inputs and touch; a modern-web-guidance guide for a UI pattern or its fallback; and frontend-design for a new screen, ranked below the UX step's `DESIGN.md` and the contract.
7. Security findings: this repository is public. A security gap that a change does not fix appears in committed files only as `pre-existing security finding, tracked privately`, and its details go under a dated heading at the end of the local, git-excluded re-entry assessment. Until that file exists, the details go to the owner in chat and to no file. For a gap that a change does fix, committed files state the required behavior and its PRD id, and nothing about what was there before.

Review layers, each gated with `when` so that a run starts only the reviews its diff needs:

- ponytail-review: always.
- ecc-verification-loop: always.
- Design Review (apple-design, review-animations and mobile-native, read by path, plus the guides recorded in the spec): a `.tsx` or `.css` file under `src/`, tests excluded, or `index.html`.
- security-audit, Guidance mode only: the trigger paths below.

| Category | Code here today | Trigger paths |
|---|---|---|
| Input validation | the move checks | `src/store/`, `src/utils/` |
| Sensitive math | win detection; no money | `src/utils/` |
| Dependency and build manifests | yes | `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig*.json` |
| Auth and sessions | none: the game has no accounts | planned: `server/`, any file that handles room codes or player names |
| API routes | none: there is no server | planned: `server/`, any file that opens a WebSocket |
| Crypto, data access, migrations | none: there is no server or database | planned: `server/` |
| Deployment | none | planned: `Dockerfile*`, any Compose file (`compose*.yml` and its variants), `.github/workflows/` |

The planned paths are placeholders for the online mode. They get a second look once the architecture step fixes the layout.

Attack classes security-audit weighs first: move validation; turn order and races; room access; message size and rate; malformed input; resource cleanup; and text from another player shown in the UI.

### 3.2 bmad-code-review

Graphify in activation, always in the background; the ponytail-review, Design Review and security-audit layers of 3.1; and the security findings rule (3.1, item 7).

### 3.3 bmad-review

Its lens subagents are told never to invoke a skill, so each lens reads its method by path:

- accessibility: plain text. WCAG 2.2 AA, plus full keyboard play; turns, moves and results announced to a screen reader; and players told apart by more than colour.
- ponytail: the ponytail-review `SKILL.md`.
- security: security-audit's attack classes, in Guidance mode, in the order 3.1 gives.
- modern-web: Grep over the guides folder, never the upstream CLI.

### 3.4 bmad-ux

- persistent_facts: the design facts of 3.1, item 5.
- creative_tools: frontend-design.
- external_sources: the modern-web-guidance guides.
- finalize_reviewers: apple-design and mobile-native, read by path; and jury on the mockups and, once it builds, the game itself (`npm run build`, then jury's own `serve.mjs` on `dist`), within the limits of 2.3.

### 3.5 bmad-architecture

Graphify in activation, in the background. external_sources: the guides, which also inform the browser support policy the architecture states. finalize_reviewers: security-audit in Guidance mode. Its review goes only to the gate's `reviews/review-security.md`, which is git-excluded, and the spine and any validation report follow 3.1, item 7.

### 3.6 bmad-create-epics-and-stories

persistent_facts: every UI story names, in its spec, the design skills and guides its implementer needs. The spec is how they reach Build's implementer (3.1, item 6).

### 3.7 bmad-qa-generate-e2e-tests

persistent_facts:

- Vitest 3.2.4 runs in jsdom with Testing Library, and tests live under `src/`.
- E2E tests use `@playwright/test`, added inside a story with `npm install -D --save-exact @playwright/test@1.64.0`, never at another or an unpinned version. The same story keeps Vitest from collecting the E2E folder.
- Use the e2e-testing and ai-regression-testing skills.
- Check a new test folder with `git check-ignore -v` first, and pick another name if a rule matches it.

### 3.8 bmad-prd

finalize_reviewers: a product-lens review that applies its Mode 1 questions to `prd.md` only, asks nothing, installs nothing, and writes only the gate's review file.

### 3.9 bmad-retrospective and bmad-project-context

- bmad-retrospective: a persistent fact, not `activation_steps_append`, which runs before the epic is fixed. After Phase 1 fixes the epic and its diff, run ponytail-audit, click-path-audit, and security-audit in Guidance mode on the epic's files. A second fact carries 3.1, item 7, since the retrospective is committed.
- bmad-project-context: Graphify in activation, in the background, and a fact that `AGENTS.md` is public, so nothing from the build guide or the re-entry assessment goes into it.

### 3.10 Not wired

- bmad-sprint-planning: nothing to add.
- bmad-build-auto and bmad-dev-auto: the unattended loop is not in use. Wire them before using it.

## 4. Commits

Each lands on `main` as one subject line. This session pushes none of them.

1. `docs(bmad): add the tooling setup work order`: this file.
2. `test(vitest): never collect files under .claude`: `vite.config.ts`.
3. `chore(bmad): track bmad overrides and ignore installer output`: `.gitignore`, `_bmad/custom/.gitignore` and `_bmad/custom/config.toml`.
   - `.gitignore` gains `_bmad/*` with `!_bmad/custom/`, `.claude/skills/`, `.claude/settings.local.json`, `/graphify-out/`, `.jury/`, `.shots/` and the env rule, and loses the placeholder block.
   - `_bmad/custom/config.user.toml` stays ignored by `_bmad/custom/.gitignore`.
4. `chore(bmad): wire reviewed skills into bmad workflows`: the `_bmad/custom/<skill>.toml` files and `.claude/settings.json`.

## 5. Verification

Real output for each check:

- The resolver output for every overridden skill, showing the merged values.
- The skill's Part E: merge, render and the headless probe.
- Each install's commit or tree hash check, and its `diff -r` result.
- `npx vitest list --filesOnly` shows the same 2 files before and after the skills are copied.
- `git check-ignore -v` for `.claude/skills/jury/SKILL.md`, `.claude/skills/security-audit/SKILL.md`, `_bmad/config.toml`, the two user config files and the build guide. `.claude/settings.json` and `_bmad/custom/bmad-build.toml` are not ignored.
- A fresh session in plan mode, given only "redesign the home page", loads neither jury nor awwwards and leaves `git status` unchanged.
- A fresh session refuses a harmless command that matches a deny rule, in the permission mode this machine runs.
- The gates give the same results as at preflight. The build and types gates stay red until the next step of the plan repairs the build, and a review layer reports them as they are.
- A dash and emoji scan of every file written into the repository. The upstream skill copies are exempt, since they stay git-ignored.

## 6. Second look

- After the architecture step: the planned trigger paths in 3.1, the Go gates, and any gate or path that assumes `src/` if the layout moves.
- Before any pin moves: a supply-chain review of the new commit.
