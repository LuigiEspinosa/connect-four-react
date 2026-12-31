# Review: reality check

- **Reviewed:** `ARCHITECTURE-SPINE.md`, draft of 2026-12-31, with `.memlog.md`
- **Checked on:** 2026-12-31, official sources first. The versions in `research.md` (checked on 2026-12-30) were accepted and not looked up again.
- **No starter is used,** so there are no starter defaults to check.

## Verdict

**Pass with changes:** every named technology exists and fits, but two rules do not hold as written (the Caddy version for AD-15 and the strict reading of AD-8), one version is out of date (Biome), and eight smaller points need a few words.

## Findings that need a change

### High

**1. Stack and AD-15: "Caddy 2.11" is not exact enough. Without capabilities, only 2.11.8 or later starts from the official image.**

- Wrong as written: the official images up to 2.11.7 mark the Caddy program with a file capability as `+ep`. Linux refuses to start such a program when all capabilities are dropped. From 2.11.8 on, the image uses `+p`, and the release notes name `--cap-drop ALL` as the reason.
- Confirmed: 2.11.9 (released 2026-11-05) is the current patch, and the official image has it. This settles the open point in the memlog, which saw 2.11.4 there.
- Confirmed: running as any user works since the image change of February 2026. With a read-only file system Caddy still serves, but logs errors, because it tries to write to `/config` and `/data`. `persist_config off` and `admin off` in the Caddyfile remove the first write and the unused admin address.
- The image sets no user of its own, so the Dockerfile or the compose file must name one. Docker lets a container without root open port 80. A port above 1023 avoids the question.
- Sources: [Caddy 2.11.8 release notes](https://github.com/caddyserver/caddy/releases/tag/v2.11.8), [official Dockerfile of 2.11](https://github.com/caddyserver/caddy-docker/blob/master/2.11/alpine/Dockerfile), [official image list](https://github.com/docker-library/official-images/blob/master/library/caddy), [change for any user](https://github.com/caddyserver/caddy-docker/pull/441), [Caddyfile options](https://caddyserver.com/docs/caddyfile/options)
- **Change in the Stack:** `| Caddy | 2.11.9, never below 2.11.8 |`

**2. AD-8: `encoding/json/v2` with unknown fields refused is not yet "matches the table exactly".**

- Confirmed: the package refuses repeated names by default, refuses unknown names with `RejectUnknownMembers(true)`, and treats names as case-sensitive. It also refuses `3.0`, `3e0`, `"3"` and a second value after the first.
- Not covered by the package: a field that is missing, and a field that is `null`. Both are read as the zero value, and so is a whole message that is only `null`. For `column`, zero is a valid column. The documentation says this for `null`. Missing fields were checked with a small local program (Go 1.26.4 with the experiment flag).
- Source: [json/v2 in Go 1.27.5](https://github.com/golang/go/blob/go1.27.5/src/encoding/json/v2/arshal.go)
- **Change in AD-8:** "The server reads it with `encoding/json/v2`, refuses unknown fields, and checks itself that every field is there and not `null`, because the package reads both as zero." Add one example of each to `shared/messages.json`.

### Medium

**3. AD-4: `cqi` and `cqb` need a container, and the rule does not say which element it is.**

- Confirmed: the units and `container-type` work from Chrome 105, Firefox 110 and Safari 16, so in all three oldest browsers. `svh` does too.
- Missing: `cqb` works only inside an element with `container-type: size`. With `inline-size`, or without a container, the unit silently falls back to the size of the window, which is what the rule wants to prevent.
- Missing: an element never measures itself, only its nearest container further out. A custom property that holds `cqi` is copied as text and measured where it is used. So `--t-display` and `--page-pad` work inside the container, but on the container itself they measure something outside, and inside a second container they measure that one.
- Good to know: an element with `container-type: size` does not grow with its content. The definite height of AD-4 is therefore needed, and content that is too tall has to scroll.
- Sources: [CSS Conditional 5](https://drafts.csswg.org/css-conditional-5/#container-lengths), [CSS Variables 2](https://drafts.csswg.org/css-variables-2/#defining-variables), [MDN, container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries), [MDN browser data](https://github.com/mdn/browser-compat-data/blob/main/css/types/length.json)
- **Change in AD-4:** "The game's outermost element fills the given one and is the only size container (`container-type: size`). What stands inside it uses CSS Modules and measures it (`cqi`, `cqb`), never the window." And after "with the same numbers in `cqi`": "and uses them only inside that element, never on it".

**4. Stack: Biome 2.6.8 is not the current release.**

- Wrong: 2.6.12 is current (2026-12-22). 2.6.8 is from 2026-11-15, and four releases followed.
- Confirmed: it checks TypeScript and CSS. Files named `.module.css` are read as CSS Modules without a setting. The package has no dependency on `typescript`, not even an optional one.
- Sources: [npm registry](https://registry.npmjs.org/@biomejs/biome), [changelog](https://github.com/biomejs/biome/blob/main/packages/%40biomejs/biome/CHANGELOG.md), [configuration](https://biomejs.dev/reference/configuration/#cssparsercssmodules)
- **Change in the Stack:** `| Biome | 2.6.12 |`

**5. Owner's step 2: on a free plan, the oldest TLS version is one setting for the whole zone.**

- Confirmed: the setting is available on every plan for the whole zone. For one hostname it needs Advanced Certificate Manager, which is a paid extra. "Always Use HTTPS" also covers every hostname of the zone. A redirect rule can do the same for one hostname.
- The step reads as if it touched this game only. It changes the owner's other sites too.
- Sources: [Cloudflare, minimum TLS version](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/minimum-tls/), [Cloudflare, Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/)
- **Change in step 2:** "Cloudflare: TLS 1.2 as the oldest version (one setting for all hostnames of the zone), plain HTTP always sent on to HTTPS, ..."

**6. Owner's step 2: one Cloudflare feature that adds a script cannot be switched off for one hostname.**

- Confirmed: configuration rules (10 on a free plan) switch off Rocket Loader, email obfuscation, Zaraz and the visitor measurement for one hostname.
- Not possible that way: Bot Fight Mode, the bot protection of the free plan, always adds its own script to HTML pages, and rules cannot make an exception from it. The policy of AD-7 would block an inline script, so the game would run, but the page would not be unchanged as the step promises.
- Whether the zone uses this feature was not checked.
- Sources: [Cloudflare, Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/bot-fight-mode/), [Cloudflare, configuration rules](https://developers.cloudflare.com/rules/configuration-rules/settings/)
- **Change at the end of step 2:** "(Bot Fight Mode knows no exception for one hostname: check first whether the zone uses it)"

**7. AD-12 and owner's step 11: name how the hub knows that a connection comes from Cloudflare (NFR-13).**

- Confirmed: `CF-Connecting-IP` holds the address of the visitor and is sent on every plan, unless the transform "Remove visitor IP headers" is on.
- Before this header is used for limits, Cloudflare asks for proof of the connection itself: a client certificate that belongs to the owner's zone or hostname (Authenticated Origin Pulls, on every plan), or a Cloudflare Tunnel. The step names no method, so a story could choose a weaker one.
- Source: [Cloudflare, HTTP headers](https://developers.cloudflare.com/fundamentals/reference/http-headers/#cf-connecting-ip)
- **Change in step 11:** "Hub: this hostname accepts only connections that prove that they come through the owner's Cloudflare zone, by its own client certificate or a tunnel, so that the player's address can be trusted (NFR-13)."

**8. AD-15: "secrets of the deploy job" needs a GitHub environment.**

- Confirmed: this is possible for free in a public repository. Secrets of an environment reach only jobs that name it, and the environment can be limited to the branch `main`. Ordinary repository secrets have no such limit.
- Confirmed: a concurrency group keeps two deploys from running at once. By default, a newer waiting run replaces an older waiting one, which fits here.
- Sources: [GitHub, environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), [GitHub, concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)
- **Change in AD-15:** "The key, the address and the account are secrets of a GitHub environment that only `main` may use. The deploy job runs only for a push to main and never twice at once." Step 7: "GitHub: the environment with these secrets ..."

### Low

**9. AD-10: the message handler runs promptly in a hidden tab, but not on an iPhone.**

- Confirmed for Chrome: its timers slow down to once a second and, after 5 minutes, up to once a minute. An open WebSocket is not on Chrome's list of exceptions, although MDN says so. WebSocket events are in the group of tasks that Chrome does not slow down.
- Confirmed for Firefox: timers in hidden tabs run at most once a second. Messages arrive as events, not as timers. No official sentence says it for the handler, so this part rests on the source code and the general design.
- Safari on a Mac slows timers down and still lets network events wake the page. On an iPhone or iPad, a hidden tab is suspended completely when possible, so no handler runs and the connection is lost. `return` and the held seat cover this, but only for its 5 minutes.
- Firefox also delays new connections by itself after repeated failures, up to 60 seconds. The 15 seconds of AD-10 are therefore not an upper limit there. No change needed.
- Sources: [Chrome, timers](https://developer.chrome.com/blog/timer-throttling-in-chrome-88), [Chromium, task types](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/platform/scheduler/main_thread/frame_scheduler_impl.cc), [WebKit, power use](https://webkit.org/blog/8970/how-web-content-can-affect-power-usage/), [Firefox, WebSocketChannel](https://github.com/mozilla-firefox/firefox/blob/main/netwerk/protocol/websocket/WebSocketChannel.cpp), [MDN, page visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)
- **Change in AD-10,** after "never by a timer": "A phone may suspend a hidden page completely: then only the held seat and `return` help."

**10. Stack: `go.mod` fetches the Go version for the developer, but not inside the official Go image.**

- Confirmed: with the default setting `GOTOOLCHAIN=auto`, Go 1.26 downloads and runs the version that the `go` or `toolchain` line names, if that is newer.
- The official Go image sets `GOTOOLCHAIN=local`. There, a build with an older image stops instead of fetching.
- Sources: [Go toolchains](https://go.dev/doc/toolchain), [official Go image](https://github.com/docker-library/golang/blob/master/1.27/alpine3.24/Dockerfile)
- **Change in the Stack:** `| Go, R2 | 1.27.5, the same in go.mod and in the Dockerfile |`

**11. AD-14: `govulncheck` fails the job only in its normal text output, and only for code that is really called.**

- Confirmed: it ends with an error when the program calls a function with a known weakness. With JSON, SARIF or OpenVEX output it always ends successfully. A known weakness in a package that is imported but not called is shown without failing.
- It knows only what is in Go's own database. The Stack's "never below 1.8.16" is still needed for this reason.
- The current version is 1.11.0. The spine names none.
- Source: [govulncheck](https://pkg.go.dev/golang.org/x/vuln/cmd/govulncheck)
- **Change in AD-14:** "`govulncheck` (text output, pinned version)"

## Confirmed, no change needed

| Nr. | Where | What was confirmed | Source |
|---|---|---|---|
| 12 | AD-8, Stack | `encoding/json/v2` is in the standard library of Go 1.27 without a flag. No sentence was found that puts it under the compatibility promise by name. It is an accepted, released package, and the release notes call only other packages experimental, so the promise covers it (inference) | [Go 1.27 notes](https://go.dev/doc/go1.27) |
| 13 | AD-8, Limits | coder/websocket 1.8.17: compression is off by default, no subprotocol is needed, `SetReadLimit(1024)` sets the message limit and closes the connection above it. `OnPingReceived` and `OnPongReceived` allow counting, and run only while the server is reading | [accept.go](https://github.com/coder/websocket/blob/v1.8.17/accept.go), [read.go](https://github.com/coder/websocket/blob/v1.8.17/read.go) |
| 14 | AD-12 | The library's own origin check accepts the same host and ignores upper and lower case, so the spine's exact comparison before it is needed, and the two do not get in each other's way | [accept.go](https://github.com/coder/websocket/blob/v1.8.17/accept.go) |
| 15 | AD-7 | `connect-src wss://host` covers the WebSocket in all three oldest browsers. Naming the host is right: MDN warns that `'self'` does not cover it everywhere | [MDN, connect-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src), [CSP 3](https://w3c.github.io/webappsec-csp/) |
| 16 | AD-7 | `worker-src 'self'` works from Chrome 59, Firefox 58 and Safari 15.5. Vite 8 writes `new Worker(new URL(...), {type: 'module'})` as a file of its own, not inline | [Vite, workers](https://vite.dev/guide/features#web-workers), [MDN browser data](https://github.com/mdn/browser-compat-data/blob/main/http/headers/Content-Security-Policy.json) |
| 17 | AD-7 | Style changes through `element.style` are allowed under `style-src 'self'`. A `style` attribute written as text is not. For `Element.animate()` the CSP text has no check at all, but no source says so in a sentence | [MDN, style-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src), [CSP 3](https://w3c.github.io/webappsec-csp/) |
| 18 | AD-7 | The Vite 8 settings are `build.assetsInlineLimit: 0` and `build.modulePreload: { polyfill: false }`. No other inline output by default was found in its documentation. Imports that end in `?inline` or `?worker&inline`, and a `<style>` in `index.html`, would still be inline | [Vite, build options](https://vite.dev/config/build-options), [Vite, CSP](https://vite.dev/guide/features#content-security-policy-csp) |
| 19 | AD-5 | Vite replaces `import.meta.env.VITE_ONLINE` during the build, also when it is not set, so the code behind the switch can fall away. The CI check of AD-5 stays the proof | [Vite source, define](https://github.com/vitejs/vite/blob/v8.4.6/packages/vite/src/node/plugins/define.ts) |
| 20 | AD-10, step 14 | Cloudflare passes WebSockets on every plan. It has an idle limit but states no number, so the nine-minute test is the right check | [Cloudflare, WebSockets](https://developers.cloudflare.com/network/websockets/) |
| 21 | AD-14 | `docker compose up` replaces a container when its image digest or its configuration changed. It creates the new one, stops and removes the old one, and only then starts the new one, so two never run at once (Compose 5.8.1) | [Compose source](https://github.com/docker/compose/blob/v5.8.1/pkg/compose/reconcile.go), [docker compose up](https://docs.docker.com/reference/cli/docker/compose/up/) |
| 22 | AD-6 | A container that is only on an internal network can be reached by a proxy on the same network and has no way out | [Docker, internal networks](https://docs.docker.com/reference/cli/docker/network/create/#internal) |
| 23 | AD-14 | `npm audit --omit=dev --audit-level=high` fails the job from "high" up. It also fails when the registry gives no answer, so a release then waits | [npm audit](https://docs.npmjs.com/cli/commands/npm-audit) |
| 24 | AD-14 | `go mod verify` fails when a stored module was changed. On a fresh CI machine it adds little, because the build already compares with `go.sum` | [Go modules](https://go.dev/ref/mod#go-mod-verify) |
| 25 | AD-15, steps 7 and 12 | A new image in GitHub's registry is private at first, so both steps are needed. A public one can never be private again | [GitHub, package visibility](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility) |

## What could not be checked

- Nothing was run in a container or in a browser. That the image starts with the rights of AD-15, and that the built page works under the policy of AD-7, rests on documentation and source code. The tests of AD-7 and the first deploy have to show it.
- The plan and settings of the owner's Cloudflare zone, and the Docker and Compose versions on the server, were not looked at.
- Points 12, 17 and 9 (Firefox) have no single official sentence. They are marked where they stand.
- Traefik was not part of this check. `research.md` already lists its open question.
