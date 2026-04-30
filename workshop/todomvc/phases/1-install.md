# Phase 1 — Install and first prompt

**Time:** 10 min
**Goal:** Everyone has Claude Code installed, authenticated, and has run their first prompt against the TodoMVC.
**Prereq:** None.

## Steps

1. Install Claude Code. If you don't already have it, the simplest path is:

   ```bash
   npm install -g @anthropic-ai/claude-code
   ```

   The official installer and platform-specific options live at [docs.claude.com/en/docs/claude-code/setup](https://docs.claude.com/en/docs/claude-code/setup) — point people there if `npm` is acting up.

2. Authenticate.

   ```bash
   claude
   ```

   First run drops you into a browser auth flow. Sign in with the Anthropic account you set up earlier. Come back to the terminal — you should see a friendly prompt.

3. Move into the bundled TodoMVC and start a session there.

   ```bash
   cd target/todomvc
   claude
   ```

   The `cd` matters. Claude Code uses the current working directory as project root for `CLAUDE.md`, settings, and permissions.

4. First prompt. Type:

   > explain this codebase in 3 sentences

   Watch what happens. You'll see Claude pick files to read. The first time it tries to read something outside its default-allowed list, it'll ask for permission. Say yes for now — phase 3 is where you lock that down.

## Watch for

- The agentic loop in action: Claude doesn't just answer — it *uses tools* (Read, Glob, Grep) to ground its answer in the actual code.
- The first permission prompt. This is the safety story in miniature. We'll formalise it in phase 3.

## Pitfalls

- **Auth hangs?** Restart the terminal and try `claude` again. It's almost always a stale session.
- **`npm install -g` permission errors?** Use `npm install -g @anthropic-ai/claude-code --force` or switch to a user-local Node (nvm, fnm, asdf — pick one).
- **Wrong directory?** If `claude` says it can't find any files, you're probably in the repo root, not in `target/todomvc/`.

## By the end of this phase you should…

- [ ] Have Claude Code installed and authenticated
- [ ] Be running a session inside `target/todomvc/`
- [ ] Have seen Claude read files to answer your first prompt
- [ ] Have accepted at least one permission prompt
