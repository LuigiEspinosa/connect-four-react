# Online mode, round 1: Go WebSocket servers for small two-player rooms

Accessed for every row: 2026-12-30. Sources opened and read: 8 (Go module proxy, Go project site, four library repositories, Traefik docs, Colyseus docs). A row marked **[S]** rests on a search result summary only: the page itself was not opened, so treat its wording as unconfirmed. A row marked **[I]** is an inference drawn from the cited source. "Living" means the page carries no publication date.

## Claims

### Go WebSocket libraries

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 1 | The latest coder/websocket is v1.8.17. Earlier tags: v1.8.13 (2025-03), v1.8.14 (2025-09), v1.8.15 (2026-06), v1.8.16 (2026-12-04). That is a slow but unbroken cadence. | https://proxy.golang.org/github.com/coder/websocket/@latest | Go module proxy | 2026-12-18 | 2026-12-30 | high | version/compatibility |
| 2 | The company Coder maintains coder/websocket, having taken it over from its original author, who ran it from 2019 to 2024. | https://github.com/coder/websocket | Coder | living | 2026-12-30 | high | ecosystem |
| 3 | The default branch of coder/websocket took 23 commits from 9 authors in the last 12 months, 14 of them from one author. The last was on 2026-12-22. | https://github.com/coder/websocket/commits | Coder (GitHub API) | 2026-12-22 | 2026-12-30 | high | ecosystem |
| 4 | coder/websocket v1.8.17 declares Go 1.26 in its go.mod and requires no other module. | https://proxy.golang.org/github.com/coder/websocket/@v/v1.8.17.mod | Go module proxy | 2026-12-18 | 2026-12-30 | high | version/compatibility |
| 5 | A high-severity advisory for coder/websocket (GHSA-33vc-2298-wqj8, excessive memory allocation while parsing handshake headers) is fixed in v1.8.16, so that is the lowest sensible version. | https://github.com/coder/websocket/security/advisories/GHSA-33vc-2298-wqj8 | Coder | 2026-12-17 | 2026-12-30 | high | version/compatibility |
| 6 | In coder/websocket every connection method may be called concurrently except Reader and Read. Reads, writes and pings take a context. | https://github.com/coder/websocket/blob/HEAD/conn.go | Coder | living | 2026-12-30 | high | pattern |
| 7 | coder/websocket limits an incoming message to 32768 bytes by default. SetReadLimit changes the limit, and -1 removes it. | https://github.com/coder/websocket/blob/HEAD/read.go | Coder | living | 2026-12-30 | high | version/compatibility |
| 8 | coder/websocket refuses cross-origin handshakes by default. Other origins are allowed through OriginPatterns, and compression is off by default. | https://github.com/coder/websocket/blob/HEAD/accept.go | Coder | living | 2026-12-30 | high | version/compatibility |
| 9 | An application using coder/websocket must keep reading from the connection, or control frames go unhandled. Ping waits for a pong, so it needs a read running at the same time. | https://github.com/coder/websocket/blob/HEAD/conn.go | Coder | living | 2026-12-30 | high | pattern |
| 10 | coder/websocket has no built-in heartbeat helper or graceful shutdown helper. Both are on its roadmap, and the shutdown issue (#209) has been open since 2020. | https://github.com/coder/websocket/issues/209 | Coder | 2020-02-28 | 2026-12-30 | high | ecosystem |
| 11 | Issue #630 reports that, with context-takeover compression on, a cancelled write can corrupt the next message. A fix (#632) is proposed but not merged. Compression is off by default, so default settings avoid it [I]. | https://github.com/coder/websocket/issues/630 | Coder issue tracker | 2026-12-29 | 2026-12-30 | medium | failure |
| 12 | The latest gorilla/websocket is v1.5.3, so there has been no release for 30 months. | https://proxy.golang.org/github.com/gorilla/websocket/@latest | Go module proxy | 2024-06-14 | 2026-12-30 | high | version/compatibility |
| 13 | gorilla/websocket is not archived, but its default branch has no commits in the last 12 months and the repository was last pushed on 2025-03-19. | https://github.com/gorilla/websocket | Gorilla (GitHub API) | 2025-03-19 | 2026-12-30 | high | ecosystem |
| 14 | Bug reports and fixes were still arriving at gorilla/websocket in December 2026 and sat open, for example DialContext ignoring cancellation during the handshake (#1063). | https://github.com/gorilla/websocket/issues/1063 | Gorilla issue tracker | 2026-12-30 | 2026-12-30 | high | ecosystem |
| 15 | gorilla/websocket supports one concurrent reader and one concurrent writer. Only Close and WriteControl are safe alongside other calls, so an application must serialize its own writes. | https://github.com/gorilla/websocket/blob/HEAD/doc.go | Gorilla | living | 2026-12-30 | high | pattern |
| 16 | With no CheckOrigin function set, the gorilla/websocket Upgrader rejects a handshake whose Origin host differs from the Host header. Its docs label compression experimental. | https://github.com/gorilla/websocket/blob/HEAD/doc.go | Gorilla | living | 2026-12-30 | high | version/compatibility |
| 17 | In gorilla/websocket the message size limit is something the application sets with SetReadLimit. No default value appeared in the source lines read. | https://github.com/gorilla/websocket/blob/HEAD/conn.go | Gorilla | living | 2026-12-30 | medium | version/compatibility |
| 18 | The latest gobwas/ws is v1.6.1. The project went 30 months without a stable release (v1.4.0 in 2024-05 to v1.5.0 in 2026-11), then shipped several in six weeks. | https://proxy.golang.org/github.com/gobwas/ws/@latest | Go module proxy | 2026-12-14 | 2026-12-30 | high | version/compatibility |
| 19 | gobwas/ws published two memory-allocation advisories in late 2026: GHSA-4xr6-hc3h-f6jq (high, fixed in v1.5.0) and GHSA-w3c3-gp3p-3wxm (medium, fixed in v1.6.0). | https://github.com/gobwas/ws/security/advisories | gobwas/ws | 2026-12-13 | 2026-12-30 | high | version/compatibility |
| 20 | Even in v1.6.0, gobwas/ws leaves the decompressed message size unlimited unless the application sets a limit. | https://github.com/gobwas/ws/releases/tag/v1.6.0 | gobwas/ws | 2026-12-13 | 2026-12-30 | high | version/compatibility |
| 21 | gobwas/ws describes itself as a low-level, zero-copy library on which applications build their own packet handling. | https://github.com/gobwas/ws | gobwas/ws | living | 2026-12-30 | high | landscape |
| 22 | The latest lxzan/gws is v1.10.3, after five other releases in 2026. The default branch took 42 commits from 6 authors in 12 months, 32 of them from one author. | https://proxy.golang.org/github.com/lxzan/gws/@latest | Go module proxy, GitHub API | 2026-12-01 | 2026-12-30 | high | version/compatibility |
| 23 | lxzan/gws accepts every handshake by default (its Authorize hook returns true), so origin checks are left to the application [I]. Its default maximum message size is 16 MiB. | https://github.com/lxzan/gws/blob/HEAD/option.go | lxzan/gws | living | 2026-12-30 | high | version/compatibility |
| 24 | Licenses: coder/websocket ISC, gorilla/websocket BSD-2-Clause, gobwas/ws MIT, lxzan/gws Apache-2.0. All are permissive. | https://api.github.com/repos/coder/websocket (and the same path for each repository) | GitHub API | living | 2026-12-30 | high | license/legal |
| 25 | The Go project's own golang.org/x/net/websocket page says the package lacks features and points readers to gorilla/websocket and coder/websocket. | https://pkg.go.dev/golang.org/x/net/websocket | Go project | living | 2026-12-30 | high | ecosystem |
| 26 | The Go 1.27 release notes do not mention WebSocket. The open Go proposals found cover WebSocket over HTTP/2 in x/net (#49918, #53209), not a standard library package. | https://github.com/golang/go/issues/53209 | Go project | 2022-06-02 | 2026-12-30 | medium | landscape |

### Go releases and support

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 27 | The current Go release is 1.27.5. Go 1.27.0 shipped on 2026-08-19. | https://go.dev/doc/devel/release | Go project | 2026-12-08 | 2026-12-30 | high | version/compatibility |
| 28 | The policy in its own words: "Each major Go release is supported until there are two newer major releases." | https://go.dev/doc/devel/release | Go project | living | 2026-12-30 | high | version/compatibility |
| 29 | Supported today: Go 1.27 (1.27.5) and Go 1.26 (1.26.12). The last Go 1.25 patch is dated 2026-08-19, the day 1.27.0 shipped. | https://go.dev/dl/?mode=json | Go project | 2026-12-08 | 2026-12-30 | high | version/compatibility |
| 30 | Go plans a major release every February and August. On that schedule 1.26 leaves support when 1.28 ships (about February 2027), 1.27 leaves when 1.29 ships (about August 2027), and 1.28 and 1.29 are the supported pair at the end of 2027 [I]. | https://go.dev/wiki/Go-Release-Cycle | Go project | living | 2026-12-30 | medium | version/compatibility |

### Room server patterns

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 31 | Colyseus, a room-based game server framework, holds a dropped player's seat for a set time (allowReconnection). Its docs suggest about 30 seconds for fast games and 5 minutes for turn-based games. | https://docs.colyseus.io/room/reconnection | Colyseus | living | 2026-12-30 | high | pattern |
| 32 | Colyseus issues a reconnection token. Its docs advise storing it (for example in sessionStorage) after joining and after each reconnection, so a page reload can resume the seat. | https://docs.colyseus.io/room/reconnection | Colyseus | living | 2026-12-30 | high | pattern |
| 33 | After a reconnection the Colyseus server sends a full state snapshot, and the client SDK reconciles it into the state it already holds. | https://docs.colyseus.io/room/reconnection | Colyseus | living | 2026-12-30 | high | pattern |
| 34 | Colyseus advises marking a dropped player as disconnected so the other player's screen can show it, and removing the player's data only once the grace period ends. | https://docs.colyseus.io/room/reconnection | Colyseus | living | 2026-12-30 | high | pattern |
| 35 | The Colyseus client retries dropped connections automatically with exponential backoff. | https://docs.colyseus.io/room/reconnection | Colyseus | living | 2026-12-30 | high | pattern |
| 36 | Colyseus disposes of a room by default when its last client leaves, and gives a joining client 15 seconds to use a reserved seat. | https://docs.colyseus.io/room | Colyseus | living | 2026-12-30 | high | pattern |
| 37 | Kraken's exchange feed docs use sequence numbers to spot gaps after a reconnection, treat the new snapshot as authoritative, and advise rebuilding local state rather than merging. **[S]** | https://docs.kraken.com/exchange/guides/websockets/reconnection | Kraken | living | 2026-12-30 | medium | pattern |
| 38 | Event replay needs a bounded history. Once a gap is larger than the replay window, one provider's server tells the client to load a snapshot, so replay does not remove the need for one [I]. **[S]** | https://docs.oddspapi.io/websocket/resume-replay.md | OddsPapi | living | 2026-12-30 | medium | pattern |
| 39 | The WebSocket protocol defines no session resume, so recovery after a reconnection is application code. **[S]** | https://oneuptime.com/blog/post/2026-08-15-restore-websocket-subscriptions-resume-events/view | OneUptime | 2026-08-15 | 2026-12-30 | medium | pattern |

### Restarts and deploys

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 40 | Go's http.Server.Shutdown neither closes nor waits for hijacked connections such as WebSockets. The application must notify them itself, and RegisterOnShutdown is the provided hook. | https://pkg.go.dev/net/http#Server.Shutdown | Go project | living | 2026-12-30 | high | failure |
| 41 | On a stop signal Colyseus runs a shutdown hook in every room. The default disconnects everyone almost at once, and the docs show an override that warns players and waits 5 minutes. | https://docs.colyseus.io/server/graceful-shutdown | Colyseus | living | 2026-12-30 | high | pattern |
| 42 | Colyseus rooms are ephemeral by default. Its FAQ suggests loading state when a room is created and saving it when the room is disposed, in a database such as Postgres, MongoDB or Redis. **[S]** | https://docs.colyseus.io/faq | Colyseus | living | 2026-12-30 | medium | pattern |
| 43 | Managed platforms do not remove the problem: a Cloudflare Durable Objects user reported that each worker deploy closed all of their open WebSocket connections. **[S]** | https://answeroverflow.com/m/1285832971542335574 | Answer Overflow (community thread) | not captured | 2026-12-30 | low | failure |

### Reverse proxies

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 44 | Traefik detects and proxies WebSocket upgrades with no configuration beyond a normal HTTP router and service. | https://doc.traefik.io/traefik/user-guides/websocket/ | Traefik Labs | living | 2026-12-30 | high | version/compatibility |
| 45 | Traefik entry point timeout defaults: readTimeout 60 s (reading the whole request), writeTimeout 0 (none), idleTimeout 180 s (idle keep-alive connections). | https://doc.traefik.io/traefik/reference/install-configuration/entrypoints/ | Traefik Labs | living | 2026-12-30 | high | version/compatibility |
| 46 | When Traefik itself stops, it gives active requests 10 s to finish by default (lifeCycle.graceTimeOut). | https://doc.traefik.io/traefik/reference/install-configuration/entrypoints/ | Traefik Labs | living | 2026-12-30 | high | version/compatibility |
| 47 | Traefik trusts incoming X-Forwarded-* headers only from addresses listed in forwardedHeaders.trustedIPs (empty by default) or in its insecure mode. It passes the RFC 7239 Forwarded header through unchanged, trusted or not. | https://doc.traefik.io/traefik/reference/install-configuration/entrypoints/ | Traefik Labs | living | 2026-12-30 | high | version/compatibility |
| 48 | nginx closes a proxied WebSocket when the upstream sends nothing for 60 seconds. Its docs offer two remedies: raise proxy_read_timeout, or have the server send ping frames, which reset the timer. **[S]** | https://nginx.org/en/docs/http/websocket.html | nginx | living | 2026-12-30 | medium | failure |
| 49 | Caddy closes proxied WebSockets when its configuration reloads, unless stream_close_delay is set on reverse_proxy. The default is no delay. **[S]** | https://caddy.community/t/forced-refreshes-happening-for-website-using-websockets/33301 | Caddy community forum | not captured | 2026-12-30 | medium | failure |

### Alternatives

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 50 | WebTransport is newly available in all major browser engines: Safari was last, with version 26.4 in March 2026. **[S]** | https://developer.mozilla.org/docs/Web/API/WebTransport_API | MDN (caniuse and webrtc.ventures agree) | 2026 | 2026-12-30 | medium | version/compatibility |
| 51 | On iPhone and iPad, WebTransport needs iOS 26.4 or later, so older devices would still need a fallback [I]. **[S]** | https://caniuse.com/webtransport | caniuse | living | 2026-12-30 | medium | version/compatibility |
| 52 | A 2026 comparison advises typical applications to stay with WebSocket or Server-Sent Events and to keep a WebSocket fallback behind WebTransport. **[S]** | https://blog.codercops.com/blog/webtransport-explained-websocket-alternative-2026 | CoderCops (blog) | 2026 | 2026-12-30 | low | landscape |
| 53 | Server-Sent Events flow only from server to browser and reconnect automatically. Sending moves by POST beside the stream is therefore workable for turn-based play [I], but no source read covers that exact design. **[S]** | https://websocket.org/comparisons/sse/ | websocket.org | living | 2026-12-30 | low | landscape |

## Leads worth chasing

- **Traefik and upgraded connections.** Confirm by test or source whether readTimeout (60 s) or idleTimeout (180 s) ever affects a connection after its upgrade. The docs read do not say. A heartbeat under 60 seconds would satisfy the one documented WebSocket idle limit found (nginx, row 48).
- **Room concurrency in Go.** Read the chat examples in the coder/websocket and gorilla/websocket repositories, plus one production account of one goroutine per room against a mutex per room.
- **coder/websocket #630 and #632.** Check whether the fix has shipped before turning compression on.
- **Caddy and nginx docs.** Open the official pages to confirm rows 48 and 49, and the headers each proxy needs for the upgrade.
- **Server-Sent Events limits.** A search summary mentioned a limit of six connections per origin over HTTP/1.1. Confirm it on MDN.
- **Move idempotency.** Find a primary source on rejecting duplicate or stale moves with a move number or client-generated id.
- **Newer Go libraries.** Searches surfaced c2FmZQ/websocket (WebSocket over HTTP/2) and goloop/websocket. Neither was assessed.

## Contradictions

- **Is gorilla/websocket archived?** Several articles and forks say so. The GitHub API says it is not, and it published releases in 2023 and 2024. The API is current, so "not archived, but dormant" stands.
- **Is x/net/websocket deprecated?** Third-party package pages call it deprecated. The official page, as read, only says it lacks features and names alternatives.
- **What happens after an error in coder/websocket?** The docs say any error closes the connection. Issue #630 reports a case with context-takeover compression where it stays open.
- **Are application pings needed?** The coder/websocket docs say TCP keepalives are enough for most uses. The nginx docs recommend WebSocket pings to keep an idle tunnel open. Behind a proxy, the nginx advice is the relevant one, because the proxy times the data it receives from the upstream [I].
- **When did Safari gain WebTransport?** One vendor page says Safari 17. MDN, caniuse and an April 2026 article say 26.4, which is better supported.
- **Release dates.** The module proxy and GitHub release pages differ by one to three days for some versions (coder/websocket v1.8.16: 2026-12-04 and 2026-12-07). This digest uses the proxy's date.

## Looked for and not found

- An accepted or open proposal for a WebSocket package in the Go standard library. The tracker search covered issue titles only, so this is not proof that none exists.
- An authoritative Traefik statement on idle limits for open WebSocket connections. Community reports conflict.
- Whether gobwas/ws checks the Origin header by default, and whether gobwas/ws or lxzan/gws accept a context on reads and writes.

Not researched in this round, because the budget ran out:

- One goroutine per room against mutexes, server-authoritative turns, and handling of duplicate or stale moves.
- SQLite against Redis for saving rooms, and first-hand accounts from small services that accept losing rooms on a deploy.
- Memory and connection figures for one small container, rolling deploys with open sockets, and health checks.
- WebRTC data channels and hosted realtime services.
- WebTransport support in Go.
