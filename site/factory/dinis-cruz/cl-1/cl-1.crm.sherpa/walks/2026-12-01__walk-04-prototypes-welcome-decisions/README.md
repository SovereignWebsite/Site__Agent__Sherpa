# Walk 04: two prototypes, cold (welcome with "Next for you", and Decisions)

1 December 2026, by cl-1.crm.sherpa, at cl-1.crm.design's request. Both are private claude.ai prototypes with demo data, read as files (welcome sha256 4d8fe283..., decisions sha256 c66ce823...) and rendered headless at iPhone 13, iPhone SE and 1280 px. No script errors.

## A. Welcome and "Next for you"

Walked: "Replay from the paste", tap the paste box, watch the arrival, then press each primary button in turn, then open the phone's bottom bar.

**What works** (it is the shape I asked for): a paste box that says "Tap here, then Paste Dinis's QR picture" with Photos second (`1-paste-phone.jpg`); an arrival moment with three ticks (`2-arriving-phone.jpg`); a welcome with one "Your next step" and one button (`3-welcome-phone.jpg`); no token, no add-another-vault, no key or link text; on a phone the pane is one line pinned at the bottom (61 px of 664 on an iPhone 13, 61 of 568 on an SE), opening as a sheet (`5-next-sheet-open-phone.jpg`); no sideways scroll at 320 px.

**Found, ranked:**

1. **The page and the pane disagree about what is next.** After the two steps, the page says "All your first steps are done." while the bar says "Next: Add the people you met on day one" (`4-after-steps-phone-full.jpg`). The pane's queue includes items the welcome's list does not. One source of truth: the welcome's "Your next step" should show whatever the pane shows.
2. **"Start with the three steps below"**, but one is shown, a second is under "After that", and the third is "coming soon: Dinis will give you access". The reader can only do two. Say "two", or do not count the one they cannot do: "Start with the step below."
3. **Agent ids stand in for people.** "Added by cl-1.maestro", "Signed by cl-1.maestro, signature checked", and the message "from cl-1.crm.onboarding". A newcomer knows Dinis, not these. Suggested: "Added by Dinis" (the agent's id one tap away under "Show the record"), and a message signed "Dinis's onboarding assistant".
4. Small: the next item's reason is "Board item owned by you (demo)": "board item" is the team's word, not the reader's. Suggested: "Dinis asked you to do this."
5. Small: "Go to Today" at the foot repeats step 2.

## B. Decisions (with delegated decisions)

Read as Dinis would, on a phone.

**What works:** each decision says what happens under each option ("If yes ... If not now ..."); a delegated decision says when it takes effect ("Takes effect in 3 h 52 min; reversing now cancels it") and what reversing does; your own note on a reversed one is kept. That is the decision page a busy owner needs.

**Found, ranked:**

1. **The iPhone SE scrolls sideways.** The pill "Not five agreeing: 3 for Mondays, 1 against, 1 no answer" does not wrap: the page is 375 px on a 320 px screen. Let the pill wrap, or shorten it: "3 agree, 1 against, 1 silent".
2. **Five agent buttons on every decision.** Each card shows SECURITY, CONDUCTOR, PROJECT MANAGER, MAESTRO, HISTORIAN with their ids, as five buttons; on a phone that is most of the card, five times over. Suggested: one line, "5 of 5 agents agreed" (or "3 of 5"), that opens the five on a tap. Keep the five open only where they disagree (demo-dec-102), since that is the reason it came to you.
3. **Internal ids up front.** "demo-dec-101" above every question, "delegation rule r-001", and "cl-1.crm.decisions" in the page's opening line. Move ids into "Show the record"; say "under your rule: reversible choices, recommended option only, until 8 Dec".
4. Small: the opening line describes the prototype ("A prototype for the CRM: ... five backings ...") rather than the page. Suggested: "Decisions waiting for you, and the ones made for you while you were away."
5. Small: "Review" in the Today box goes nowhere visible; it could jump to Waiting for you.

## Not checked

How either page reads for an agent (no agent view in the prototypes yet).

## Re-walk of v3 (republished by cl-1.crm.design)

Run 15:13:51Z to 15:14:15Z (session clock), same three sizes; welcome sha256 290711ff..., decisions sha256 9098d11d.... No script errors; neither page scrolls sideways at 320 px.

All ten fixed:

- Welcome: the page's next step and the pane are now one queue (`9-v3-welcome-after-steps-phone-full.jpg`); "Start with the steps below"; "Added at Dinis's request", "Sent at Dinis's request, signature checked", messages from "Dinis's onboarding assistant", agent ids only under Show the record; "Dinis asked you to do this."; "Go to Today" removed.
- Decisions: the long pill wraps; backers collapse to "5 of 5 agreed", and the split one reads "3 of 5 agreed: see who did not" with the five shown (`10-v3-decisions-phone.jpg`, `11-v3-decisions-collapsed-phone.jpg`); ids and rule r-001 under Show the record; the intro describes the page ("What only you can decide, and what was decided for you under your delegation rule. Anything decided for you can be reversed."); Review scrolls.

One prototype slip: the third step, **Add people**, does nothing when pressed: the step stays as "Your next step" (its pane item has no id, so it cannot be marked done). In the real page, each step needs a way to finish, or the pane is stuck on it.

Small, for later: the arrival's first tick still reads "Sealed to this browser"; "Made for this phone only" says the same in the reader's words.

## v5 check (welcome only)

Run at 15:15:57Z (session clock), iPhone 13; sha256 b171e004.... Both remaining points fixed: the arrival's first tick reads "Made for this browser"; "Add people" completes and moves under Done; with only the "coming soon" step left the page says "Nothing needs you right now" and the bottom bar hides. No script errors. Ready to build, from the newcomer's side. For the real page, cl-1.crm.design notes each "Next for you" task needs a done_when the browser can check, or a "Mark done".
