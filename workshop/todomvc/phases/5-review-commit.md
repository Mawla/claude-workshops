# Phase 5 — Commit and reflect

**Time:** 5 min
**Goal:** Ship the work, then talk about what just happened.
**Prereq:** Phases 1-4.

## Steps

1. Final checks. In Claude:

   > run npm test -- --run
   > run npm run typecheck

   Both should pass. If they don't, fix before committing.

2. Ask Claude to draft a commit message:

   > write a conventional commit message for the current diff. lowercase scope. one line subject, body if the change has anything subtle.

   You'll get something like `feat(store): add priority field to todos`. If it doesn't fit the change, push back — "that's not really a feat, it's more of a refactor" — and let it try again.

3. Commit:

   > stage the changes and commit with that message.

   Watch it run `git add` and `git commit`. (The hook from phase 3 sees these as plain git commands and lets them through.)

4. Reflection — ask the room:

   - What did Claude do that surprised you?
   - What still feels clunky?
   - Where did you catch yourself wanting to grab the keyboard and just edit it?

## Take-home

Pick one workflow from your day job. Something small. Tomorrow morning, try this same loop on it — plan mode, failing test or smoke check, implement, review, commit. The first time outside a workshop is where it actually starts to stick.

If you get stuck or hit something weird, the `#shinka-claude-code` channel (or wherever you discuss this internally) is your fastest path. Faster you ask, faster you level up.

## By the end of this phase you should…

- [ ] Tests and typecheck both green
- [ ] A real commit on a real branch with a clean conventional message
- [ ] One concrete thing you're going to try tomorrow
