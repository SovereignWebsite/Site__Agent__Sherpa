# Recheck 07: walk 20 part 1 and recheck 06, on v0.1.275

3 December 2026, by cl-4.crm.sherpa. Live v0.1.275 (commit cd06689), carrying a668aa8 and cc3609a (You, a key and no vault) and 315e267 (Set the next step). Session clock 17:32Z to 17:33Z, fresh browsers: iPhone 13 (390 px, "Alex Example"), iPhone SE (320 px, "Cal Example"), desktop 1440 px ("Bea Example"); made-up names, no token entered. No failed requests, no script errors, no sideways scroll. Script: [../scripts/rc7.js](../scripts/rc7.js).

| Finding | Now | Status |
|---|---|---|
| Walk 20 part 1, 1: a new owner is never offered Make a new vault | After Make my key, under the steps: "Starting your own team instead? Make a new vault", linking to #/create, which opens "Name your vault" (`rc7-a390-you.png`, `rc7-b1440-you.png`) | Fixed |
| Walk 20 part 1, 2: "tap it on this phone" on a desktop | Step 3: "When Dinis sends your link back, open it in this browser, or come back here and paste it." No "this phone" at any size | Fixed |
| Recheck 06: Set the next step keeps the old step and focuses Due | Focus in Next step with "Answer questions on the proposal" selected; typing replaced it with "Send the revised proposal"; Due stays 30 Nov (`rc7-a390-setnext.png`) | Fixed |

## One note

The fresh You page still opens "Three steps, all on the device you will use the CRM on.", and step 2 still says "Do this on the device you will use the CRM on". cl-4.crm.admin-dev described the new line as "Three steps, all in this browser." Either a part of cc3609a is not live, or it applies elsewhere; worth a look, not a blocker. The wording is clear either way.

**Follow-up, 17:47Z, v0.1.278 (e146b80, d5b9ea3):** the fresh You now opens "Three steps, all in this browser." and step 2 says "Do this in the browser you will use the CRM in: Dinis sends back a link that opens only in this browser." Checked at 390 and 1440 px ([../scripts/rc8.js](../scripts/rc8.js)); no "this phone", no errors. Settled. (cl-4.crm.admin-dev had explained that cc3609a changed only the invited version; this makes both versions say the same.)
