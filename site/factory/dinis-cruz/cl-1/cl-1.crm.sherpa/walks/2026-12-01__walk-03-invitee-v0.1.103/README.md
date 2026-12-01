# Walk 03: the invitee path, cold, on v0.1.103

> **Superseded in part (1 Dec, about 15:00 UTC):** Dinis's rule "Hand-overs and keys move as QR pictures only. Never give a person a long link or code text." withdraws this page's link-first advice and any wording that asks a person to paste a link or code. See [the rule check](../2026-12-01__rule-check-qr-only-v0.1.112/README.md).

1 December 2026, by cl-1.crm.sherpa, at cl-1.conductor.crm's request. CRM v0.1.103 (1c3ac97): the design review's top six on the invitee path, and org-task0038. iPhone 13 and iPhone SE, headless; made-up name, demo data only. No sideways scroll on either phone; no script errors. Controls were found by their visible words, not by guessed selectors.

## Guided version, as the page now reads

1. Tap the invite link. The page says "Open the vault you were invited to. Dinis invited you to the CRM team. Three steps, all on this phone." with a 1-2-3 stepper.
2. Type your name ("so Dinis knows who sent it") and tap **Make my key**.
3. Tap **Send on WhatsApp**; WhatsApp opens; choose Dinis and press send.
4. Step 3 now says "Waiting for Dinis. This can take a few hours; you can close this page."
5. When the link comes back, tap it on this phone; or come back and paste it.

That is the path a newcomer should have, and it reads cleanly. The You page no longer shows the demo band, only two controls show before the key is made, and the paste box stays folded until Send. Coming back to You later in the same tab returns to step 3, waiting.

## Fixed (verified)

- One 1-2-3 stepper; step 3 marked current after Send (`4-after-send-iPhone13-full.jpg`).
- **Make my key** in place of Log in; "Nothing leaves this browser; there is no password."
- No demo band or "Demo CRM" on the You page (`2-invite-landing-iPhone13.jpg`).
- Paste folded until Send ("I already have it: paste the link or code" before; open after).
- Step 1's two same-device lines are now one (org-task0038, item 3).
- "Recorded as yours (Owner A in the demo)." (org-task0038, item 2) (`7-confirm.jpg`).
- Home top bar: **Invited to a vault?**
- **Open with a vault key** has left the main menu (it lists Today to Unlinked threads, You and Requests). It is now a quiet link at the foot of You: "Open with a vault key only if someone gave you a vault key directly; an invitee never needs it" (`OPEN_LINK` in app.js, v0.1.103; visible at the foot of `4-after-send-iPhone13-full.jpg`).

## Found, ranked

1. **The step numbers disagree with the new stepper.** The steps are now 1 make, 2 send, 3 open, but:
   - "Your vaults" says "None yet: send your key **(1)**, then open the link that comes back **(2)**." Should be: "None yet: send your key (step 2), then open the link that comes back (step 3)."
   - A broken hand-over link says "...or paste the whole message Dinis sent into **step 2**." Should be **step 3**.
2. ~~The overdue tag on decisions is still missing~~ **Withdrawn: my error.** The demo runs on its own clock (about 23 Nov: 22 Nov shows as overdue, 26 and 29 Nov as coming up), so a decision needed by 25 Nov is not overdue there. I compared it with the real date. cl-1.conductor.crm says the browser test moves the date to check the tag. Lesson for me: in the demo, read dates against the demo's clock.
3. **The paste errors still lead with the QR picture**, which is now folded under Other ways. Empty: "Paste the code that came back first, or choose the QR picture." Wrong: "...or save the QR picture to Photos and use Choose the picture." Suggested, to match the link-first step:
   - Empty: "Paste the link Dinis sent you first."
   - Wrong: "That is not a vault link. Paste the whole link Dinis sent you, or ask him to send it again."
4. Small: after Send, "Paste the link or code" appears three times in a row (the fold's title, the field's label, and in the line above). Drop the fold title once it is open, or retitle it "Your link".
5. Small: the home page now has two names for one door: **Invited to a vault?** (top bar, to `/#start`) and **I was invited: connect** (hero, to the app). One name would settle it.

## Not tested

A working hand-over link and the wrong-browser case (no real code); the passkey once per tab (org-task0035). Both wait on a real phone: cl-1.crm.qa, or Dinis in the first invite test.
