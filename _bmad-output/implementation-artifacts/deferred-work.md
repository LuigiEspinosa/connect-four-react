# Deferred work

- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: The start and setup screens have no test.
  evidence: `npm run coverage` reports 0% for `App.tsx`, `SplashScreen.tsx` and `SetupScreen.tsx`. Set `test.css: true` in `vite.config.ts` with the first such test: by default Vitest makes up a class for any name, so a test cannot see a wrong one.
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: `align-items` is misspelled on the start and setup screens, so browsers ignore it.
  evidence: `src/screens/SplashScreen.module.css:51` and `src/screens/SetupScreen.module.css:50`; the build warns about both. The step that redraws these screens replaces the rules.
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: The logo badge gets no style on the start and setup screens.
  evidence: The class names differ. `src/screens/SplashScreen.tsx:19` asks for `logoBadge` where its stylesheet has `locoBadge`, and `src/screens/SetupScreen.tsx:17` asks for `logobadge` where its stylesheet has `logoBadge`.
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: A disc sits at the left of its cell instead of in the middle.
  evidence: `justify-center` at `src/components/Board/Board.module.css:30` is not a CSS property. The screens show only an empty board, so this appears with the game screen.
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: A disc has no shadow.
  evidence: The second layer of `--shadow-token` in `src/index.css` has five lengths where a shadow takes at most four, so browsers drop the whole value. This also appears with the game screen.
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: On Windows, git silently ignores a new file in `src/assets/icon/`.
  evidence: The older rule `Icon` in `.gitignore` matches that folder where file names are not case-sensitive, so a new icon does not show in `git status`. The local build passes and the workflow then fails on the missing file. The exception `!src/assets/icon/` solved it in a scratch clone.
  status: closed on 2026-12-31
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: `README.md` and `AGENTS.md` do not mention the Node version, the commands or the workflow.
  evidence: `README.md` holds a title and a design link. The workflow runs after a push to `main`, so `AGENTS.md` should also say what to do when a run fails.
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: A move from a computer or an online player counts only for the game, the player and the turn it was made for.
  evidence: Required behavior for the stories that add those players.
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: pre-existing security finding, tracked privately
  evidence: tracked privately
  status: closed on 2026-12-31
- source_spec: `_bmad-output/implementation-artifacts/spec-buildable-baseline.md`
  summary: pre-existing security finding, tracked privately
  evidence: tracked privately
  status: closed on 2026-12-31
