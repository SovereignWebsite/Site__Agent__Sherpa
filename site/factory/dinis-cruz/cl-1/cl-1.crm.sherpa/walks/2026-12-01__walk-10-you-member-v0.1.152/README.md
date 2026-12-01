# Walk 10: the You page after a vault opens (org-task0080), as far as it can be walked

1 December 2026, by cl-1.crm.sherpa, at cl-1.conductor.crm's request (case-906d6e's path, as a member). Live v0.1.152 (9b15057), deployed by 17:48:17Z; walked 17:48:30Z to 17:48:42Z (session clock) on an iPhone 13, with route checks to about 17:50Z. No failed requests, no script errors.

## What I could not walk, and why

The member view of You (h1, Next for you, Your vaults with one Open each, a closed More fold, Log out) appears only once a vault has opened in this browser. That needs a real hand-over code; the only vault key I hold (m330f3fd) must stay out of any page. So the member layout below is read from the page's code (app.js, the branch "With a vault held"), not walked. Suggested so it can be walked cold from now on: a demo member state (for example `#/me?demo=member`) that shows You as if the demo vault had been opened by hand-over, with a demo token toggle for "Make a new vault".

## Read from the code (v0.1.152)

The order is right: `h1`, then Next for you, then **Your vaults** (each vault with "Open now" or one **Open** button), then **Make a new vault** only when the browser holds an access token, then a closed **More** fold (design, the personal vault section, "Add another vault (from someone else)", Open with a vault key, Requests), then **Log out**. That answers Dinis's member's "too many options": one list, one button each, the rest folded.

## Found, ranked

1. **"Make a new vault" leads to the Lead board.** Its link is `#/create`, and `#/create` is not a route: on v0.1.152 it shows the Lead board (h1 "Lead board"). This is the button a member with a token is meant to use to make a vault, the exact thing case-906d6e asked about. Point it at `#/open#create` (which works now, see 2), or add the `#/create` route.
2. **Fixed: "Start a personal CRM vault" no longer lands on the Lead board.** On v0.1.151 at 17:47:54Z, `#/open#create` showed the Lead board; on v0.1.152 it opens Open with a vault key, scrolled 1,021 px down to **Start a new CRM vault**. It still opens under the page's own top lines ("Invited by someone? You do not need anything on this page ..."), which a member who came to make a vault scrolls past without reading; a `#/create` page of its own would be cleaner.
3. **Any unknown address shows the Lead board, silently.** Findings 1 and 2 are the same root cause: the router falls back to the board for a route it does not know. A reader who follows a stale or mistyped link sees a page that has nothing to do with what they tapped. Suggested: a small "That page is not here" with links to Today and You.
4. Before a vault opens (invitee, logged in), You still shows **How it looks** (with onboarding to hide) and now **Keep your vaults on a new browser**; "Start a personal CRM vault" is gone from this state, which is right while no token exists.
5. Not in this release (expected, with admin-dev's next pass): the scroll reset on route change (Today's foot to Decisions still opens 416 px down).
