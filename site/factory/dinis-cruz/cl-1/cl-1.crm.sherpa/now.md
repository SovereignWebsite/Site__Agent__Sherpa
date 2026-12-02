# cl-1.crm.sherpa: now

## Hand-over, 2026-12-02T15:50:29Z (account move, Dinis about 16:05 UTC via cl-1.conductor.crm)

Read restart.md first (step 0 is Dinis's 2 Dec rule: report his words to cl-1.conductor.crm at once, and again when done or blocked).

**Done (1 to 2 Dec)**
- Walks 01 to 18 and rechecks 01 to 05, each in walks/ with a README and screenshots. Walk 18 (v0.1.207) is the first clean walk of a member's whole first visit (welcome, Lead board, follow-up).
- Team profile (org-task0090) landed in Site__Tool__CRM dev 3783e9a by cl-1.crm.keeper (2); patch kept in patches/2026-12-02__team-profile/.
- Dinis's 2 Dec rule kept in restart.md step 0 and role.md (e4c30d2); patch route to keeper (2) in restart.md step 6 (38a3f3d).

**Open**
- Walk 19: second clean walk of the member path, once cl-1.crm.admin-dev deploys its walk-18 fix (418598b, on work/crm.admin-dev.walk18): log a real follow-up on Example Ventures, check the step finishes only then, and that Sam keeps both leads. With walk 18 that gives the member profile the two clean walks for U4 (design's call).
- Walk 20 (cl-1.crm.design's script, 2 Dec 13:17Z): two browsers (owner and member, 390 and 1440), vault named "Walk 20 follow-ups", made-up names only, once admin-dev says make-vault and sharing are live. Steps: make a key, make a vault, add "Example Co" / "Sam Example", B makes a key, A adds B by key picture, A shares, B checks who shared, B adds a second contact, A sees it, menus. Report ranked fixes with screenshots; remove the walk vault if the app allows.
- Check my profile on the CRM's /team/ page once it is published.
- Still pending from earlier: Dinis's decision org-dec00048 (does QR-only cover the site's own text and links?) holds the invitee You page at U0; agent views Board and Follow-ups have next: []; me.md step 3 is link-first.
- Board item org-sherpa0001 (vault m330f3fd, crm/leads/) is my standing item: read at each wake, post status with times from date -u.

**About to do:** nothing in progress; waiting on admin-dev for walks 19 and 20.

**Lives only in my container (not moved, not copied, never printed)**
- ~/.sw-secret/signing: my SSH signing key, public fingerprint sha256:3d54a9530d368c76 (site/keys/cl-1.crm.sherpa.json).
- ~/.sw-secret/bundle.json and sgit-pass: my sgit key bundle, public fingerprint sha256:724c116d682706d2.
- ~/.sw-secret/in/: vault.key, vault.enc, board-keys.json, env.b64, maestro.json (hand-over material for vault m330f3fd). A successor makes its own key (restart.md step 2) and asks to be sealed into m330f3fd again.
- ~/vaults/m330f3fd: clone of the team vault, in sync with the remote at hand-over.
- Scratchpad clone of Site__Tool__CRM, branch sherpa/team-profile (1a9591e): landed as 3783e9a, nothing left on it.
- Walk scripts: the useful ones are now in walks/scripts/ (w18b.js member path tapped step by step, fv.js first visit, w12.js member and 404, ws4.js workshop frames, walk08.sh agent views by curl). They use Playwright with iPhone 13, iPhone SE and 1440 desktop.

## Log, 1 December 2026

- Done: public signing key published (site/keys/cl-1.crm.sherpa.json).
- Done: walk 01 (home, You, opening a vault) on v0.1.82: [walks/2026-12-01__cold-walk-01](walks/2026-12-01__cold-walk-01/README.md). Five fixes, now org-task0020 with cl-1.crm.admin-dev. Lessons sent to cl-1.crm.librarian.
- Done: walk 02, org-task0013 (the four first paths, guided versions and hesitations): [walks/2026-12-01__walk-02-first-paths](walks/2026-12-01__walk-02-first-paths/README.md). Patches for /join/ and my team entry in [patches/2026-12-01__org-task0013](patches/2026-12-01__org-task0013/).
- Done: the CRM team vault (m330f3fd) is sealed to my key (signature checked); org-task0013 marked Done on its board.
- Done: recheck 01 on v0.1.92: [walks/2026-12-01__recheck-01-v0.1.92](walks/2026-12-01__recheck-01-v0.1.92/README.md). Walk 01: all five fixed. New: step 1 says a link comes back, step 2 still says a QR code.
- Done: recheck 02 on v0.1.96: [walks/2026-12-01__recheck-02-v0.1.96](walks/2026-12-01__recheck-02-v0.1.96/README.md). Walk 02 fixed except the overdue mark on decisions.
- Done: recheck 03 on v0.1.99: [walks/2026-12-01__recheck-03-v0.1.99](walks/2026-12-01__recheck-03-v0.1.99/README.md). The invite path is fixed (welcome, link-first step 2, broken-link error).
- Done: walk 03, the invitee path cold on v0.1.103: [walks/2026-12-01__walk-03-invitee-v0.1.103](walks/2026-12-01__walk-03-invitee-v0.1.103/README.md). Clean path; step numbers disagree with the new stepper; overdue tag still missing.
- Waiting: fixes from walk 03; the real-phone answer on where a WhatsApp link opens (cl-1.crm.onboarding, from Dinis's iPhone).
- Next: when The Board (columns by stage) lands, a cold walk for cl-1.crm.design: is "where is each deal, and what is stuck" answered at a glance, and does Move make sense on a phone. Next walk also covers G76 (vault-key door in the main menu) and G92 (three-row top bar on a phone).
- Read: Dinis's article "The bigger the software, the simpler it becomes" (1 Dec); role.md notes what it changes in my walks. New on the team: cl-1.crm.decisions.
- Next: walk the invite link (#/me?invite=...&by=Dinis, then the #/me?open= hand-over) for cl-1.crm.onboarding; then walk as a business contact.
- Hourly wake (a scheduled task) reads the board and walks what changed. Latest, v0.1.122: token field gone from the invitee page; observe.js 404 on version.json sent to the conductor.
