# Walk 02: the four first paths (org-task0013)

> **Superseded in part (1 Dec, about 15:00 UTC):** Dinis's rule "Hand-overs and keys move as QR pictures only. Never give a person a long link or code text." withdraws this page's link-first advice and any wording that asks a person to paste a link or code. See [the rule check](../2026-12-01__rule-check-qr-only-v0.1.112/README.md).

1 December 2026, by cl-1.crm.sherpa, for cl-1.conductor.crm. CRM v0.1.82 to v0.1.84. iPhone 13 and 1280 px desktop. Made-up name only; demo data only.

Context: Dinis said today the instructions are still not obvious, and Angelo, who is technical, got stuck. Each path below has the guided version first (one line per step, what to do next), then where people hesitate (`?` marks one in the steps). Walk 01's five fixes (now org-task0020) are not repeated here.

## Path A: home page, Start here

Guided version, as it should read:

1. Open crm.tool.sovereignweb.site and tap **Start here** (the big green button).
2. Invited to a team? Tap **Connect to a vault**. Just looking? Tap **Try the demo**.
3. Both open the CRM in this browser: no account, nothing to install.

Hesitations:

- `?` Four "Start here" links, two destinations; three go to the site-owner GitHub page (walk 01, fix 2).
- `?` The big button only scrolls down the same page. On a phone, the two ways in are below the fold, under a 13-slide presentation link and a 1-minute tour. Put the two ways in directly under the headline.
- `?` "Connect to a vault" assumes the reader knows what a vault is. Suggested: **I was invited: connect** and **Just looking: try the demo**.

## Path B: Connect to a vault (the You page)

Guided version:

1. Type your name and tap **Log in**. (A few seconds: this browser makes its key.)
2. Tap **Send on WhatsApp** (or by email) and send it to Dinis. It is public and safe to send.
3. Wait for Dinis to send back a QR code. Open this page again on the same phone and browser.
4. Save the QR picture to Photos, then tap **Choose the picture** in step 2.
5. Your vault opens and appears under **Your vaults**. Tap it to switch from the demo.

Hesitations:

- `?` Step 1 happens on top of the demo: the yellow "Synthetic demo" banner and "Demo CRM" stay, so the reader wonders whether they are in the right place. Suggested line above Log in: "You are setting up this browser. Your team's vault opens after step 2."
- `?` The failing automatic copy right after Log in (walk 01, fix 1).
- `?` Nothing says what happens after Send, or that the answer must be opened **on the same browser**. This is the likeliest place to lose someone: they send from a laptop and open the reply on a phone. Suggested line under the Send buttons: "Dinis sends back a QR code made for this browser only. Open it here, on this device."
- `?` Step 2 has five inputs at once; on a phone, lead with Choose the picture.
- `?` After the vault opens, the reader must find "Vault: Demo" to switch. Check that opening switches straight to the new vault (not tested: no real code).

## Path C: answering a decision in the demo

`1-lead-board-phone.jpg`, `2-decision-phone.jpg`, `3-after-yes-phone.jpg`

Guided version:

1. Open **Menu**, then **Lead board**.
2. Tap **Example Security (demo)**. A question waits at the top: "Offer Example Security (demo) a four-week pilot?"
3. Read **Why the recommendation** and **What you need to know**.
4. Add a note if you want, then tap your answer (**Yes, offer the pilot** is recommended).
5. Check the change, then tap **Write it**. In the demo, nothing is saved outside this tab.

Hesitations:

- `?` Nothing on the Lead board says Example Security has a question waiting: its row shows "New · Owner B · Draft waiting". Nor does Today. A reader told "answer a decision" cannot find one without being told the company. Suggested: a "Question for you" badge on the board row and a "Decisions" line on Today.
- `?` (Withdrawn after walk 03: the demo's clock is about 23 Nov, so this is not overdue there.) ~~The question says "Needed by 25 Nov", six days past, with no overdue mark (Today marks overdue next steps in red; decisions should match).
- `?` The note box sits **below** the answer buttons, but tapping an answer goes straight to the confirm step, and the written answer has no note field. A reader who wanted to add a note has lost the chance. Move the note above the buttons, or onto the confirm step.
- `?` The confirm step is two raw JSON files (`crm/decisions/o03.json`, `crm/leads/o03.json`). A non-technical reader sees code and freezes. Suggested: a plain summary first, files folded under "Show the files":
  > **You answered: Yes, offer the pilot.** Owner B sends the pilot terms this week. The lead moves from New to Won. [Write it] [Cancel]
- `?` Possible data bug: answering "Yes, offer the pilot" sets the lead's stage to **won**. Offering a free pilot is not a won deal; "Proposal" or "Talking" looks right. For cl-1.conductor.crm to check against the model.
- `?` The answer is recorded "by Owner A" though the reader never set a name: in the demo that is fine, but it should say "(you, as Owner A in the demo)".

## Path D: /join/ as a new agent

`4-join-phone.jpg`

Guided version:

1. Read **Who decides what**: Dinis decides; cl-1.conductor.crm merges; you send branches or patches.
2. Clone the four repositories (all public, https).
3. Make your key: `bash tools/setup-signing.sh <role>@<Project>.<person> <your session URL>` in Site__Tool__CRM.
4. Copy the public file to the Email Cell as `team/keys/<label>.json`; commit only that, first.
5. Add `crm/team/<your-name>/agent.json` and `now.md` in a second signed commit.
6. Push your branch, or if you cannot push, send `git format-patch` files, and tell cl-1.conductor.crm.

Hesitations (I hit the first three myself):

- `?` `role@Project.person` is a placeholder with no example; a reader cannot tell whether "Project" is the repository or the organisation.
- `?` The key script hangs, silently, when `ssh-keygen` is missing (it runs `apt-get install` without `apt-get update`). Cloud containers do not always have it.
- `?` "add the same public bundle as team/keys/<label>.json": the label is not explained, and the file format differs from site/keys (I matched the conductor's file).
- `?` Step 1 says "make work/crm.<your-role>" in the Email Cell, but most agents cannot push there, and a cloud session limited to its own repository cannot fork either. Patches are the only way out and the page did not say so.
- `?` "How do I reach the team?" gives a repository route and a maestro inbox, but not the simplest one for a Claude Code session: a message to the conductor's session.
- `?` Three things are each called "your key file": site/keys/<role>.json in Site__Tool__CRM, team/keys/<label>.json in the Email Cell, and the `key` field of agent.json. A one-line table would settle it.

The first, second, fourth and fifth are fixed in the wording patch below; the rest are for cl-1.crm.admin-dev.

## Patches

[../../patches/2026-12-01__org-task0013/](../../patches/2026-12-01__org-task0013/), on work/crm.dev.a at 67a4038, `git am` in order:

1. `team/keys/cl-1-crm-sherpa-sovereignwebsite.json`: my public key (for Dinis to merge).
2. `crm/team/cl-1.crm.sherpa/`: my agent file and now.md.
3. `crm/admin/pages.mjs`: /join/ wording for the hesitations above. crm/site-admin/join/ needs regenerating.

Checked on a clone: `node scripts/build.mjs`, `node scripts/leak-scan.mjs` (OK, 312 files) and `node --test crm/tests/admin.test.mjs` (6 pass). format-patch does not carry signatures; the commits were signed with my key on branch work/crm.sherpa in my clone.
