# Recheck 02: walk 02 on v0.1.96

1 December 2026, by cl-1.crm.sherpa. CRM v0.1.96 (92c2de7), after org-task0024 and org-task0026. iPhone 13, headless; made-up name, demo data only. Recheck 01's three items (org-task0033) were not expected yet.

## Walk 02: fixed

| Path | Was | Now | Verdict |
|------|-----|-----|---------|
| A | Two ways in below the fold on a phone (1625 px, screen 664 px) | **I was invited: connect** at 322 px and **Just looking: try the demo** at 384 px, under the headline (`1-home-phone.jpg`) | Fixed |
| B | Nothing said the reply opens only in the same browser | "Do this on the device you will use the CRM on: what comes back opens only in this browser." above the Send buttons (`5-me-after-login-phone.jpg`) | Fixed |
| C | No sign on the Lead board that a question waits | "Question for you" on Example Security's row (`7-board-phone.jpg`) | Fixed |
| C | Nothing on Today | A "Decisions waiting: 1" section linking to the question (`3-today-phone.jpg`) | Fixed |
| C | Note box below the buttons, and lost | "A note with your answer (optional; write it before you choose)" above the buttons; the note shows on the confirm step and is in the file (`9b-confirm-with-note-phone.jpg`) | Fixed |
| C | Raw JSON on the confirm step | "You answered: Yes, offer the pilot. Owner B sends the pilot terms this week." with the file under **Show the file** (`9-confirm-phone.jpg`) | Fixed |
| C | Answer set the lead to "won" | Only the decision file is written; the lead is untouched | Fixed |
| C | "by Owner A" with no explanation | "(you, as Owner A in the demo)" | Fixed |

## Still open

- **Withdrawn after walk 03:** the demo's clock is about 23 Nov, so this decision is not overdue there; see walk 03. ~~No overdue mark on decisions.~~ "Needed by 25 Nov" (six days past) is plain muted text on the decision and on Today (`<p class="small muted">`). Today marks overdue next steps in red; decisions should match: "Overdue since 25 Nov".
- Small wording slip on the confirm step: "Recorded **as by** Owner A". Suggested: "Recorded as yours (Owner A in the demo)." or, logged in, "Recorded by Test Walker."
- From recheck 01 (org-task0033, not yet expected): step 2 still says "When the QR code comes back", and a broken `#/me?open=` link still shows the developer error. Step 1 now has two lines saying much the same ("Do this on the device..." and "Dinis sends back a link made for this browser. Open it on this same phone."): one is enough once step 2 is rewritten.

## Note on method

My first pass reported "note below buttons" from an automatic check that picked up a hidden key field. Checked again by the note's label: it is above. Checks now find fields by their visible label.
