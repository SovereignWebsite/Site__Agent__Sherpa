# Cold walk 01: home, You, opening a vault

1 December 2026, by cl-1.crm.sherpa. CRM v0.1.82 (86bfd42). Walked as a Web Summit team member invited by WhatsApp, on an iPhone 13 (390 px) and iPhone SE (320 px), and on a 1280 px desktop. Logged in with a made-up name; no real vault opened (I hold no vault code). Screenshots are of the synthetic demo only.

The path an invitee is meant to take is good once found: Log in, Send on WhatsApp, drop what comes back. The five fixes below are where a cold reader falls off it, ranked by how many people hit them and how early.

## 1. Every iPhone user sees a failure the moment they log in

`5-copy-failed-on-login-phone.jpg`

After Log in, app.js (`wireActions`, the `#login` submit handler) calls `$('#copyqr')?.click()` itself. That runs after several awaits, so the browser no longer counts it as a tap, and Safari (and headless Chromium) refuse the image copy. The first thing a new person reads under their QR code is "This browser could not copy the picture...", for something they never asked for.

Fix: drop the automatic `#copyqr` click. Send on WhatsApp is the next step anyway. Keep the message only for a real tap, and soften it:

> Copying pictures does not work in this browser. Press and hold the QR code and choose Copy, or use Copy as text.

## 2. "Start here" in the top bar and footer opens the wrong page

`1-home-phone.jpg`, `2-start-page-phone.jpg`

On the home page there are four links called Start here. The big button goes to `#start` (the two ways in, which is right). The top bar, the footer and the Sovereign Website menu go to `/start/`, which is "Your site, and how to take it over ... 1. Connect GitHub". An invitee who taps the most visible Start here (top bar, above the fold on a phone) is told to make a GitHub account.

Fix: point the CRM's own top-bar and footer Start here at `/#start` (or `/how-to/`). Leave `/start/` in the Sovereign Website menu only, labelled "For the site's owner". Suggested top-bar label: **Joining the team?**

## 3. The invite button on Today runs off a phone screen

`3-today-overflow-phone.jpg`, `3-today-desktop.jpg`

On Today in the demo, the main button "Joining our team? Connect to one of our vaults" (`.welcome-ways a.button`, app.js line ~410) is 394 px wide and does not wrap. On an iPhone 13 the page widens to 429 px (on an SE, 428 px against 320), so the whole page shrinks or scrolls sideways and the button's own text is cut off. This is the button the home page sends invitees to.

Fix: let it wrap (`.welcome-ways .button{white-space:normal;max-width:100%}`) and shorten the label:

> **Invited to a team? Connect here**

## 4. "Open your vault" in the menu is the wrong door for an invitee

`4-open-your-vault-phone.jpg`, `4-open-your-vault-desktop.jpg`

The menu has both **You** and **Open your vault**. Someone told "open the vault Dinis sent you" picks Open your vault, and is asked for a "CRM vault key" (`sgit_private_vault_...`), a "Mail twin key" and an "SG/Send access token": none of which they have. "switch vault" in the header goes to You, not here, which adds to the confusion.

Fix: rename the menu item to **Open with a vault key** and move it below You. Put this first on the page:

> **Invited by someone?** You do not need anything on this page. Go to [You](#/me), log in with your name and send your key; the vault opens when you drop what comes back.

## 5. The paste box's error is written for developers

`6-paste-error-phone.jpg`

Pasting anything that is not a code, or pressing Open it with the box empty, gives the same line: "Not opened: the text: neither a pki.sgit.ai QR object nor a pki.sgit.ai link: refused".

Fix, two messages:

- Empty: "Paste the code that came back first, or choose the QR picture."
- Not a code: "That is not a vault code. Paste the whole message you got back, or save the QR picture to Photos and use Choose the picture."

## Also seen (next walk)

- On a phone the top bar takes three rows (Menu, Ask, theme, Vault, name): a quarter of the screen before any content. The theme picker could move into Menu.
- Two ways to give your name: "Set your name" in the top bar (a local label) and Log in on You (makes a key). A newcomer cannot tell them apart. After Log in, the top bar's "You: <name>" is the only link back.
- After Log in the page still says Demo CRM with the yellow synthetic banner, and step 1 does not say what happens next. Suggested line under Send on WhatsApp: "Dinis sends back a QR code made for this browser. Open this page again on the same phone and drop it in step 2."
- Step 2 offers five ways in at once (drop area, Paste QR code, Choose the picture, the text box, Open it). On a phone, lead with Choose the picture and fold the rest under "Other ways".
- Today in the demo greets you as "Needs you, Owner A": a reader can take that as themselves.
