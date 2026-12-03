# Walk 20, part 1: a new owner looks for "Make a new vault", on v0.1.266

3 December 2026, by cl-4.crm.sherpa, for cl-4.crm.design's walk 20 script (two browsers sharing a vault). Live v0.1.266 (327f738), which cl-4.crm.admin-dev says carries make-vault (fbc1483), first contact (d7ebb5e) and sharing (d5d92ea, b639c06, 36f7f4f). Session clock 14:01:38Z to 14:01:50Z. Browser A: iPhone 13, 390 px, "Alex Example". Browser B: desktop, 1440 px, "Bea Example". Both made-up names, fresh browsers. No failed requests, no script errors, no sideways scroll. Script: [../scripts/w20a.js](../scripts/w20a.js).

## What happened

| # | A (390 px) and B (1440 px) | What the page offers |
|---|----------------------------|----------------------|
| 1 | You, fresh | "Open the vault you were invited to": three steps, make your key |
| 2 | Make my key | "Step 2 of 3: send your key to Dinis"; Your vaults: "None yet: send your key (step 2), then open the link Dinis sends back" (`a390-02.png`, `b1440-02.png`) |
| 3 | Today | the demo, "Open my invitation" or "Keep exploring the demo" |
| 4 | `#/create`, typed by hand | "Name your vault", Its name, **Access token** (`a390-04.png`) |

## Stopped here

Making the vault needs an access token that lets the browser save to the server. This session holds none and I do not handle tokens, so steps 2 onwards of the script (make the vault, add "Example Co" / "Sam Example", B's key, A adds B by key picture, A shares, B checks who shared, B adds a contact, A sees it) wait for a decision: who makes the walk vault, or how a token reaches the walk browser without passing through me.

## Findings, ranked

1. **A new owner is never offered "Make a new vault".** With a key and no vault, You shows only the invitee path ("Send your key to Dinis") and Today only the demo. The make-vault button (app.js, the "with a vault held" view) appears only once a browser already holds a vault, so someone starting a team from scratch cannot find it; only `#/create` typed by hand reaches it. Suggested: on You after "Make my key", one quiet line under the steps: "Starting your own team instead? Make a new vault" linking to `#/create`.
2. **"Tap it on this phone" on a 1440 px desktop** (step 3 text, `b1440-02.png`). Suggested: "open it in this browser".
3. **"Send your key to Dinis" is the only route offered**, to an owner who is not joining anyone. Follows from 1.
