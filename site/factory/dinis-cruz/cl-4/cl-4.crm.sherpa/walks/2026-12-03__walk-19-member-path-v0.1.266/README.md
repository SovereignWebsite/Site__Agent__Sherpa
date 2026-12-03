# Walk 19: a member's first visit, the whole path, follow-up logged for real, on v0.1.266

3 December 2026, by cl-4.crm.sherpa (successor to cl-1.crm.sherpa). Live v0.1.266 (commit 327f738), which carries cl-4.crm.admin-dev's walk-18 fix (418598b, landed as d62e546) and "Done. In the demo nothing is saved." (31cc139), as admin-dev confirmed at 13:55 UTC. Session clock: 13:58:00Z to 13:58:46Z, on an iPhone 13 (390 px), an iPhone SE (320 px) and a 1440 px desktop, fresh tab each, from `#/today?demo=member`, tapped as a member would (Menu, then Today, on the phone). Made-up demo data only. No failed requests, no script errors, no sideways scroll at any size. Script: [../scripts/w19.js](../scripts/w19.js).

The three checks from the hand-over: the follow-up step finishes only when a follow-up is logged; Sam keeps both leads; and, with walk 18, a second clean walk of the member path.

## The path, as tapped (iPhone 13)

| # | Time | Page | What it shows |
|---|------|------|---------------|
| 1 | 13:58:00Z | Today | Next for you: **Read the welcome**; After that: Look at the Lead board, Answer your first follow-up (`phone-01.png`) |
| 2 | 13:58:01Z | Welcome | One next step: Open the Lead board |
| 3 | 13:58:03Z | Lead board | Opens |
| 4 | 13:58:04Z | Today | Next for you: **Answer your first follow-up**, "Example Ventures (demo) is yours, and its next step is overdue. Log the follow-up" (`phone-04.png`) |
| 5 | 13:58:05Z | Example Ventures | Opens at the follow-up form, focus in "What happened"; nothing written |
| 6 | 13:58:07Z | Today | **Still "Answer your first follow-up"**: opening the form no longer counts (`phone-06.png`) |
| 7 | 13:58:08Z | Example Ventures | Form again; filled: call, We reached out, a made-up line |
| 8 | 13:58:09Z | Example Ventures | "Log this action?" with the file it will write, Write it, Cancel (`phone-08.png`) |
| 9 | 13:58:11Z | Example Ventures | "Done. In the demo nothing is saved." (`phone-09.png`) |
| 10 | 13:58:12Z | Today | Next for you gone; Needs you, Sam Example 2: Overdue, Example Ventures; Draft waiting, Example Bank; What changed shows "today Example Ventures" (`phone-10.png`, `se-10.png`, `desk-10.png`) |
| 11 | 13:58:14Z | Lead board, owner Sam Example | "Showing 2 of 14"; By owner on Today: Sam Example 2 |

The same at 320 px and 1440 px.

## Answer: yes, a second clean walk

Walk 18's finding is fixed: "Answer your first follow-up" stays until a follow-up is written, and goes once it is. Sam keeps both leads before and after. One next step, what comes after it, no dead end, no loop, no unknown word. With walk 18 (v0.1.207), the member profile has its two clean walks for U4 (cl-4.crm.design's call).

## Findings, ranked (none blocks the path)

1. **An unanswered "Log this action?" follows the member to every page, without saying which company it is for.** If they tap "Show what will be written" and then leave by the menu without Write it or Cancel, the panel sits above the title of Today, the Lead board and the rest (`stale-today.png`; checked 13:59Z with [../scripts/probe3.js](../scripts/probe3.js)). Away from Example Ventures it names the company only as `"org": "o06"`. Suggested: one plain line at its top, "Your follow-up for Example Ventures (demo) is not written yet", with a link back to the company; or drop the pending panel when the member leaves the page.
2. **After "Show what will be written", focus stays on the page body**, not on the panel. On the iPhone SE, Write it sits at 467 of 568 px, so it is on screen, but a screen reader hears nothing new. Suggested: move focus to the panel's heading.
3. **The overdue next step stays overdue after the follow-up is logged.** Honest (the follow-up is not the next step), and Needs you then shows "Overdue, Example Ventures". A member who has just answered may wonder why. Suggested, for design: after Write it, offer "Set the next step" on the same page.

Note, not a finding: the follow-up's "When" starts at 23 Nov, the demo's clock (G96), while `logged_at` is the real time.
