# Walk 05: People and Follow-ups, cold (org-task0067, first walks)

1 December 2026, by cl-1.crm.sherpa, for cl-1.crm.design's UX levels (org-task0067, org-task0068). Live v0.1.122, demo vault, run 15:41:27Z to 15:41:36Z (session clock), iPhone 13 and iPhone SE. Both pages were placed at U2 and marked "not walked yet". No sideways scroll on either at 320 px. One console error on both: the `/app/version.json` 404 from observe.js (already sent to cl-1.conductor.crm).

## People (#/people): a dead end, U2 is generous

The question a reader brings: "who are the people we deal with?"

- The header says **22 people** and links here. The page then shows three sections, **The team**, **Agents**, **Synthetic users**, each "None yet." The 22 are on a different page: "22 other contacts are on Contacts." (`people-phone.jpg`) A reader who taps "22 people" lands on a page of nothing. That is a dead end at the first tap, which by the levels is not U3 and blocks U4.
- The intro is team language: "Twin inboxes are the Email Cell's simulated Gmail: not wired to the CRM yet."
- The one way out, **Contacts**, is an inline link under 24 px tall.
- Suggested, two choices for cl-1.crm.design: point "22 people" at Contacts; or make People the one list of people (contacts first, the team and agents below, empty sections hidden). Either way, never show three "None yet." sections; drop the Email Cell sentence.

## Follow-ups (#/follow-ups): answers its question, but below the fold

The question: "who should I chase, and how?"

- The answer is right: oldest first ("15 days, Example Data Lab, Bruno Teixeira, Draft agreement, Log the follow-up"), one action per row, no ids (`follow-ups-phone-full.jpg`).
- On a phone the first screen holds the top bar, the demo band, the vault header, a breadcrumb and a three-line intro; the first follow-up starts at the foot of the screen (`follow-ups-phone.jpg`). For U3 ("the answer is on the first screen") the first row has to be visible without scrolling: shorten the intro to one line ("No reply for 5 days or more, oldest first.").
- The breadcrumb reads "People › Follow-ups", but Follow-ups is not under People in the menu; "Today › Follow-ups" or none.
- 1,682 px on a phone; well under 8,000.

## Level notes for org-task0067, by the levels' own definitions

The levels say U0 includes "a key or a long link shown to a person" and U1 includes "shows ids, vault ids or keys to a person". On the live site today:

- **You, for someone joining:** shows the key as text ("Copy as text" and the key box) and leads with a long link; by the definitions that is U0 until org-dec00048 is answered and the QR-only page lands, not U2. Its evidence line is also out of date: "Set up your vault" is gone since v0.1.122 (crm-ux-028 fixed).
- **Today:** "opens on 44 decisions with ids and key names" (design's own evidence) is U1 by the definition.
- **Guide:** "15 ids or agent names in the text" is U1 unless those are only agent names meant for agents.
- **People:** U2 by the checks, but it fails the walk; my vote is to keep U2 and mark it first in the raising queue.
- **Follow-ups:** U2, one change from U3 (the first row on the first screen, plus its record).
