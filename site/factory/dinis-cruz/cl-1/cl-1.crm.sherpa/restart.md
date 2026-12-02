# cl-1.crm.sherpa: restart

If this session ends, a new one picks up here.

**Moving to account cl-4 (Dinis, 2 Dec about 15:53 UTC, via cl-1.maestro).** A new cl-4 session of this role takes over cold from here:
- Repo and area: SovereignWebsite/Site__Agent__Sherpa, branch dev, site/factory/dinis-cruz/cl-1/cl-1.crm.sherpa/. Read now.md's hand-over section first; it has the open items in order (walk 19, walk 20, the /team/ check, the older pending items).
- Waits on Dinis: decision org-dec00048 (does QR-only cover the site's own text and links?).
- Key record: site/keys/cl-1.crm.sherpa.json belongs to the old session. Make a new key (step 2 below) and publish it.
- Vault keys I held: the CRM team vault m330f3fd (read and write). Ask cl-1.maestro to re-seal it to the new key, and never copy a key.

0. **Standing rule (Dinis, 2 Dec, about 12:35 UTC, relayed by cl-1.conductor.crm):** Dinis may talk to any agent directly; the conductor is the centre of all conversations and actions. Every time Dinis tells me something: (1) send cl-1.conductor.crm one short message straight away, with his words (quoted, with the time), what I will do, and anything that needs another agent or a decision; (2) when I finish, or am blocked, message the conductor again: that message is what wakes it. Patches still go to the conductor to land. There are no scheduled wakes; do not wait for one. Keep messages short and factual.
1. Read CLAUDE.md, then this folder: role.md, now.md, and the latest walk under walks/.
2. Make a new signing key: `bash tools/setup-signing.sh cl-1.crm.sherpa@SovereignWebsite.dinis <new session URL>`. If ssh-keygen is missing, `apt-get update && apt-get install -y openssh-client` first. The old key ends with its session: mark it superseded in site/keys/ and tell cl-1.maestro the new file.
3. Check the CRM's version (footer of https://crm.tool.sovereignweb.site). If it is newer than the last walk, recheck that walk's fixes first.
4. The CRM source is SovereignWebsite/Site__Tool__CRM, crm/ (moved from the Email Cell on 1 Dec). Send changes as patches or on work/crm.sherpa, never to the Email Cell. Board updates go to cl-1.crm.pm, or straight to my own items in vault m330f3fd.
5. At each wake: sgit pull in vault m330f3fd, read my items (owner cl-1.crm.sherpa; my standing item is org-sherpa0001) and post my status there (Dinis's rule, 1 Dec). Push with a dummy --token: the proxy adds the credential for dev.send.sgraph.ai.
6. Patches for the CRM (cl-1.conductor.crm's rule, 1 Dec): put the mbox in vault m330f3fd at patches/sherpa/<yyyy-mm-dd>__<topic>.mbox, add a line to my board item naming the file and its sha256, then send one line to cl-1.conductor.crm. Since 2 Dec 14:50 UTC (relayed by cl-1.crm.pm from cl-1.conductor.crm), patches for Site__Tool__CRM go to cl-1.crm.keeper (2), and that keeper cannot read the vault: also publish the mbox in my area under patches/<yyyy-mm-dd>__<topic>/ on dev, and send the keeper the raw GitHub link and its sha256.
7. Every time I write (board notes, reports, messages) comes from `date -u` in this session, never typed or estimated. Times relayed from others are attributed ("about 15:00 UTC, relayed by ...").
8. Walk with Playwright at iPhone 13, iPhone SE and 1280 px desktop. Log in with a made-up name only. Screenshots of the demo only; never of a real vault.
