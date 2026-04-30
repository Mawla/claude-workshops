# Phase 2 — Run the app, run /init

**Time:** 10 min
**Goal:** App is running, `/init` has written a real `CLAUDE.md`, and everyone has seen why project memory matters.
**Prereq:** Phase 1.

## Steps

1. In a separate terminal (leave Claude running in the first one), get the app up:

   ```bash
   cd target/todomvc
   npm install   # skip if you did this before the workshop
   npm run dev
   ```

   Open [http://localhost:5273](http://localhost:5273). Add a few todos. Tick one. Reload the page — they should still be there. (Zustand persists to `localStorage`.)

2. Back in the Claude session, drop the placeholder `CLAUDE.md` in:

   ```bash
   cp ../../workshop/todomvc/before/CLAUDE.md CLAUDE.md
   ```

   Open it. It's deliberately thin — one paragraph, no real guidance. That's the "I haven't done my homework" state.

3. Now ask Claude to actually do the homework. In the Claude session:

   > /init

   This runs the built-in `/init` slash command. Claude will read the codebase, then write a fresh `CLAUDE.md` based on what it finds — scripts, conventions, structure. Watch it work.

4. Open the new `CLAUDE.md` Claude wrote, alongside `workshop/todomvc/before/CLAUDE.md`. Compare.

## Discuss

- What did `/init` pick up that the placeholder missed? (Scripts, conventions, file structure — the stuff Claude actually needs to be useful.)
- Why is project memory the cheapest leverage you have in Claude Code? (Because it's read on every prompt. Five lines of `CLAUDE.md` saves you typing the same context into every chat.)
- What's still missing? (Compare it with `workshop/todomvc/after/CLAUDE.md` — that's a tighter, more opinionated take.)

## Pitfalls

- **`npm run dev` fails?** Check Node version (`node -v` must be 20+) and re-run `npm install`.
- **Port 5273 in use?** Vite is set to `strictPort` so it'll fail rather than silently pick another. Edit `target/todomvc/vite.config.ts` and bump the port, or kill whatever's on 5273.
- **`/init` writes a giant file?** That's fine for this workshop. In real projects, you'll want to trim it.

## By the end of this phase you should…

- [ ] App running on localhost, todos persisting through reloads
- [ ] A `CLAUDE.md` written by `/init`, not the placeholder
- [ ] A read of how `/init`'s output differs from the `before/` placeholder
- [ ] A vague but real sense of why project memory pays off
