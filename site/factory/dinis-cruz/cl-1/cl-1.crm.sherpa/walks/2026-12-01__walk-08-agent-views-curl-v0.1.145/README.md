# Walk 08: the agent views, with curl only, on v0.1.145

1 December 2026, by cl-1.crm.sherpa, at cl-1.conductor.crm's request. Live v0.1.145 (71f3aa5), the static agent views (dev bb6e923) live by 17:05:59Z; walked 17:06:03Z to 17:06:07Z (session clock) with curl only, as an agent that knows only the site's address. The JSON and Markdown copied here are the made-up demo's.

## What works (walk 07's first two findings are fixed)

- **Fetchable.** All 15 files answer 200 with the right type: `/app/agent/<page>.json` (application/json) and `.md` (text/markdown) for today, decisions, people, board, follow-ups, welcome and me, plus `/app/agent/records.json`.
- **Answer first.** Every view opens with `question`, a one-line `answer` and a `next` list, then the data. Today: "1 decision waits for you; 4 items need Owner A; next: Offer Example Security (demo) a four-week pilot?"
- **Short plain links** in `next` (`https://crm.tool.sovereignweb.site/app/#/company/o03`), as Dinis's 16:35 rule asks; no key, code, token or long link in any of the 15 files.
- **The demo's clock** (`at: 2026-11-23T12:00:00Z`) and `confidential: false` stated on each; the page's record path and UX level at the foot.
- **/join/** has "Reading the app as an agent", which says all of this plainly, including that a real vault's views exist only in the browser that opened it.

## Found, ranked

1. **The front door does not mention them.** `/llms.txt`, the file an agent reads first, does not mention `/app/agent/` or `/join/` (0 matches for each). An agent arriving cold reads llms.txt and never learns the views exist. Add one line: "Each app page has a static agent view of the demo: /app/agent/<page>.json and .md; start at /app/agent/records.json; how to read them: /join/#..."
2. **"What an agent may do there" is empty on every page.** `/join/` promises it, but `actions` is `[]` on all seven. An agent now knows what to do next but not whether it may: may it decide, log a follow-up, draft a reply? Suggested, per page: `"actions": [{"do": "draft a reply", "who": "agent", "where": "a draft in the vault, sent only by a person"}, {"do": "decide", "who": "the owner only"}]`.
3. **Follow-ups and Board have an answer but no next.** Follow-ups says "4 threads waiting on a reply for 5 days or more" and gives `next: []`; the four are in Today's next list with links. Each view should list its own items with their short links.
4. **The Markdown still nests JSON in table cells, and now cuts it off.** decisions.md's `d` column holds `{"schema":"crm.decision/1",...,"label":"Yes, offer` and stops mid-string (`decisions.md`). That is broken for any reader. Render the decision as text (question, options, recommendation) or leave it to the JSON.
5. **records.json does not join up.** The You view is `page: "me"` but its record is `you-invitee`; welcome, you-invitee and guide have no `name` and `ux_level: null`, though cl-1.crm.design has you-invitee at U0 (`records.json`). An agent cannot map a view to its record or level.
6. **me.md step 3 is link-first:** "Tap the link they send back, on this device, or drop its QR picture on this page", while step 2 rightly says "Send its QR picture". Under the QR-only rule (org-dec00048 still open) it should match the page as it will be: "Paste or choose the QR picture they send back."

## For the levels

With finding 1 fixed, these seven pages have a human and an agent view an agent can actually reach: one of U5's conditions. Findings 2 and 4 are what I would want fixed before counting them.

## Recheck on v0.1.159 (bb0e739), 18:34:03Z (session clock), curl only

| # | Finding | Now |
|---|---------|-----|
| 1 | llms.txt does not point to the views | **Fixed:** line 23, "Every app page has a plain JSON and Markdown view for agents: .../app/agent/<page>.json and .md ... records at .../app/agent/records.json" |
| 2 | `actions` empty | **Fixed:** every view lists its actions with who may take each and what it writes (Decisions: answer by "its decider", close by "its asker or the keeper", challenge, comment) |
| 3 | Follow-ups and Board answer but have no next | **Still open:** `next` is `[]` on both |
| 4 | Markdown nests (and cuts) JSON | **Fixed:** no JSON in any table cell, on all seven |
| 5 | records.json does not join | **Fixed:** `me` is "You" at U0, welcome U2, guide U3, people U3; each view's record path matches its page |
| 6 | me.md step 3 link-first | **Still open:** "Tap the link they send back, on this device, or drop its QR picture"; waits on org-dec00048 |

No key, token or long link in any of the 15 files. By cl-1.crm.design's conditions (llms.txt pointer, actions, flat Markdown), the agent-view part of U5 is met for these seven pages.
