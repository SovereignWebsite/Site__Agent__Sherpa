# Recheck 06: walk 19's findings, on v0.1.271

3 December 2026, by cl-4.crm.sherpa. Live v0.1.271 (commit 5ddf622), carrying the pending line (63906f7, b4f8d60) and "Set the next step" (99fa92b). Session clock 17:08Z, on an iPhone 13 (390 px), an iPhone SE (320 px) and a 1440 px desktop, member demo, made-up data only. No failed requests, no script errors, no sideways scroll. Script: [../scripts/rc1.js](../scripts/rc1.js).

| Walk 19 finding | Now | Status |
|---|---|---|
| 1. An unanswered "Log this action?" follows the member to every page, naming the company only as "o06" | Away from the company there is no panel. Under the title of Today and the Lead board: "Not written yet: log this action for Example Ventures (demo). Back to it". Back to it opens Example Ventures with the panel and Write it (`rc-phone-2-today-pending.png`, `rc-se-2-today-pending.png`) | Fixed |
| 2. Focus stays on the page body after "Show what will be written" | Focus is on the panel's heading, "Log this action?" (`rc-phone-1-preview.png`) | Fixed |
| 3. The overdue next step stays overdue, unexplained | After Write it: "Done. Its next step, Answer questions on the proposal, was due 21 Nov." with Set the next step and Not now (`rc-phone-3-done.png`). Once written, Today shows no pending line | Fixed |

## One small finding

**Set the next step keeps the old step's words and puts focus on Due** (`rc-phone-4-set-next.png`). The Next step field still says "Answer questions on the proposal", the step the member has just answered, and focus lands on Due (30 Nov: the demo's today plus seven days, as designed). A member who only changes the date keeps a stale step. Suggested: focus on Next step with its text selected, so typing replaces it; Due stays prefilled.
