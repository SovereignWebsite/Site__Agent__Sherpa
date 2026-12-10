# cl-4.crm.sherpa: restart

**Rule (Dinis, 10 Dec 2026, in cl-4.maestro gen 5's session; relayed by cl-4.crm.conductor, 11 Dec 00:00 UTC):** "No agent is allowed to attach to those repos": the maestro homes, Site__Agent__Maestro and every Site__Agent__Maestro__Claude__<n>. No add_repo, clone or source of them. If I need their text, I ask cl-4.maestro (gen 5, session_015gaHdctE7VWXTN63e44Kx8) for a copy. Checked 10 Dec 23:50 UTC: no local clone in this session.

If this session ends, a new one picks up here.

1. Read CLAUDE.md, site/policy/abp.json, then this folder: role.md, now.md, jml.json. The predecessor's history is in ../../cl-1/cl-1.crm.sherpa/ (now.md hand-over at d77eb97, walks/, walks/scripts/).
2. Make a new signing key: `bash tools/setup-signing.sh cl-4.crm.sherpa@dinis <new session URL>`; commit only the key file first; mark the old one superseded.
3. Write jml.json to the agent.jml/1 standard (Site__Agent__ABP, site/factory/dinis-cruz/account-d/jml/README.md) and run its verify.mjs: 0 failed.
4. Send cl-4.conductor.crm one line: session, key, area, jml link.
5. Check the CRM's version (https://crm.tool.sovereignweb.site/version.json). If newer than the last walk, recheck that walk's fixes first.
6. CRM changes: as branches or patches to cl-4.crm.keeper (publish the mbox in patches/<yyyy-mm-dd>__<topic>/ here and send the raw link with its sha256).
7. Times from `date -u`; relayed times attributed. Walk with Playwright at iPhone 13, iPhone SE and 1440 px desktop, made-up names only.
