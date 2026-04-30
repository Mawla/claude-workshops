# Claude Code Workshop — TodoMVC

A one-hour, hands-on Claude Code workshop. You run it for your team, against the bundled TodoMVC at `target/todomvc/`. One facilitator, four to twelve attendees ideal — small enough that everyone can ask questions, big enough that you get a few different takes in the room.

## What this is

Sixty minutes, five phases. By the end, every person in the room has Claude Code installed, a working `CLAUDE.md`, a `settings.json` with a permission allowlist, a hook blocking secret-laden commands, and a real PR they wrote together with Claude. No slides. No "imagine if..." Real terminal, real commits.

## What attendees walk away with

- Claude Code installed and authenticated on their machine
- A project-specific `CLAUDE.md` (not the placeholder one — the one `/init` actually writes)
- Permission allowlist in `settings.json` so destructive prompts get blocked, not blindly accepted
- A working PreToolUse hook that intercepts secret patterns before Claude can run them
- Muscle memory for the loop — plan, test, implement, review, commit
- One real PR they shipped with Claude. Tiny, but real.

## Prereqs

Before the workshop starts, every attendee should have:

- Node 20 or higher (`node -v`)
- An Anthropic account ([console.anthropic.com](https://console.anthropic.com))
- This repo cloned, with `npm install` already run inside `target/todomvc/`
- Claude Code installed (instructions in phase 1, but pre-installing saves 5 minutes)

If you're running this for a team, get them to do the install ahead of time. Saves the room from watching someone fight with `npm` for ten minutes.

## The 5 phases

| # | File | Time | What |
|---|------|------|------|
| 1 | `phases/1-install.md` | 10 min | Install Claude Code, authenticate, send the first prompt |
| 2 | `phases/2-target-and-init.md` | 10 min | Run the app, run `/init`, see what it picks up |
| 3 | `phases/3-safety.md` | 15 min | Permissions allowlist + hook that blocks secrets |
| 4 | `phases/4-workflow-demo.md` | 20 min | Plan mode, test-first, `/review`, the full loop |
| 5 | `phases/5-review-commit.md` | 5 min | Tests, conventional commit, reflection |

Total: 60 minutes. Don't try to add a sixth phase. People burn out and the conversation at the end is where the real value lands.

## When someone falls behind

It's going to happen. Pair them with a neighbour who's a step ahead — that's almost always faster than waiting for the facilitator. If they're properly stuck, drop them into `workshop/todomvc/after/` so they can copy the finished `settings.json` and `block-secrets.sh` and catch up. Don't slow the room down for one person.

## What NOT to do

- Don't fix things for them. The whole point is they break stuff and Claude helps them fix it.
- Don't skip the permission prompt in phase 3. Let attendees see it fire. Let them deny it. That's the moment the safety story clicks.
- Don't let the hook get bypassed when someone tries an `AKIA...` test. If it doesn't fire, the hook isn't installed right — debug it, don't move on.
- Don't over-explain. If you find yourself two minutes into a tangent on agentic loops, stop. Just do the next thing.
