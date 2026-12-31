# Rubric review: architecture spine, Find Four

> About the first draft of 2026-12-31. Section names and quotes can differ from the final spine.

## Verdict

A strong spine that needs one short pass of text before stories are built from it: nothing critical, but two rules would lead a session wrong (a return that gives up too early, and a deploy that runs before the owner has prepared it), and eight smaller gaps remain.

## Critical

None.

## High

**H1. AD-9 against AD-10: when does a `return` give up?**
AD-9 introduces `create`, `join` and `return` together and then says "Without an offer after 5 seconds, the page closes the connection and gives up." AD-10 says that the page sends `return` until it is refused or `hold` is over. A session that follows AD-9 to the letter drops a held seat after one slow answer, against FR-20.
*Fix, AD-9:* "Without an offer to `create` or `join` after 5 seconds, the page closes the connection and gives up. A `return` goes on as in AD-10."

**H2. AD-14 against the owner's list: the deploy runs before anything is ready for it.**
"Every push to main runs all checks, then builds the images, then deploys." Stories are pushed one at a time, so in release 1 the workflow ends red from the story that adds the deploy until step 8, and after that each half-built screen goes live. Step 7 even needs a first build before the first deploy. In release 2 the first server story sends a second image to a script that learns about it only in step 12, and until then page releases can fail too. The workflow story, the server story and the owner's list each have to guess.
*Fix, AD-14:* "The deploy job hands over only what the repository variable `DEPLOY` names: nothing, `page`, or `page rooms`. While it names nothing, the workflow ends after the images."
*Fix, owner's list:* end step 8 with "GitHub: `DEPLOY` set to `page`, which starts the first release", and step 12 with "`DEPLOY` set to `page rooms`".

## Medium

**M1. AD-14, AD-15: a deploy that fails, and the way back, are silent.**
AD-13 implies that the script waits for the health check, but no rule says so, or what happens to the old version. Without a test server this is the only safety net.
*Fix, AD-14, at the end:* "The script waits until the new container is healthy. If it is not, the script starts the old digest again and the job fails. The way back from a bad release is a revert on main."

**M2. AD-7: the test does not cover what the rule prevents.**
The AD prevents "a build that its own policy blocks", but the test reads only headers. Vite's development server does not send the policy, so a blocked page would show for the first time when it is live.
*Fix, AD-7:* "a test reads them from the built image, and fails if its `index.html` or CSS holds an inline script, an inline style or a `data:` address".

**M3. AD-12 and the line under the first diagram: local online play does not work as written.**
Vite passes `/play` on to a local room server, but AD-12 refuses a connection without `CF-Connecting-IP` or with another `Origin`. The story that builds the page's side would be tempted to add an exception to the check (NFR-13, NFR-16).
*Fix, under the diagram:* "There is no test server: on the developer's computer, Vite passes `/play` on to a local room server and adds the header of AD-12. That server gets the local origin and proxy network by configuration, and the checks have no exception for it."

**M4. "The state of a game": the page's own fields have no values, and one is missing.**
`mode`, `level` and `falling` are only names. Nothing says how the store shows that Start is open (AD-4), and "a game runs while `result`, `closed` and `invite` are null" is also true there. The open question of FR-9 is missing, although the lock of AD-2 depends on it and in release 2 the browser's back opens it from `src/online/`. The present store has other names (`phase`, `currentPlayer`, `winner`, `difficulty`, `scores`), and nothing says that they go.
*Fix, the row "Page only":* "`mode`: `local`, `ai` or, R2, `online`, and null on Start. `level`: `easy`, `medium`, `hard`. `falling`: the column of the falling disc, or null. `question`: whether "End this game?" is open. R2, `link`: `open` or `lost`."
*Fix, the first line of the section:* add "They replace the names of today's store." *Fix, "A game runs":* "while `mode` is set and `result`, `closed` and `invite` are null".

**M5. AD-8: a good message at the wrong moment of a connection has no rule.**
A `move` before `confirm`, a `confirm` without an offer or a second `create` matches its fields. It cannot get "the unchanged `state`", because the connection has no seat, and NFR-11 shows such a connection no board. The column "When" does not help: "First message" and "This player's turn" stand in it side by side, but only the second one leads to a `state`.
*Fix, AD-8:* "A message that does not fit the step of its connection, such as `move` before `confirm` or a second `create`, closes it too."

**M6. "Limits (R2)", AD-12, AD-15: the containers' limits belong to nobody.**
The table is marked R2 but holds the limits of the page's container, which release 1 needs. AD-15 does not mention limits, and AD-12 says that every limit is read from the environment, which cannot be true for memory or processes.
*Fix:* take the two container rows out of the table and write in AD-15: "The compose file limits both: half a processor and 64 processes each, the page 64 MiB and 1,024 open files, the room server 128 MiB and 4,096."

**M7. AD-12: numbers that both sides know can drift apart.**
"Every limit is read from the environment" includes the row "Move, seat, invitation" and the 20 seconds of silence. The page knows these too: its sentences say 5 and 10 minutes, it stops offering More time after ten, and it counts the 20 seconds itself. A changed setting on the server would make the page wrong. The PRD asks for configurable numbers only where it gives none.
*Fix, AD-12:* "Every limit is read from the environment, except the rows "Sign of life" and "Move, seat, invitation", which are constants on both sides because the page knows them. Each has a test."

**M8. Length: about 3,700 words, where the owner wants about four pages.**
The count of decisions (15) and of diagrams (two) fits. The tables carry the contract and should stay. These sentences could go, because the PRD or the spine already says the same or only one story needs them:

- Deferred, last bullet: repeats the line under the first diagram and AD-14.
- AD-9, last sentence: keep "The server keeps only the token's hash." NFR-11 and NFR-12 hold the rest.
- AD-10, the numbers for waiting: "waits as NFR-12 says, at most 15 seconds".
- AD-11, "The compose file gives it 15 seconds.": into the row "Shutdown".
- AD-14, the server bullet: "the checks of NFR-10, NFR-14 and NFR-18, `go vet`, and 80 percent coverage".
- AD-15, the sentence on the containers: "Both containers follow the container rules of NFR-18, the page's from release 1 on." With M6, that is all it needs.

Together these cuts pay for the fixes above, not for four pages. The owner should hear that the target is missed, rather than lose a table.

## Low

**L1. Design Paradigm, "the nine files, never edited".** No committed document says which nine, or in which order they load. The contract's `tokens.css` also sets page-wide variables, so "Only `main.tsx` and `page.css` touch the page" leaves open who loads it. *Fix, the tree:* "the contract's CSS, fonts and licenses, copied and never edited. `main.tsx` loads tokens.css, then fonts.css, then page.css. tailwind.css is not loaded".

**L2. AD-2: which `state` starts a fall?** After a return, several moves can arrive at once. *Fix:* "Online, a `state` starts a fall only if it is the same game with exactly one more move. Any other replaces the match at once."

**L3. AD-12, "Over any limit, `create` gets `full`".** Under NFR-13 a connection over the limit for messages is closed, not answered. *Fix:* "Over the total, the limit for rooms or the limit for failed joins, `create` gets `full` and `join` gets `unavailable`. Over the limit for messages or control frames, the connection is closed."

**L4. "The messages": `v` has no value or type.** The page and the server are built in different stories. *Fix:* "`v`, the version of the messages, now the number 1".

**L5. Deferred: known open questions are missing.** The memlog lists three places where the UX is silent: a confirmed join without an answer, what Leave shows without a connection, and the sentence after Share in the last minute. AD-1 and AD-9 touch the first two. *Fix, one bullet:* name the three, and say that the story that meets one asks the owner.

**L6. Owner's list, release 2: no capacity row for the room server.** Step 3 places the page only, and the second container needs twice its memory. *Fix, step 12:* add "Hub: the room server in the placement row of step 3."

## What holds

- **Coverage:** NFR-9 to NFR-18 each have at least one AD, and everything that the page and the server must agree on has a field or a message: shapes, who starts, clock, More time, held seat, invitation, rematch, and why a room closed.
- **The code:** the spine keeps the pure rules, the `Board` type, one store with one way to move, the worker format and the pinned actions. Only the names in M4 need a word.
- **The examples:** the `state` in the text has all fields of the table, its board has 42 digits and fits `move`, `turn` and `last`, and the alphabet for room codes has 32 different characters.
- **Deferred:** apart from L5, nothing there lets two stories diverge.
- **Owner's list:** marked by release, in a workable order once H2 is fixed, and without an address, account or credential.
- **Not checked here:** whether the versions in "Stack" are current. Another reviewer does that.
