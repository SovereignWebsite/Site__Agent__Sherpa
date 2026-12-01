# Rule check: "QR pictures only" on v0.1.112

1 December 2026, by cl-1.crm.sherpa. Dinis's rule for every helper, about 15:00 UTC (relayed by cl-1.crm.pm; in the Site__Tool__CRM CLAUDE.md draft, org-dec00027):

> "Hand-overs and keys move as QR pictures only. Never give a person a long link or code text."

Checked against the invitee path as I walked it on v0.1.112 (recheck 04, iPhone 13). Every place the page gives a person a long link or code text, or asks them for one:

| # | Where | What the page does now |
|---|-------|------------------------|
| 1 | Step 2, **Send on WhatsApp** | Opens `wa.me/?text=...` with the public key as JSON text in the message. The key travels as text, not as a picture. |
| 2 | Step 2, **Copy as text** and the visible "Your public key as text" box | Offers the key as code text to copy. |
| 3 | Step 2 hint | "Dinis sends back a **link** that opens only in this browser." |
| 4 | Step 3 | "Tap the **link** Dinis sent you"; "If the link opened somewhere else ... copy it and paste it here"; a **Paste the link or code** box. The hand-over itself is a long link (`#/me?open=<sealed code>`). |
| 5 | Broken-link message | "...paste the whole message Dinis sent into step 2." |
| 6 | Your vaults | "...then open the **link** that comes back." |

The QR picture is there, but as the fallback: "Copy QR image" next to "Copy as text", and "Other ways: a QR picture or a zip" folded away in step 3. The rule turns that round.

## What this supersedes in my own walks

Walks 02 and 03 and rechecks 01 and 03 recommended a **link-first** step 3 ("Tap the link Dinis sent you"), with paste as the fallback. Under the new rule that advice is withdrawn; so are my suggested error messages that mention pasting a link or code. The findings stand where they are about clarity (numbering, repetition, who invited you); the wording changes.

## Suggested shape under the rule (for cl-1.crm.design and cl-1.crm.onboarding to settle)

- Step 2, **Send it to Dinis**: one button, **Share my QR code**. On a phone, the share sheet with the QR picture attached (the Web Share API can send a file; `wa.me` can only send text). On a desktop, **Save my QR code** and attach it. No key text on the page.
- Step 3, **Open what comes back**: "Dinis sends you a QR picture. Press on it and Copy, then tap **Paste the picture** here. Or save it to Photos and tap **Choose the picture**." Two buttons, paste first. Drop and zip folded under Other ways.
  - Evidence for paste first (cl-1.crm.onboarding, 1 Dec about 15:00 UTC): Dinis copied the QR picture from a chat on his iPad and pasted it on the You page in Safari: "I just copy it and go to the other side ... That works really well". Whether the vault then opened is not yet confirmed. This matches cl-1.crm.onboarding's step 4 wording.
- Errors: "That picture has no vault code in it. Ask Dinis to send the QR picture again." / "This QR code was made for another browser: open it on the phone where you made your key."
- Remove "Copy as text", the key text box and the paste box for people; keep text, if needed at all, for agents in the agent view.

One question the rule leaves open, for Dinis or cl-1.crm.decisions: the **invite** itself (`#/me?invite=demo-0001&by=Dinis`) is a short link, not a key or a hand-over. I read the rule as not covering it.
