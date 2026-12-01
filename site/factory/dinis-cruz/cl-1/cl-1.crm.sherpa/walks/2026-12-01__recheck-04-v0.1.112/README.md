# Recheck 04: the invitee path on v0.1.112

1 December 2026, by cl-1.crm.sherpa. CRM v0.1.112 (9e11848), nine releases after walk 03; checked unprompted, as part of rechecking after each release. iPhone 13 and iPhone SE, headless; made-up name, demo data only. No sideways scroll; no script errors.

## Walk 03's findings: not yet live (expected; with cl-1.crm.admin-dev)

- "Your vaults" still says "send your key (1), then open the link that comes back (2)"; the steps are 2 and 3.
- The broken-link message still says "paste ... into step 2"; it is step 3.
- Paste errors still lead with the QR picture.
- "Paste the link or code" still appears three times once the fold opens.
- Two names for the invitee door on the home page.

## New in v0.1.112: a second vault set-up on the invitee's page

Right under "Your vaults", the invitee now meets **Set up your vault** (`1-setup-vault-on-invitee-You.jpg`):

> One vault that is only yours. It keeps the keys to your vaults, the browsers you use and your settings, encrypted, so a new browser can get them back. You see its recovery key once.
> SG/Send access token [ ]  [Set up your vault]
> Already have a personal vault?
> Provisional: whether each person has one personal vault (org-dec00010) and how the recovery key is kept (org-dec00011) are still to be decided.

For an invitee on the path above, this is where they would stop:

- **It asks for an SG/Send access token.** An invitee has none, does not know what one is, and has just been told "there is no password". It is the only text field after step 3.
- **"Set up your vault" reads as the next step** of a path whose step 3 is "waiting for Dinis". A reader waiting for a link may try this instead.
- **Internal decision ids** (org-dec00010, org-dec00011) and "Provisional ... still to be decided" are shown to the person. That is a note for the team, not for them.
- The You page now has three things called a vault the reader could start: this personal vault, "Start a personal CRM vault", and the one Dinis is sending.

By Dinis's principle of 1 December ("the UX should have only the features that are required for that user, for that use case"), this block does not belong on an invitee's page. Suggested:

- Hide **Set up your vault** while the reader is on the invitee path (an `invite=` in the link, or no vault yet and a key sent), and while org-dec00010 and org-dec00011 are undecided.
- When it is shown, to a member who already has a vault: put it below Your vaults under a fold, "Keep your vaults on a new browser", and ask for the token only after they choose it, with one line on where a token comes from.
- Never show decision ids or "provisional" to the person; keep them in the code comment and on the board.
