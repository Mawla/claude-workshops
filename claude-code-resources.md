# Claude Code — Things to Read or Watch

A reference list, not a reading list. Pick what looks useful, skip the rest. The kit and `#shinka-claude-code` are the actual onboarding — this is just here for when you want to go deeper.

Ordered by recency. Most of what's interesting right now landed in the last few weeks.

---

## If you only have 20 minutes

**[The future of agentic coding with Claude Code](https://www.youtube.com/watch?v=iF9iV4xponk)** — Boris Cherny + Alex Albert · Anthropic · 20 min

Boris leads Claude Code. Cleanest short version of the whole picture — `CLAUDE.md`, MCP, slash commands, why the tool is "hackable," tips at the end. Older (Sep 2025) but still the best primer.

---

## Recent posts from Anthropic — what's new in the last few weeks

These are the freshest official posts. Worth skimming if you want to understand where Claude Code is heading right now.

- **[How and when to use subagents in Claude Code](https://claude.com/blog/subagents-in-claude-code)** — Apr 7, 2026 · the most useful one for our setup. Subagents = isolated Claude instances with their own context windows. The Compound Engineering plugin leans on these heavily — when you run `/ce-plan` or `/ce-code-review`, subagents are doing the work in parallel. Read this once and `/ce-*` commands stop feeling like magic.
- **[Best practices for using Claude Opus 4.7 with Claude Code](https://claude.com/blog/best-practices-for-using-claude-opus-4-7-with-claude-code)** — Apr 16, 2026 · effort levels (`xhigh`, `max`), auto mode, and how to talk to Opus 4.7 as a "capable engineer to delegate to" rather than a pair programmer to guide line by line.
- **[Seeing like an agent: how we design tools in Claude Code](https://claude.com/blog/seeing-like-an-agent)** — Apr 10, 2026 · Anthropic's own tool-design philosophy. Useful framing if you ever want to build your own skills or MCP tools.
- **[Introducing routines in Claude Code](https://claude.com/blog/introducing-routines-in-claude-code)** — Apr 14, 2026 · cron-jobs-but-for-Claude. *"Every night at 2am: pull the top bug from Linear, attempt a fix, open a draft PR."* New in research preview. Wild on a quiet weekend.
- **[Claude Code desktop redesign](https://claude.com/blog/claude-code-desktop-redesign)** — Apr 14, 2026 · the new Mac app, if you'd rather not live in the terminal.
- **[Code review with Claude Code](https://claude.com/blog/code-review)** — Mar 9, 2026 · how the team thinks about Claude reviewing code. Pairs well with `/ce-code-review` in your kit.

---

## Long-form interviews with Boris (head of Claude Code)

Same person, different lengths. Pick by format.

- **[Building Claude Code with Boris Cherny](https://www.youtube.com/watch?v=julbw1JuAz0)** — Pragmatic Engineer · Mar 4, 2026 · ~90 min · most engineer-tailored. Internal usage at Anthropic, the deepest cut. **The one to pick if you only listen to one long interview.**
- **[Head of Claude Code: What happens after coding is solved](https://www.youtube.com/watch?v=We7BZVKbCVw)** — Lenny's Podcast · Feb 19, 2026 · ~60 min · vision-level, where this is heading
- **[Claude Code: Anthropic's Agent in Your Terminal](https://latent.space/p/claude-code)** — Latent Space (Cat Wu + Boris) · May 7, 2025 · ~60 min · the original "how we built this" episode. Older but foundational.

---

## Reference material from Anthropic (skim, don't read)

If you'd rather have a single thing bookmarked:

- **[Claude Code best practices (PDF)](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf)** — closest thing to a manual. Prompting patterns, workflow recipes. Bookmark it.
- **[How Anthropic teams use Claude Code](https://www.anthropic.com/news/how-anthropic-teams-use-claude-code)** — concrete use cases from across their org. Useful for "wait, *that's* a use case?"
- **[Building agents with the Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk)** — for when you stop using Claude Code and want to build your own agent on top of the same SDK.

---

## Honest take

Most of this is the same handful of ideas told different ways. If something Boris said in the 20-min YouTube made sense to you, watching the 90-min Pragmatic Engineer one is the director's commentary — same film, more detail. Don't feel like you're missing out by stopping after one.

The thing that actually moves the needle is *trying it on a real ticket of your own*, not consuming more content about it. When you have a question after that — `#shinka-claude-code` or DM me. Faster you ask, faster you level up.

— Dan
