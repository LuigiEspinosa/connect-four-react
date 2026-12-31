# Online mode, round 2: proxies, room concurrency, stale moves, restarts and footprint

Accessed for every row: 2026-12-30. Sources opened and read: 8 (Traefik repository, Go source, nginx docs, Cloudflare docs, coder/websocket repository, gorilla/websocket repository, MDN, one dev.to account). A row marked **[S]** rests on a search result summary only: the page itself was not opened, so treat its wording as unconfirmed. A row marked **[I]** is an inference drawn from the cited source or rows. "Living" means the page carries no publication date, or none was captured.

Articles whose web address contains their author's name are cited by site and title, without the address, because this file is public.

## Effect on round 1

| round 1 row | result | see |
|---|---|---|
| 43 (Durable Objects deploys close sockets) | Corrected. The effect is confirmed by Cloudflare's own docs, but it depends on the update strategy and the WebSocket API used. Confidence goes from low to high. | 86 |
| 45 (Traefik timeout defaults) | Stands. Its scope is now clear: the source shows no effect on a connection after its upgrade. | 57 to 60 |
| 48 (nginx, 60 seconds) | Confirmed on the official page. Confidence goes from medium to high. | 54 |
| 50 (WebTransport in all major engines) | Confirmed on the MDN page. Confidence goes from medium to high. | 93 |
| 51 (WebTransport needs iOS 26.4) | Confirmed by MDN's compatibility data. | 94 |
| 32 (reconnection token) | Supported by a first-hand account of what goes wrong without one. | 74 |
| 42 (Colyseus rooms are ephemeral) | Consistent with new search summaries, still not opened. | 81, 82 |

No round 1 row is overturned. Rows 49, 52 and 53 were not revisited.

## Claims

### Reverse proxies

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 54 | nginx closes a proxied WebSocket by default when the proxied server sends nothing for 60 seconds. The page offers two remedies: raise proxy_read_timeout, or have the server send periodic ping frames, which reset the timer. Confirms row 48. | https://nginx.org/en/docs/http/websocket.html | nginx | living | 2026-12-30 | high | failure |
| 55 | nginx needs the Upgrade and Connection headers forwarded explicitly for WebSockets. Setting proxy_http_version to 1.1 is needed only before nginx 1.29.7. | https://nginx.org/en/docs/http/websocket.html | nginx | living | 2026-12-30 | high | version/compatibility |
| 56 | The latest Traefik is v3.8.3, released the same day as v3.7.23. The source rows below were read at v3.8.2 (2026-12-10). | https://github.com/traefik/traefik/releases | Traefik Labs (GitHub API) | 2026-12-17 | 2026-12-30 | high | version/compatibility |
| 57 | Traefik puts readTimeout on a new TCP connection as a deadline for the first bytes and the TLS hello. It then clears that deadline before handing the connection to its HTTP server. | https://github.com/traefik/traefik/blob/v3.8.2/pkg/server/router/tcp/router.go (clears it) and pkg/server/server_entrypoint_tcp.go in the same tree (sets it) | Traefik Labs | 2026-12-10 | 2026-12-30 | high | version/compatibility |
| 58 | When a handler takes over (hijacks) a connection, as a WebSocket upgrade does, Go's HTTP server clears the read and write deadlines and does nothing more with that connection. | https://github.com/golang/go/blob/go1.27.5/src/net/http/server.go | Go project | 2026-12-08 | 2026-12-30 | high | version/compatibility |
| 59 | Traefik's entry point readTimeout and idleTimeout therefore do not affect an HTTP/1.1 WebSocket after its upgrade, so neither needs raising for it. This is a reading of the source, not a test. The hijack call was seen in Traefik's fast proxy file, not traced through the default proxy. **[I]** | rows 57 and 58 | Traefik Labs, Go project | 2026-12-10 | 2026-12-30 | medium | version/compatibility |
| 60 | A Traefik maintainer described readTimeout as the time to read a request's headers and body, and expected the 60 second default to affect only large uploads. The default arrived in v2.11.2 and v3.0.0-rc5 as part of a security fix. | https://github.com/traefik/traefik/issues/10598 | Traefik Labs (maintainer comments) | 2024-04-11 | 2026-12-30 | high | version/compatibility |
| 61 | Traefik 3.8 added separate readTimeout and writeTimeout options for the connection to the backend (ServersTransport forwardingTimeouts). Each closes the connection when nothing is transmitted within the interval. Both default to 0, meaning off. | https://github.com/traefik/traefik/blob/v3.8.2/docs/content/reference/routing-configuration/http/load-balancing/serverstransport.md | Traefik Labs | 2026-12-10 | 2026-12-30 | high | version/compatibility |
| 62 | Those backend timeouts are the Traefik settings that can cut an open WebSocket. An open pull request (#13747, not merged) says they close upgraded connections under the experimental fast proxy. The default transport sets the same deadline before each read, so a quiet WebSocket would probably be cut there too [I]. Leave both at 0. | https://github.com/traefik/traefik/pull/13747 | Traefik Labs | 2026-08-21 | 2026-12-30 | medium | failure |
| 63 | Cloudflare closes a proxied WebSocket when no data passes in either direction for a period its WebSocket page does not state. Only Enterprise customers can change it. The page recommends a client-side heartbeat. | https://developers.cloudflare.com/network/websockets/ | Cloudflare | living | 2026-12-30 | high | failure |
| 64 | Cloudflare warns that releasing new code to its network may restart servers, which ends open WebSockets. Behind it, reconnection is needed even if the origin never restarts [I]. | https://developers.cloudflare.com/network/websockets/ | Cloudflare | living | 2026-12-30 | high | failure |
| 65 | Cloudflare's connection limits page lists a proxy read timeout of 125 seconds and a proxy idle timeout of 900 seconds. The lines read do not say that either applies to an open WebSocket. | https://developers.cloudflare.com/fundamentals/reference/connection-limits/ | Cloudflare | living | 2026-12-30 | medium | version/compatibility |
| 66 | A server ping sent well inside 60 seconds covers nginx and any proxy that counts traffic in either direction. The Cloudflare page does not say whether ping frames alone count as data, so test that before relying on it. **[I]** | rows 54 and 63 | nginx, Cloudflare | living | 2026-12-30 | medium | pattern |

### Room concurrency in Go

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 67 | The coder/websocket chat example guards its subscriber set with a mutex. Each subscriber has a buffered channel of 16 messages, drained by its own handler goroutine, with a 5 second limit on each write. | https://github.com/coder/websocket/blob/HEAD/internal/examples/chat/chat.go | Coder | living | 2026-12-30 | high | pattern |
| 68 | The gorilla/websocket chat example uses no mutex. One hub goroutine owns the client set and receives register, unregister and broadcast requests over channels. Each client has a reader goroutine, a writer goroutine and a buffered channel of 256 messages. | https://github.com/gorilla/websocket/tree/HEAD/examples/chat | Gorilla | living | 2026-12-30 | high | pattern |
| 69 | The two examples agree on four rules: one owner for shared state, a bounded queue per client, a send that never blocks, and a time limit on every write. | rows 67 and 68 | Coder, Gorilla | living | 2026-12-30 | high | pattern |
| 70 | Both examples handle a slow reader the same way: when its queue is full, they disconnect that client instead of waiting for it. | rows 67 and 68 | Coder, Gorilla | living | 2026-12-30 | high | pattern |
| 71 | A blocking send made inside the hub goroutine, or while holding the room mutex, would let one stuck client freeze the whole room. The non-blocking send in both examples exists to prevent that. **[I]** | rows 67 and 68 | Coder, Gorilla | living | 2026-12-30 | medium | failure |
| 72 | Both examples tie goroutine lifetime to the connection. coder/websocket keeps a read running that cancels the write loop when the peer goes. gorilla/websocket uses a 60 second pong deadline with a ping every 54 seconds, and closes the client's channel to stop its writer. Without such a link, a goroutine outlives its client and leaks [I]. | rows 67 and 68 | Coder, Gorilla | living | 2026-12-30 | high | pattern |
| 73 | The maintainers' examples do not settle mutex against goroutine, since each uses a different one. For a room of two players and one small board, a mutex per room is the smaller design, provided nothing is written to the network while it is held. **[I]** | rows 67 to 71 | Coder, Gorilla | living | 2026-12-30 | medium | pattern |
| 74 | First-hand, from a one-person party game server (Node, not Go): one game kept player state under the connection id, so a reconnecting player's state was no longer found. Key state by a stable player identity, not by connection [I]. | dev.to, "The Two-Map Party Game Server: Building GameNight Without a Database" | dev.to (developer's own account) | 2026-07-25 | 2026-12-30 | medium | failure |
| 75 | The same account names leaked timers as the risk when a game ends early. Its remedy is to register every timer on the room and clear them all at each early transition. | dev.to, "The Two-Map Party Game Server: Building GameNight Without a Database" | dev.to (developer's own account) | 2026-07-25 | 2026-12-30 | medium | failure |
| 76 | The author of a Go chat server reports that one hub goroutine plus goroutines per client coped with dozens of connections, abrupt disconnects and host changes. That is one anecdote at small scale. **[S]** | dev.to, "Building a production WebSocket chat server in Go: what I learned" | dev.to (developer's own account) | not captured | 2026-12-30 | low | pattern |

### Duplicate and stale moves

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 77 | boardgame.io, a turn-based game framework, numbers its states. The client sends its current state number with each action, and an incoming update is applied only if its number is not stale. The test file is from an old release (0.39.15), and the server code that would refuse a stale move was not opened. **[S]** | https://app.unpkg.com/boardgame.io@0.39.15/files/src/client/client.test.ts | boardgame.io | not captured | 2026-12-30 | medium | pattern |
| 78 | Connect Four already has a natural state number: the count of discs played. The server can accept a move only when it comes from the player whose turn it is and carries the current count, and otherwise answer with a full snapshot. A repeated move then changes nothing, with no separate client-made id. **[I]** | row 77, and round 1 row 33 | boardgame.io, Colyseus | not captured | 2026-12-30 | medium | pattern |

### Restarts and deploys

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 79 | A one-person server for five party games keeps every room in two in-memory maps, with no database and no accounts. It is meant for a local network, and the author does not discuss restarts, so it shows the design is workable but not what a deploy costs. | dev.to, "The Two-Map Party Game Server: Building GameNight Without a Database" | dev.to (developer's own account) | 2026-07-25 | 2026-12-30 | medium | pattern |
| 80 | Another developer reports that every deploy restarted the app and wiped the live games held in memory. The plan was to split the game engine into its own service, so that other deploys leave it running. **[S]** | dev.to, "Refactoring a monolithic MPA platform: memory wiped on every deploy" | dev.to (developer's own account) | not captured | 2026-12-30 | low | failure |
| 81 | Colyseus forum advice is that a room's running loops cannot easily be resumed after a restart. The practical route is to save the relevant state and load it when the room is created again. **[S]** | https://discuss.colyseus.io/post/651 | Colyseus forum | not captured | 2026-12-30 | medium | pattern |
| 82 | Colyseus docs say the in-memory driver is enough for a single process. An external one such as Redis or PostgreSQL is needed once several processes share rooms. **[S]** | https://docs.colyseus.io/server/driver | Colyseus | living | 2026-12-30 | medium | pattern |
| 83 | On Render, zero-downtime routing covers only the opening handshake. Active WebSockets break when the old instance exits. **[S]** | https://render.com/articles/how-render-handles-zero-downtime-deploys | Render | living | 2026-12-30 | medium | failure |
| 84 | Cloudflare's load balancer stops sending new requests to an unhealthy origin but leaves its open WebSockets connected, so a failing health check does not drain them. **[S]** | https://developers.cloudflare.com/load-balancing/additional-options/planned-maintenance/ | Cloudflare | living | 2026-12-30 | medium | failure |
| 85 | With more than one origin and no session affinity, a reconnecting WebSocket may land on an origin that does not hold its session state. | https://developers.cloudflare.com/network/websockets/ | Cloudflare | living | 2026-12-30 | high | failure |
| 86 | In Cloudflare Durable Objects, a forced code update disconnects the attached WebSockets. That happens with the immediate strategy, or when a deferred update reaches its maximum delay before the object hibernates. Connections made with the standard WebSocket API are always cut when the update is applied. Corrects row 43. | https://developers.cloudflare.com/durable-objects/best-practices/websockets/ | Cloudflare | living | 2026-12-30 | high | failure |
| 87 | Two versions running side by side split in-memory rooms: a player who reconnects to the new version cannot reach a room held by the old one. For one small service, stop the old instance before starting the new one, warn connected players first, and let the client reconnect or say plainly that the game is gone. **[I]** | rows 83 and 85, and round 1 rows 40 and 41 | Render, Cloudflare, Go project, Colyseus | living | 2026-12-30 | medium | pattern |

### Footprint and health

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 88 | Centrifugo PRO, a Go realtime server, measured about 27 KB of resident memory per idle connection, with 200,000 connections on one node and two goroutines each. Nearly half was goroutine stacks. About 4 KB more per socket did not show in resident memory. Library and buffer sizes were not captured. **[S]** | https://centrifugal.dev/blog/2026/08/17/tuning-idle-connections | Centrifugal Labs | 2026-08-17 | 2026-12-30 | medium | performance/scale |
| 89 | An SAP community post estimates about 20 KB per connection for a Go server, from 2 to 8 KB of stack per goroutine and about 4 KB for each of the read and write buffers. It is a model, not a measurement. **[S]** | https://community.sap.com/t5/sap-codejam-blog-posts/scaling-websockets-challenges/ba-p/13579624 | SAP Community | not captured | 2026-12-30 | low | performance/scale |
| 90 | At 27 to 31 KB each, 1,000 idle connections (500 two-player rooms) need about 27 to 31 MB. Connection memory should not drive the choice of host for a small game. **[I]** | row 88 | Centrifugal Labs | 2026-08-17 | 2026-12-30 | medium | performance/scale |
| 91 | An engineering write-up on rolling updates has a stopping task fail its health endpoint as soon as it receives the stop signal, then wait out the check interval so that new traffic moves away before it exits. **[S]** | https://www.grammarly.com/blog/engineering/perfecting-smooth-rolling-updates-in-amazon-elastic-container-service/ | Grammarly | not captured | 2026-12-30 | medium | pattern |
| 92 | A health endpoint should prove that the process answers HTTP and is not shutting down. It cannot prove that upgrades work through the proxy. A scripted WebSocket handshake against the public hostname after each deploy would prove that. **[I]** | rows 55, 84 and 91 | nginx, Cloudflare, Grammarly | living | 2026-12-30 | medium | pattern |

### Alternatives

| # | claim | source | publisher | pub_date | accessed | confidence | class |
|---|---|---|---|---|---|---|---|
| 93 | MDN marks WebTransport as Baseline 2026, newly available: it works across the latest browsers since March 2026 but may be missing in older ones. It needs an HTTP/3 server. Confirms row 50. | https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API | MDN | 2026-11-13 | 2026-12-30 | high | version/compatibility |
| 94 | MDN's compatibility data gives Chrome 97, Firefox 114 and Safari 26.4 for WebTransport, and has Safari on iOS follow the desktop version. Confirms row 51. | https://github.com/mdn/browser-compat-data/blob/main/api/WebTransport.json | MDN | living | 2026-12-30 | high | version/compatibility |
| 95 | WebRTC peers must first find each other through a third server (signaling). WebRTC does not define how those messages travel, and MDN names WebSocket as one option. | https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Signaling_and_video_calling | MDN | living | 2026-12-30 | high | pattern |
| 96 | Where a router's NAT blocks a direct connection, WebRTC traffic has to pass through a TURN relay server. | https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Protocols | MDN | living | 2026-12-30 | high | pattern |
| 97 | The honest line on WebRTC: for a two-player turn game it keeps the server (signaling), may add a second one (TURN), and leaves no neutral party to check moves. **[I]** | rows 95 and 96 | MDN | living | 2026-12-30 | medium | landscape |
| 98 | The honest line on a hosted service: Cloudflare Durable Objects can keep idle clients connected while the object hibernates, with no duration charge during that time. In-memory state is reset by hibernation, and code updates can still drop sockets (row 86). It removes the server to run, not the need for snapshots and reconnection [I]. | https://developers.cloudflare.com/durable-objects/best-practices/websockets/ | Cloudflare | living | 2026-12-30 | high | landscape |

## Contradictions

- **Does Traefik's readTimeout cut WebSockets?** Forum posts, seen in search summaries, advise setting it to 0 for WebSockets, and so does an open proposal from an outside contributor (issue #14619, 2026-12-22). The source says otherwise for an upgraded HTTP/1.1 connection (rows 57 to 59), and at least one forum user found that setting it to 0 did not help. The source reading is preferred, but it is worth one test: hold a silent socket open for more than 180 seconds. The advice does hold for long streamed requests, such as gRPC, that are never upgraded.
- **Whose silence counts?** nginx times only what the proxied server sends. Cloudflare counts data in either direction. A heartbeat that starts at the server satisfies the nginx rule, while a client-only heartbeat satisfies it only if the server answers.
- **Are application pings needed?** Round 1 left this between the coder/websocket docs (TCP keepalives are enough) and the nginx docs. Cloudflare's advice now sides with nginx, so behind a proxy the answer is yes.
- **Mutex or goroutine per room?** The two official examples differ, and a search summary of third-party articles calls the goroutine per room a best practice without numbers. No measured comparison was found, so this is a style choice at two players per room.
- **Memory per connection.** Figures ran from about 8 KB to 27 KB. The lowest came from a post that credits a Go feature the search could not verify, so it is left out. The vendor measurement (row 88) is preferred.

## Looked for and not found

- A Traefik document or maintainer's answer that states directly how entry point timeouts treat a connection after its upgrade. Row 59 rests on source code.
- A figure from Cloudflare for its idle WebSocket timeout.
- A first-hand account of a small **Go** game server that could be opened. The best candidate refused the request (HTTP 403), so the account read is of a Node server.
- The boardgame.io server code that refuses a stale move, and any Nakama page on the subject. The source budget was spent first.
- A first-hand comparison of SQLite and Redis for saving short games, or one from a team that deliberately accepts losing rooms on a deploy.
- Measured idle memory for coder/websocket itself, with its buffer sizes.

Not researched, because the budget ran out: Traefik's handling of open WebSockets when Traefik itself restarts, WebSockets over HTTP/2 through Traefik, WebTransport support in Go, prices of hosted realtime services, and the Server-Sent Events connection limit.
