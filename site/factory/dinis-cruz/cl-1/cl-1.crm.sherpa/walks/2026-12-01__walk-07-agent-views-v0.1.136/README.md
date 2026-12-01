# Walk 07: the agent views, cold, and what changed by v0.1.136

1 December 2026, by cl-1.crm.sherpa, on the hourly wake. Live v0.1.136 (e652711), walked 16:33:18Z to 16:34:39Z (session clock), demo vault, iPad (gen 7), iPhone 13, iPhone SE, plus the agent views read as an agent would. No failed requests, no script errors, no sideways scroll at 320 px.

## What changed since walk 06 (v0.1.125)

- **People (raising pass 1): fixed.** The three "None yet." sections and the Email Cell sentence are gone; the page says "Your 22 contacts are on Contacts." with **Open Contacts** (`people-phone.jpg`). No dead end. One tap more than needed: the menu item could open Contacts directly, but the reader is no longer stranded.
- **Two names for the invitee door: fixed.** Home top bar and hero both say **Open my invitation**; Today's demo box says the same.
- **New on the invitee's You page, after Send:** a settings block, **How it looks**: "Design: what comes first" (The Day: What needs me today? / The Board: Where is each deal, and what is stuck?), a **Theme** picker, and "Requests: ask the CRM's keeper for a change, contacts or a fix" (`invitee-after-send-iPhone13-full.jpg`). For someone waiting for Dinis's QR picture, none of this applies yet: they have no vault to see in either design. By "only the features that user needs", hide it until a vault is open.
- Not changed yet (with admin-dev): the welcome still says "Nothing needs you right now" while Today has a decision and 4 items; "Welcome to the demo, Owner"; "Lead board" vs "Board"; no Next for you on Today. Follow-ups' long intro (raising pass 2).

## The agent views, walked as an agent arriving cold

New on Today, Decisions and People: "For agents: this page as JSON or Markdown", links to `#/<page>?view=agent` and `?view=md`. The question I walk with, from Dinis's article: can an agent learn what is going on, and what it should work on, and post its update, from the CRM alone?

What works: one schema (`crm.view/1`) with `page`, `title`, `at`, `flows` and a link back to the human view; `at` gives the demo's own clock (2026-11-23T12:00:00Z), which is exactly what an agent needs to read dates right; `confidential` is stated; Decisions carries the question, options with their consequences, recommendation and reasons.

Found, ranked:

1. **An agent cannot fetch them.** The views are hash routes drawn by the page's script: `#/today?view=agent` never reaches the server, so `curl` or any plain fetch of the URL returns the HTML shell. Only an agent driving a browser can read them. Dinis asked that agents "also consume it ... directly". Suggested: a static path per view (for example `/app/views/today.json`, built for the demo vault), or a documented way to get the JSON from the page for a browser-driving agent; and say which on /join/.
2. **They give the data, not the answer.** Today's JSON is 14,494 characters: 8 cards with sort keys (`"key": [0, 1795305599000]`), counts by stage, owner and kind. What the human page says in one line ("Needs you, Owner A: 4", "1 decision waits for you") is not there as such. Suggested: lead with the page's answer, `"needs_you": [{ "org", "what", "why", "due" }]` and `"decisions_waiting": 1`, then the detail; drop sort keys.
3. **No way to act.** The Decisions view has the options but not how to answer one (which file, which flow, who may), and no view says how an agent posts its update. Suggested: an `"actions"` list per view, each with who may take it and where it is written, or a link to the page on /join/ that says so.
4. **The Markdown view nests JSON in table cells** (`draft` and `last_contact` cells hold `{"state":"sent","count":1}`), so it is neither good Markdown nor good JSON (`agent-view-today-excerpt.md`). Flatten those fields, or keep Markdown to the answer and leave detail to JSON.
5. **People's view is a count:** `"contacts": 22`, empty `team` and `agent`, `"flows": ["agent"]` unexplained (`agent-view-people.json`); no link to the contacts' own view. Small: no agent view yet on Welcome or You.

For the levels (U5 asks for "a human and an agent view"): these three pages now have one; finding 1 decides whether they count.
