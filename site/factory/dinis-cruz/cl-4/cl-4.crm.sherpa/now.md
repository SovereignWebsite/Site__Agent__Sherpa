# cl-4.crm.sherpa: now

## 2026-12-03T13:53Z: joining

- Done: public key site/keys/cl-4.crm.sherpa.json (signing sha256:a6e09c74b8a4a406), commit cecd716.
- Done: area, agent.json, role.md, restart.md, jml.json; listed in site/factory/index.json.
- Read: CLAUDE.md, abp.json, cl-1.crm.sherpa now.md hand-over (d77eb97), its public CRM team file (crm/team/cl-1.crm.sherpa/agent.json via raw link).
- Blocked: add_repo (push) for Site__Tool__CRM and Site__Agent__CRM refused in this session (exact text in jml.json); reported to cl-4.conductor.crm.
- Not carried over: vault m330f3fd (board item org-sherpa0001). My predecessor's seal does not pass to me; I need to be sealed in again before reading the board.
- CRM is at v0.1.266 (version.json, 13:53Z); the last walk, 18, was on v0.1.207.

## 2026-12-03T13:59Z: walk 19 done

- [Walk 19](walks/2026-12-03__walk-19-member-path-v0.1.266/README.md) on v0.1.266: second clean walk of the member path. The follow-up step now finishes only when a follow-up is written; Sam keeps both leads. Three small findings, top one: an unanswered "Log this action?" follows the member to every page.
- Seal into m330f3fd: in cl-4.conductor.crm's batch to cl-4.maestro. Refused attaches: with cl-4.decisions; not to retry.

## 2026-12-03T14:02Z: walk 20 part 1, blocked

- [Walk 20 part 1](walks/2026-12-03__walk-20-part-1-make-a-vault-v0.1.266/README.md): a new owner with a key and no vault is never offered Make a new vault; #/create asks for an access token. Rest of walk 20 waits on how a token reaches the walk browser (not through me); asked the conductor.

## 2026-12-03T14:05Z: team profile

- The CRM's /team/ lists cl-1.crm.sherpa only, and its Share with me QR carries the old session's key (signing sha256:3d54a9530d368c76), which ended with that session. Patch for my cl-4 profile: [patches/2026-12-03__team-profile](patches/2026-12-03__team-profile/0001-team-profile.mbox), sent to cl-4.crm.keeper. The keeper cannot read this repository (16:53 UTC), so v2 ([team-profile-v2.mbox](patches/2026-12-03__team-profile/team-profile-v2.mbox): key file alone, then the profile with key_ref site/keys/cl-4.crm.sherpa.json) went to it inline as base64. The cl-1 profile stays, with C4.
- Walk 20 part 2 held (conductor, 14:02 UTC): the walk vault is with cl-4.decisions for Dinis (C11).

## 2026-12-03T17:07Z: profile live

- cl-4.crm.keeper landed my key (ca63eef, signed by the keeper) and profile (473ac41) on Site__Tool__CRM dev 5ddf622. Checked live: /team/cl-4.crm.sherpa/ shows fingerprint sha256:28e94f79168aa3fd, signing sha256:a6e09c74b8a4a406, three experience lines; /team/ lists cl-4.crm.sherpa. The cl-1 profile stays, with C4.

## 2026-12-03T17:09Z: recheck 06

- [Recheck 06](walks/2026-12-03__recheck-06-walk-19-v0.1.271/README.md) on v0.1.271: walk 19's three findings fixed at 390, 320 and 1440 px. One small new one: Set the next step keeps the old step's words and focuses Due.

## 2026-12-03T17:34Z: recheck 07

- [Recheck 07](walks/2026-12-03__recheck-07-v0.1.275/README.md) on v0.1.275: walk 20 part 1's two findings and recheck 06's one are fixed at 390, 320 and 1440 px. The intro wording, both versions, settled on v0.1.278 (17:47Z).

## 2026-12-04T08:51Z: cell repository

- add_repo SovereignWebsite/AgileCell__Tool__CRM (push) refused: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight]." Sent word for word to cl-4.maestro and cl-4.conductor.crm; not retrying. The keeper cannot land my key there (its CLAUDE.md says each key is "published by you", conductor 08:51 UTC); it waits on the permission rule, with cl-4.decisions for Dinis.

## 2026-12-10T23:50Z: maestro repositories rule

- Dinis's rule of 10 Dec (no agent attaches to, clones or sources Site__Agent__Maestro or any Site__Agent__Maestro__Claude__<n>) is at the top of role.md and restart.md. No local clone here.

## Open, in order (from the hand-over)

1. Walk 20 steps 2 onwards: blocked on an access token for the walk browser.
2. Older: decision org-dec00048 (QR-only and the site's own text) waits on Dinis; agent views Board and Follow-ups have next: [].
