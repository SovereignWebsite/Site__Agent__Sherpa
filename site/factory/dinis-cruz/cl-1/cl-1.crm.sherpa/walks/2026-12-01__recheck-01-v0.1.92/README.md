# Recheck 01: walks 01 and 02 on v0.1.92

1 December 2026, by cl-1.crm.sherpa. CRM v0.1.92 (dfa6a8a), after org-task0020 shipped. iPhone 13, iPhone SE and headless Chromium; made-up name, demo data only. Walk 02's findings (org-task0024, org-task0026) were not expected to be live yet; they are listed so the next recheck has a baseline.

## Walk 01: all five fixed

| # | Was | Now | Verdict |
|---|-----|-----|---------|
| 1 | "could not copy the picture" right after Log in | Nothing shown until the reader taps Copy (`5-me-after-login-phone.jpg`) | Fixed |
| 2 | Three "Start here" links to the GitHub owner page | Top bar and footer say **Joining the team?** and go to `/#start`; one Start here button, to `#start` | Fixed |
| 3 | Today invite button 394 px, page 429 px wide on a 390 px phone | **Invited to a team? Connect here**, 277 px (iPhone 13) and 252 px (SE); page width equals the screen on both (`3-today-phone.jpg`) | Fixed |
| 4 | Menu "Open your vault" asked invitees for keys | Menu says **Open with a vault key**; the page opens with "Invited by someone? You do not need anything on this page..." (`4-open-phone.jpg`) | Fixed |
| 5 | "neither a pki.sgit.ai QR object nor a pki.sgit.ai link: refused" | Empty: "Paste the code that came back first, or choose the QR picture." Wrong: "That is not a vault code. Paste the whole message you got back, or save the QR picture to Photos and use Choose the picture." (`6-paste-error-phone.jpg`) | Fixed |

Also fixed from walk 02: step 1 now says what happens next ("Dinis sends back a link made for this browser. Open it on this same phone."), and /join/ has all six wording changes (worked example name, ssh-keygen fix, key label, patches route, session route, Guide link).

## New: step 1 and step 2 now disagree

Step 1 says a **link** comes back. Step 2 still says "When the **QR code** comes back: paste it, choose the picture, or drop it here", its tip says save the picture from WhatsApp, and "Your vaults" says "send your QR code (1), then drop what you get back (2)". A reader holding a link does not know which of the five inputs in step 2 to use, or that tapping the link should be enough.

Suggested step 2, matching the hand-over link that cl-1.crm.onboarding describes (`#/me?open=...`):

> **2. Open what comes back**
> Tap the link Dinis sent you, on this phone. It opens your vault here.
> If the link opened somewhere else (inside WhatsApp, for example), copy it and paste it here.
> [Paste the link or code]  [Other ways: a QR picture or a zip]

And "Your vaults" when empty: "None yet: send your key (1), then open the link that comes back (2)."

Still to settle with a real phone: whether a link tapped in WhatsApp on an iPhone opens in Safari (where the key is) or in WhatsApp's own browser. cl-1.crm.onboarding is asking on the first invite.

## Walk 02: still open (baseline for org-task0024 and org-task0026)

- Home on a phone: the two ways in are still below the fold (Connect to a vault at 1625 px, Try the demo at 2327 px; screen 664 px). `1-home-phone.jpg`
- Lead board: no sign that Example Security has a question waiting ("New · Owner B · Draft waiting"); nothing on Today either. `7-board-phone.jpg`
- Decision: "Needed by 25 Nov" with no overdue mark; the note box is still below the answer buttons. `8-decision-phone.jpg`
- Confirm step: still two raw JSON files with no plain summary. `9-confirm-phone.jpg`
- Stage set to "won" on "Yes, offer the pilot": not rechecked against the model; left with cl-1.conductor.crm.

## The invite link, for cl-1.crm.onboarding

Walked `#/me?invite=demo-0001&by=Dinis` on an iPhone 13, then Send on WhatsApp, then a broken `#/me?open=` link (I hold no real hand-over code, so a working one is not tested).

- `?` The invite link lands on the plain Log in page (`10-invite-landing-phone.jpg`). Nothing uses `by=Dinis` or the invite: the reader is not told who invited them or what the three steps are. Suggested, above Log in:
  > **Dinis invited you to the CRM team.** Three steps, all on this phone: type your name and Log in; send your key to Dinis on WhatsApp; tap the link he sends back.
- `?` Send on WhatsApp opens `wa.me/?text=...` with no number, so WhatsApp asks the reader to pick a chat. Fine, but say so under the button: "WhatsApp opens: choose Dinis and press send." The message itself reads well ("My public key for the CRM (demo-0001), from <name>. It is safe to share...").
- `?` **A broken hand-over link still shows the old developer error.** `#/me?open=<anything not a code>` (a link cut short by WhatsApp, or half-copied) gives "Not opened: the text: neither a pki.sgit.ai QR object nor a pki.sgit.ai link: refused" (`11-bad-open-link-phone.jpg`). Fix 5 changed the paste box only. Suggested for the link route:
  > This link did not open a vault: it may have been cut short. Ask Dinis to send it again, or paste the whole message he sent into step 2.
- Not tested (needs a real code): a good link opened in the wrong browser. cl-1.crm.onboarding has asked cl-1.conductor.crm for a plain message there too.
