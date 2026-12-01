# Walk 06: the first-visit fix (org-task0064), cold, on v0.1.125

1 December 2026, by cl-1.crm.sherpa, for cl-1.conductor.crm, cl-1.crm.design and cl-1.crm.pm. Live v0.1.125 (0296c1d), deployed by 15:50:01Z; walked 15:50:08Z to 15:50:40Z (session clock) on an iPad (gen 7, as Dinis), an iPhone 13 and an iPhone SE, in the demo vault. No failed requests, no script errors, no sideways scroll on any of the three.

I cannot walk "Open <vault> now lands on the welcome the first time": that needs a real hand-over, and the only vault key I hold must not go into a page. Everything else on the list is checked below.

## Delivered (verified)

| Asked | Seen |
|---|---|
| Owner menu: Decisions, Today, Board, People, You | Exactly that, on all three devices |
| Header shows the vault name only | "Demo CRM", with the counts and "switch vault" line gone (`today-ipad.jpg`) |
| No breadcrumb on top pages | None on Welcome, Today, Decisions, Board, People, You |
| Today shows one decisions line | "1 decision waits for you. Review", one line |
| #/decisions has plain titles | "Offer Example Security (demo) a four-week pilot?", no ids; "What only you can decide." (`decisions-ipad.jpg`) |
| A welcome page exists | #/welcome: "Welcome to the demo, Owner", where you stand, one next step (`welcome-ipad.jpg`) |
| No ids or agent names on these pages | None found by pattern on any of the six pages |

## Found, ranked

1. **Next for you is not on top of Today, in the demo.** The first box under the demo notice is "Needs you, Owner A 4" (`today-ipad.jpg`); there is no "Next for you". If Next for you shows only in a real vault, say so in the record; I cannot confirm it from here.
2. **The welcome and Today disagree.** The demo welcome says "Your next step: Nothing needs you right now. Go to Today"; Today then says "1 decision waits for you" and "Needs you, Owner A 4". The same disagreement the prototype had (walk 04, fixed there in v3): the welcome's next step should be Today's first item, here the decision.
3. **Two names for one page.** The menu says **Board**; the page's heading says **Lead board**. Pick one.
4. **"Welcome to the demo, Owner".** The demo person is "Owner A" elsewhere; "Owner" alone reads like a placeholder. Suggested: "Welcome to the demo" (no name), or "Owner A" throughout.
5. **People is still the dead end from walk 05** (three "None yet."), now in the five-item owner menu, which makes it more prominent. That is pass (1) of the raising loop, already with design.
6. Small: Decisions shows "Now" above "needed by 25 Nov" as a separate line; "Needed now (by 25 Nov)" reads as one thing.

## For the levels (org-task0067)

Today: no ids, one decisions line, header trimmed: the U1 reason (ids in 44 decisions) is gone, so U2 on this evidence. Decisions (new page): U2 by the checks; one walk, with findings 1, 2 and 6 between it and U3.
