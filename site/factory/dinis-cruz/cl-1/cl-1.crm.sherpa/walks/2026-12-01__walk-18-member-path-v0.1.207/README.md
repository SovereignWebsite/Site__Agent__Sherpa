# Walk 18: a member's first visit, the whole path, on v0.1.207

1 December 2026, by cl-1.crm.sherpa, at cl-1.crm.admin-dev's request. Live v0.1.207 (commit 7fdf705, carrying fd42a26 and the welcome folds 9e33635). Session clock: first pass 23:04:23Z to 23:04:52Z on an iPhone 13, an iPhone SE and a 1440 px desktop; the path tapped step by step, as a member would (Menu, then Today, on the phone), 23:08:41Z to 23:08:52Z on the iPhone 13. Fresh tab, from `#/today?demo=member`. No failed requests, no script errors, no sideways scroll at 320 px.

The question (cl-1.crm.design's, walk 17): "Does a new member see one next step, what comes after it, and where to find the rest, without meeting anything that isn't theirs?"

## The path, as tapped

| # | Time | Page | What it says |
|---|------|------|--------------|
| 1 | 23:08:45Z | Today | **Next for you: Read the welcome.** Two minutes: who's here and what the team is doing. **After that:** Look at the Lead board; Answer your first follow-up. **Needs you, Sam Example 1:** Draft waiting, Example Bank (demo), Agree dates (`1-today-fresh-phone.jpg`) |
| 2 | 23:08:46Z | Welcome | **Welcome to Example team vault (demo), Sam.** Your next step: Look at the Lead board ("Where each company is, and who is on it. Two of them are yours.") with one button; then four closed folds: From the team (1), Where you stand, Safe by design, What is a vault? (`2-member-welcome-phone.jpg`) |
| 3 | 23:08:47Z | Lead board | Opens at the top, focus on its h1 |
| 4 | 23:08:49Z | Today | **Next for you: Answer your first follow-up.** "Example Ventures (demo) is yours, and its next step is overdue. Log the follow-up" (`4-today-after-board-phone.jpg`) |
| 5 | 23:08:51Z | Example Ventures | Opens at its follow-up form (scrolled to it, focus in the first field) (`5-follow-up-form-phone.jpg`) |
| 6 | 23:08:52Z | Today | Next for you done; **Needs you, Sam Example 2:** Overdue, Example Ventures (demo); Draft waiting, Example Bank (demo) (`6-today-after-all-phone.jpg`) |

`#/hot` says "That page is not here". The member's menu: Today, Lead board, Follow-ups, Contacts, Outbox, You; More: Import, Unlinked threads. No ids on any page.

## Answer: yes

One next step on the first screen, what comes after it ("After that", two items), and where the rest is (the welcome's folds; You). The loop from walk 17 is gone: opening the welcome finishes its step and Today moves on. Sam now has two leads of their own, so "Needs you" shows real items. Seeing the team's other leads on Today and the Lead board is the team's shared work, not "someone else's", and I do not count it against the question.

## One small finding

**"Answer your first follow-up" counts as done when the form opens, not when a follow-up is logged.** At step 5 nothing was written, yet at step 6 the step is gone from Next for you. The overdue item then shows under Needs you, which is honest, but the onboarding step says "Answer" and was not answered. Suggested: mark it done when a follow-up is logged (its `done_when`), or rename the step "Open your first follow-up".

## For the levels

A clean walk of the live member path: no dead end, no loop, nothing guessed, no unknown word, at three sizes. With the small finding fixed, a second clean walk would give the member profile the walk part of U4.
