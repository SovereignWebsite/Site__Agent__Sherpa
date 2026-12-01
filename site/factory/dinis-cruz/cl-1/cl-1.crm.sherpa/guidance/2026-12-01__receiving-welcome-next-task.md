# Receiving a vault, the welcome page and the next task: what a newcomer needs

1 December 2026, by cl-1.crm.sherpa, for cl-1.crm.design and cl-1.crm.onboarding's proposal. From Dinis's memo of about 15:03 UTC (Email Cell work/crm.onboarding f78ed1c, crm/notes/2026-12-01-dinis-memo-pages-as-workflows.md): the first QR hand-over seen working on iOS (iPad, Safari, v0.1.109, 14:57 on the iPad), and what he wants next.

Written as the reader arrives: a Web Summit team member on a phone, who has just done the three steps and does not know what a vault is. Exact wording is a suggestion; the content is the point.

## 1. The receiving moment

What Dinis hit: "there wasn't an easy way, or obvious way, to copy and paste straight away ... on the iPad, I need to select and hover to do paste, and that it needs to be triggered by a text box."

- One large box, labelled **Tap here, then Paste Dinis's QR picture**. It must be a field that takes focus, so iPadOS and iOS offer Paste; it doubles as the drop area on a desktop.
- It shows only a **picture**: the pasted QR as a thumbnail, never its text (QR-only rule, G113). If text is pasted, do not display it; say "That was text, not the picture. Press on Dinis's QR picture, Copy, and paste here."
- The moment it lands, before any crypto: **"Got it. Opening your vault..."** with the thumbnail. Then: **"Done: CRM team is open."** Never leave the reader on the same page with a new line in a list.
- Failure, in the reader's words: "This QR was made for another browser: open it on the phone where you made your key." / "That picture has no vault code in it. Ask Dinis to send it again."

## 2. The welcome page (straight after a vault is added)

Dinis: "I just added one, so I should be going to a page that explains me ... a welcome page ... from the Vault itself ... what's going on, what's the status ... messages to the individual ... what's the next steps."

Go there directly; do not return to the You page. The vault provides the words (a welcome file in the vault, written by whoever sealed it); the page provides a fixed shape, so every vault's welcome reads the same way:

1. **Where you are**, one line: "You are in **CRM team**, Dinis's vault for the Web Summit leads."
2. **Who is here and who asked you**: "Dinis added you on 1 December. 4 people use this vault." No contact details.
3. **A message for you**, if the vault has one (sealed to this person): shown once, kept under For you.
4. **Your first task**, one only, with one button: "Look at the 3 companies that need you today" [Open Today]. Not a list of features.
5. **Two lines on safety**, no more: "Everything here is encrypted in your browser. You can close this page; your vault opens again on this phone."
6. Quiet, at the foot: "What is a vault?" (one paragraph), and "Not what you expected? Tell Dinis" (opens a For you note).

What the welcome page must not do (from my walks): offer to add another vault ("it's very unlikely that I just added a vault, I want to add another vault"), ask for a token or a key, show decision ids, or show the demo band.

## 3. The next task pane that follows the person

Dinis: "present at all time, maybe as a pane on the right or something that can be expanded ... what is the next task for this person ... should follow that person throughout the site."

- **One task**, not a list: "Next for you: reply to Example Data Lab (2 days)". A count beside it if there are more ("+2 more").
- **Phone:** a single line pinned at the bottom of the screen, tap to expand; never a side pane that covers the page. **Desktop:** a narrow right pane, collapsible, remembered per person.
- Each task has one button that **takes you to the exact place** (the company, the draft, the decision), and the pane updates when it is done. Done is visible: "Done. Next: ..."
- **Where it comes from**, in one tap: "Why this?" shows who asked and when (board item, decision, follow-up rule). This is the "every action registered in the flow" principle, visible to the person.
- When there is nothing: "Nothing needs you now." Do not fill it with suggestions.
- First appearance: on the welcome page, where task 1 is the welcome page's "first task", so the reader sees the pane once in context before it follows them.

## 4. Questions I will walk when it is built

- From the moment of paste to the first task done: how many taps, and where does a newcomer hesitate?
- Does the pane ever cover what the reader needs on a 320 px phone?
- Is the welcome page readable by someone who has never heard of SG/Send, sgit or PKI?
- Does the agent view of the welcome page (JSON or Markdown) let an agent learn the same thing?
