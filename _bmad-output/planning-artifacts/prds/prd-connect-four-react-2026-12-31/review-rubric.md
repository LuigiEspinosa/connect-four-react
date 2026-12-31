# PRD Quality Review: Find Four

> This is about the first draft of 2026-12-31. The findings were answered afterwards, so section numbers and quotes can differ from the final prd.md and addendum.md.

## Overall verdict

This is a good PRD for a hobby project: a clear thesis, limits instead of adjectives, an honest list of what is left out, and safety details that can be tested line by line. What is at risk is how things end: the rules for leaving, restarting, losing the connection and closing a room leave gaps and in places contradict each other, also between prd.md and addendum.md. One short pass on those endings makes it ready for the UX step, without a new feature or a different product decision.

## Decision-readiness: strong

Decisions read as decisions, and the price is named where there is one: no level is called unbeatable "because the player who starts can always force a win" (FR-14), and a server restart ends running games (FR-23). The four questions in §8 are really open. Question 2 has consequences: if the online clock must be adjustable, the fixed 5 minutes of FR-19 change.

### Findings

None.

## Substance over theater: strong

No furniture. The two journeys carry decisions (who starts, the held seat, the rematch), there are no persona profiles, and the quality rows give product limits such as 3 to 1, 44 pixels and 1 second.

### Findings

None.

## Strategic coherence: strong

The features follow from one thesis: "A game this small earns its place through care, not size". SM-2 and the playtest of FR-14 check that thesis instead of counting activity, and §7 names what is not a goal.

### Findings

None.

## Done-ness clarity: thin

Most rows can be built and tested as they stand, and most of the addendum can be turned into tests directly. The biggest gaps share one theme: what happens when a game, a session or a room ends. Two engineers would build different things there, and three of the four high findings are contradictions.

### Findings

- **[high]** Leaving and restarting have no outcome (§3, FR-6 to FR-9): §3 calls a left game abandoned and FR-6 gives it an end with a rematch, but FR-9 does not say whether leaving leads there or back to setup. FR-7 and FR-9 mention a restart, but no requirement asks for one or says whether the score goes on and who starts next. Do the back button, a reload or closing the tab count as leaving? Offline, do they ask first? Online, are they leaving (FR-21) or a lost connection (FR-20)? *Fix:* define Leave and Restart in §3: which actions count, what comes next, the score, and who starts.
- **[high]** An abandoned online game cannot offer the rematch of FR-6 (FR-6, FR-20 to FR-23, addendum NFR-15): once a player left or did not come back, or the server restarted, the second player or the room is gone. Only one of these cases says that the room closes (NFR-15), although §3 ends the session and its score with the room. "Finished rooms" are removed, but nothing says what finishes a room that can hold several games. *Fix:* add a table to the addendum with a row per ending (win or draw, clock, left, did not come back, server restart, failure in the room): what the end shows, who gets the point, rematch or not, room open or closed.
- **[high]** The seat token goes too early (addendum NFR-12 against FR-20 and UJ-2): the browser removes it "when the game ends", but a session has several games. After the first one, a reload or a lost connection would lose the seat. *Fix:* remove it when the player leaves or the room closes.
- **[high]** The clock breaks the promise of the held seat (FR-19, FR-20, addendum NFR-13 and NFR-15): when a player loses the connection during their own turn, the clock ends before the 5 minutes of the held seat do. FR-20 also gives "the point" without asking for a running game, and a full server refuses the new connection that a return needs (NFR-13). *Fix:* say whether the clock stops while a player is away or the first limit to end decides, give the point only in a running game, and keep a held seat's place when the server is full.
- **[medium]** The creator's side of a room is missing (FR-15, FR-16, UJ-2): nothing says what the creator sees when the invitation expires, or when a room cannot be created (only a full server has a reply, NFR-13). Sending the link from a phone puts the game in the background, where the connection may drop: do the 10 minutes of FR-16 count then or the 5 of FR-20, and can a game start while the creator is away? *Fix:* answer these questions in FR-15 and FR-16.
- **[medium]** When a press counts (FR-1, FR-2): nothing says what a press does during the computer's move, during the friend's turn, or while a disc falls. At one screen, a quick double tap could play for both players. *Fix:* say it in FR-1, with what the player sees and hears.
- **[medium]** Line, win and draw are not requirements (§1, §3, FR-6): the win is in the vision only, and the four directions and the draw are only in the test boards of release 2 (addendum NFR-10). "The winning four" leaves open a move that completes two lines or a line of five. *Fix:* define the words in §3, and say which discs are highlighted then.
- **[medium]** The checks have no pass mark (FR-14, SM-1, SM-2): "a few testers" and "testers find" give no number and no rule for a split opinion, "an accessibility check" names no method, and §7 leaves out the playtest. *Fix:* set them, for example two of three testers, one automated scan, and one whole game with the keyboard and a named screen reader.
- **[medium]** NFR-3 allows what NFR-2 forbids (NFR-2, NFR-3, SM-2): WCAG 2.2 AA (1.4.10, Reflow) asks that everything except parts like the board works at 320 CSS pixels without sideways scrolling, which is also a 1280 pixel desktop window at 400 percent zoom. A game that stops at 375 can fail SM-2. *Fix:* keep 375 for playing, and add that setup, status line and score work at 320.
- **[low]** Four measures stop halfway (FR-1, FR-12, FR-13, NFR-2): a focus ring "always visible", also after a tap? "Equal moves", by whose rating? "The longest wait", from when to when? "At least 3 to 1", against which color? *Fix:* complete each in a few words.
- **[low]** An alert without a receiver (addendum NFR-11): no channel is named, and the health check "reveals nothing" (NFR-16). *Fix:* name the channel, or ask for a log entry.
- **[low]** Firefox is neither in nor out (NFR-4, addendum §2): prd.md does not name it, but the default floor of Vite 8 has it, as the linked research says. *Fix:* list every browser that gets tested.

## Scope honesty: strong

§6 does real work, and three assumptions plus four open questions are few for these stakes.

### Findings

- **[low]** The rules text (NFR-7): no requirement says that the game shows one. *Fix:* name where it appears, or write "any rules text".

## Downstream usability: adequate

IDs and references hold, and each section can be read alone. The release tags are the weak point, and §3 lacks leave, restart, line, win and draw.

### Findings

- **[medium]** Release 1 needs the names of FR-18 (FR-3, FR-8, FR-18): status sentences need names, and FR-8 already says "Player 1", but names ship in release 2. FR-18 also joins two pairs with "or", without a mode for each, and has no name for the computer. *Fix:* move it to release 1 with one pair per mode, the computer included, and say who has the solid discs (FR-4).
- **[medium]** NFR-9 has no values for release 1 (NFR-9, FR-8): there is no game server to allow yet, and neither document names the page that is "allowed to" frame the game. FR-8, also release 1, contains an online rule. *Fix:* say what the page may connect to in release 1 and which page may frame it, if any, and mark the online part of FR-8 as release 2.
- **[low]** The token contract has no address (NFR-1): the UX step needs it first, and neither document says where it is. *Fix:* name the place, as the tooling note in the research folder does.

## Shape fit: strong

Two journeys, tables instead of prose, and safety details in an addendum fit a hobby project that feeds three more steps. At about 2,000 words prd.md is nearer four pages than three, without padding.

### Findings

- **[low]** What exists still has to change (§1, "Today"): the list of what is "still to be built" reads as complete, but setup has no level choice and no way back yet (FR-9, FR-11), and the start does not alternate yet (FR-8). *Fix:* add that the existing parts change too.

## Mechanical notes

- IDs are contiguous and unique, all cross-references and links resolve, and the three assumptions match between the text and §9.
- Both journeys have a named protagonist, marked as made up.
- Words with two meanings: "release" (a stage in §4, any new version in NFR-18), "restart" (of a game, of the server), "drop" (a disc falls, a player loses the connection), "finished" (a game, a room), "server" (the game server, the machine in addendum §2), and "refused" (NFR-14 also closes the connection, NFR-10 does not say).
