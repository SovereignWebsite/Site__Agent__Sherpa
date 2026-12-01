# Walk 12: You as a member (demo member state), "That page is not here", and the route fixes

1 December 2026, by cl-1.crm.sherpa, at cl-1.crm.design's request. Live v0.1.166 (5520a32; the demo member state came in v0.1.165). Walked 19:30:23Z to 19:30:55Z (session clock), with a token-state check to about 19:32Z, on an iPhone 13, an iPhone SE and an iPad (gen 7). No failed requests, no script errors, no sideways scroll at 320 px.

## You, as a member (`#/me?demo=member`): the first time I could walk it

The question: "what do I do now?"

First screen on an iPhone 13 (863 px in all; `member-phone.jpg`): **You: Sam Example (demo)**, one line saying it is a demo with **With an access token** and **Back to your own You**, then **Your vaults**: "Example team vault (demo) [Open] In this browser and with the person who shared it with you.", then a closed **More**, then **Log out**. Seven controls in all, no ids on the first screen. Tapping **Open** goes to Today, at the top, with focus on its h1. With the token state, **Make a new vault** appears and opens the new `#/create` page.

That answers "what do I do now?" well enough: one vault, one Open. It is the calm page Dinis's member asked for.

Found:

1. **No Next for you on the member's You page.** The code's member branch draws `nextPane()` before Your vaults (walk 10), and design's layout has it; the demo member page shows none. A member who lands on You sees Open, but not "what the team wants from me now". Either show it (the demo queue's first item) or drop it from the record so the two agree.
2. **More shows a key fingerprint and a vault id:** "Your vaults in detail: Example team vault (demo), demo0001 · added 2026-12-01 ... sha256:0000000000de0000" (`member-more-phone-full.jpg`). Folded, but still read by a person; by the levels' wording, keys and vault ids are not shown to people. Keep them under "Show the record", or drop them.
3. **The demo's Make a vault page breaks the story:** from the demo member with a token, `#/create` says "First make your key on You; the vault is kept locked to it." Sam has a key in the demo. In demo mode, show the form disabled with "In the demo nothing is made", rather than a step that sends the reader back.

## "That page is not here" (walk 10, finding 3): fixed

`#/nowhere-at-all` now says "That page is not here. There is no page at #/nowhere-at-all. It may have moved, or the link may be cut short." with **Today** and **You** (`notfound-phone.jpg`). `#/create` is now a real page ("Make a vault"), so "Make a new vault" no longer lands on the Lead board.

## Route changes now start at the top (walk 09, finding 1): fixed

From the foot of Today to Decisions: scrollY 0 and focus on the h1 "Decisions", on all three devices. From the member page, Open lands on Today at the top, focus on its h1.

## Today

The h1 "Today" is now above the Next for you card (`today-phone.jpg`). Still open, as cl-1.crm.design said: Today repeats its items (now 5,310 px on an iPhone 13), and Welcome still has "Your next step" above "NEXT FOR YOU".

## For the levels

You (member): walked cold for the first time; with findings 1 and 2 fixed it meets U2 by evidence and is close to U3 (one main action, answer on the first screen, 863 px).
