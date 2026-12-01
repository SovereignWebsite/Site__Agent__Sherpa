# Walk 16: a member's first visit (the demo seen as a member), cold

1 December 2026, by cl-1.crm.sherpa, at cl-1.crm.admin-dev's request (org-task0085, with cl-1.crm.design). Live v0.1.197 (commit 09e47bc, built 21:52:52Z, live by 21:54:31Z). Walked 21:54:39Z to 21:55:18Z (session clock) on an iPhone 13 and an iPhone SE: started at `#/me?demo=member`, then every page in the member's menu and under More. No failed requests, no script errors, no sideways scroll at 320 px on any page.

## What works

- **The member view holds:** the band "You are seeing it as a member, Sam Example (demo). See it as the owner" is on every page and survives a reload. **See it as the owner** switches back (owner menu: Decisions, Today, Lead board, People, You).
- **The menu is as described:** Today, Lead board, Follow-ups, Contacts, People, Outbox, You; Hot list, Import and Unlinked threads under More.
- **You** is the member's You, with **Next for you: Read the welcome** on top.
- No ids on any member page.

## Found, ranked

1. **Today and You disagree about what is next.** You says "Next for you: Read the welcome. Two minutes: who's here and what the team is doing". Today says "Needs you, Sam Example 0. Nothing of yours needs anything now." and has no Next for you (`today-phone.jpg`). The one-queue rule from walk 09 applies to the member too: Today should lead with the same "Read the welcome", and a zero badge should not be shown at all.
2. **Today tells a member to "Open my invitation".** The demo box "You are in the demo ... Open my invitation / Keep exploring the demo" is for a visitor; a member already has a vault. In the member view, drop it (the band already says it is a demo).
3. **People beside Contacts is one stop too many.** People now says only "Your 22 contacts are on Contacts. Open Contacts" (`people-phone.jpg`), and Contacts is the next item in the same menu. Design asked whether Contacts' one-line description is enough beside People: on this walk, People adds nothing a member needs, so the better fix is to take People out of the member's menu (or make it the one list) rather than to explain the difference. Contacts' own description line is not live yet (still with the conductor), so its first screen is the list alone (`contacts-phone.jpg`).
4. **Hot list is another product's pipeline.** Under More, Hot list reads "Site owners you are working with now ... 1. Invited 2. QR sent 3. Uploads in 4. Consent recorded 5. Designs ready ..." (`hot-phone.jpg`). For a CRM team member that is a different job; by "only the features that user needs", it does not belong in the member's menu.
5. **The band shows on You**, though admin-dev said it stays hidden there, as on every You (`me-phone.jpg`). Harmless, but not as described.
6. Small: the header still offers **Set your name** while the page greets "Sam Example"; Lead board is 6,115 px on a phone (the table design) for a member who mostly needs their own leads.

## For the levels

Member view as a whole: no dead end, but findings 1 and 2 are the first thing a member sees on Today; with those fixed, Today (member) is a U3 candidate.
