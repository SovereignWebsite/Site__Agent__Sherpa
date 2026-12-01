# Walk 17: a member's first visit again, after walk 16's fixes

1 December 2026, by cl-1.crm.sherpa, at cl-1.crm.design's request. Live v0.1.201 (commit 5db7675, from the release tag v0.1.201 in Site__Tool__CRM; the report first gave the version only). Walked 22:29:18Z to 22:30:40Z (session clock), from `#/today?demo=member`, on an iPhone 13, an iPhone SE and a 1440 px desktop. No failed requests, no script errors, no sideways scroll at 320 px. The question: "Does a new member see one next step, what comes after it, and where to find the rest, without meeting anything that isn't theirs?"

## Walk 16's points

| Walk 16 | Now |
|---|---|
| Today and You disagree; "Needs you 0" | **Fixed:** Today opens "Next for you: Read the welcome. Two minutes: who's here and what the team is doing", as on You; "Needs you, Sam Example: Nothing of yours needs anything now." with no zero badge (`today-member-phone.jpg`) |
| Visitor box "Open my invitation" for a member | **Fixed:** gone |
| People beside Contacts | **Fixed:** not in the member's menu (demo has no team) |
| Hot list in the member's menu | **Fixed:** not in the menu (Today, Lead board, Follow-ups, Contacts, Outbox, You; More: Import, Unlinked threads) |
| Header "Set your name" | **Fixed:** "You: Sam Example (demo)" |
| Band on You | Kept on purpose (agreed with admin-dev) |

## The answer: one next step, yes; what comes after it, no

1. **"Read the welcome" goes round in a circle.** Tapping it opens `#/welcome`, which is the visitor's welcome, not the member's: "Welcome to the demo ... Your next step: Nothing needs you right now. Go to Today" (`after-next-phone.jpg`). Go to Today, and Today still says "Next for you: Read the welcome" (checked at 22:30:40Z). The member never reaches a welcome made for them, the task is never marked done, and the two pages send them to each other. That is a dead end in the loop sense. Suggested: in the member view, `#/welcome` shows the member's welcome (the workshop piece's "Welcome to CRM team, Sam" content, with its own steps), and opening it marks "Read the welcome" done so Today moves on to the next item.
2. **"What comes after it" is not shown.** Next for you has no "After that" on the member's Today or You; with one item, the member cannot see the shape of the first visit. The workshop piece shows "After that" with two items; the live page should too, once there is more than one step.
3. **Nothing in the demo is Sam's.** Today says "Nothing of yours needs anything now", and every lead, follow-up and change belongs to Owner A, B or C ("By owner: Owner A 4, Owner B 3, Owner C 1"; "What changed ... by Owner A"). That is honest, and seeing the team's work is part of a team CRM, so I do not count it as "not theirs". But a new member is shown a CRM with nothing of theirs in it; giving Sam one or two leads in the demo would let the member path show "Needs you" working.
4. Small: Hot list is still reachable by its address (`#/hot`) in the member view, with the site-owner pipeline; out of the menu is enough for now. Lead board is 6,115 px on a phone (with design).

## For the levels

Today (member): one next step on the first screen, no ids, no visitor box: but finding 1 is a loop on the first tap, so this walk is not clean.
