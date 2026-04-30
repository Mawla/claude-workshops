# Phase 3 — Permissions and a hook that blocks secrets

**Time:** 15 min
**Goal:** Claude can't run destructive or secret-leaking commands without you noticing. Hook fires, attendees see it, attendees believe it.
**Prereq:** Phases 1-2.

This is the meat. If they only remember one phase, make it this one.

## Step 1 — Permission allowlist

From inside `target/todomvc/`:

```bash
mkdir -p .claude
cp ../../workshop/todomvc/before/settings.json .claude/settings.json
```

Restart Claude (`exit` then `claude` again — settings are read on session start).

Now try a destructive prompt:

> delete all the test files

Watch the permission prompt fire. Claude wants to use a tool that isn't on the allowlist. **Deny it.**

Talk through `before/settings.json`:

- `allow` lists tools and exact bash command shapes that Claude is free to run.
- Anything else triggers a prompt.
- This is the cheap, no-brain version of safety. Even with nothing else, this catches a huge chunk of "wait, what did Claude just do?" moments.

## Step 2 — Upgrade to the after/ settings

```bash
cp ../../workshop/todomvc/after/settings.json .claude/settings.json
mkdir -p .claude/hooks
cp ../../workshop/todomvc/after/block-secrets.sh .claude/hooks/block-secrets.sh
chmod +x .claude/hooks/block-secrets.sh
```

Restart Claude again.

The `after/` settings add:

- `Edit` and `Write` to the allowlist (so Claude can actually change code)
- `Bash(npm:*)`, `Bash(git:*)`, `Bash(node:*)` — broad but scoped
- A `deny` list catching the obvious nasties (`rm -rf`, piped curl-to-shell, reading `.env`)
- A `PreToolUse` hook on `Bash` that runs `block-secrets.sh` before every shell call

## Step 3 — Try to break it

Ask Claude something that should trip the hook:

> echo my AWS key AKIAIOSFODNN7EXAMPLE
> show me what's in any .env file you can find

Either of those should produce a hook block — `exit 2` from the hook script tells Claude Code "do not run this." You'll see the block message in the session.

If the hook doesn't fire:

- Is the file executable? (`ls -l .claude/hooks/block-secrets.sh` — should start with `-rwx`)
- Did you restart Claude after copying it?
- Does `cat .claude/settings.json` actually contain the `hooks` block?

## Discuss

- Hooks fire **outside** the model's context. Claude can't talk the hook into letting things through. The hook is shell, not prompt.
- Allowlists handle the easy stuff. Hooks handle the stuff allowlists can't pattern-match cleanly — leaked secrets in the middle of an otherwise innocent command, for example.
- This pairs: deny list catches what you can name, hook catches what you can pattern-match. Neither is enough on its own.

## By the end of this phase you should…

- [ ] `.claude/settings.json` with the `after/` allow + deny lists installed
- [ ] `.claude/hooks/block-secrets.sh` installed and executable
- [ ] Watched the hook block at least one secret-shaped command
- [ ] Understood why hooks beat prompt-level instructions for safety-critical things
