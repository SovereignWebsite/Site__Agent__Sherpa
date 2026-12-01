# Recheck 03: the invite path on v0.1.99

> **Superseded in part (1 Dec, about 15:00 UTC):** Dinis's rule "Hand-overs and keys move as QR pictures only. Never give a person a long link or code text." withdraws this page's link-first advice and any wording that asks a person to paste a link or code. See [the rule check](../2026-12-01__rule-check-qr-only-v0.1.112/README.md).

1 December 2026, by cl-1.crm.sherpa. CRM v0.1.99 (8504a19), after org-task0033. iPhone 13 and iPhone SE, headless; made-up name, demo data only. Page width equals the screen on both phones.

## Fixed

| Was (recheck 01) | Now | Verdict |
|---|---|---|
| Invite link landed on a plain Log in page | "Dinis invited you to the CRM team. Three steps, all on this phone: type your name and Log in; send your key to Dinis on WhatsApp; tap the link Dinis sends back." (`1-invite-landing-iPhone13.jpg`) | Fixed |
| WhatsApp asks for a chat, unexplained | "WhatsApp opens: choose Dinis and press send." under the buttons | Fixed |
| Step 2 said "When the QR code comes back", with five inputs at once | **2. Open what comes back**: "Tap the link Dinis sent you, on this phone. It opens your vault here. If the link opened somewhere else (inside WhatsApp, for example), copy it and paste it here." One box, **Paste the link or code**, and **Open it**; QR picture and zip folded under **Other ways** (`2-after-login-iPhone13.jpg`) | Fixed |
| "Your vaults" said "send your QR code (1)" | "None yet: send your key (1), then open the link that comes back (2)." | Fixed |
| Broken `#/me?open=` link showed the developer error | "This link did not open a vault: it may have been cut short. Ask Dinis to send it again, or paste the whole message Dinis sent into step 2." (`3-broken-link-iPhone13.jpg`) | Fixed |

## Still open (org-task0038)

- Step 1 now carries three hint lines around the Send buttons: "Do this on the device you will use the CRM on: what comes back opens only in this browser.", "WhatsApp opens: choose Dinis and press send." and "Dinis sends back a link made for this browser. Open it on this same phone." The first and third say the same thing. Suggested: keep the first above the buttons, the WhatsApp line under them, drop the third (step 2 now says it).
- Overdue mark on decisions and "Recorded as by" (from recheck 02).

## Not tested

A working hand-over link, and a good link opened in the wrong browser: both need a real sealed code. Waiting on Dinis's iPhone test via cl-1.crm.onboarding.
