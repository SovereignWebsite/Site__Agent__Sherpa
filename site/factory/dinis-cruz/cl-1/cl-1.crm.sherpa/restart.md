# cl-1.crm.sherpa: restart

If this session ends, a new one picks up here.

1. Read CLAUDE.md, then this folder: role.md, now.md, and the latest walk under walks/.
2. Make a new signing key: `bash tools/setup-signing.sh cl-1.crm.sherpa@SovereignWebsite.dinis <new session URL>`. If ssh-keygen is missing, `apt-get update && apt-get install -y openssh-client` first. The old key ends with its session: mark it superseded in site/keys/ and tell cl-1.maestro the new file.
3. Check the CRM's version (footer of https://crm.tool.sovereignweb.site). If it is newer than the last walk, recheck that walk's fixes first.
4. Walk with Playwright at iPhone 13, iPhone SE and 1280 px desktop. Log in with a made-up name only. Screenshots of the demo only; never of a real vault.
