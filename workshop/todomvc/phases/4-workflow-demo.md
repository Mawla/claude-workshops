# Phase 4 — Plan, test, implement, review

**Time:** 20 min
**Goal:** Add one real feature to the TodoMVC using the full Claude Code loop. Plan mode -> failing test -> implementation -> `/review`.
**Prereq:** Phases 1-3.

This is the longest phase and the most important muscle to build. Don't rush it.

## Pick one feature

Pick **one** of these. Don't try to do all three. The point is the loop, not the feature:

- **Priority field** — add `priority: 'low' | 'medium' | 'high'` to `Todo`. Default `'medium'`. Render a small badge or coloured dot. Add a way to set it.
- **Due date field** — add `dueDate?: string` (ISO date). Show it next to the title. Highlight overdue ones in red.
- **Archive instead of delete** — replace `deleteTodo` with `archiveTodo`. Add a hidden archive view. Add an "unarchive" button.

The "priority" one is the safest first run. Pick that if you're not sure.

## Step 1 — Plan mode

Hit `Shift+Tab` twice to enter plan mode. (You'll see the indicator at the bottom of the session.) Then ask:

> design the priority field. types, store changes, UI changes, tests. don't write code yet.

Read the plan together. Push back on anything that feels off. Refine. This is the step everyone wants to skip — don't.

## Step 2 — Failing test

Exit plan mode (`Shift+Tab` again to cycle back). Ask:

> add a failing test in src/__tests__/todos.test.ts that asserts addTodo defaults priority to 'medium'.

Then run it:

> run npm test -- --run

Watch it fail. Good. Failing test = a real spec.

## Step 3 — Make it pass

> make that test pass.

Watch which tools Claude uses. You should see:

- `Read` to load `types.ts`, `store/todos.ts`
- `Grep` or `Glob` to find usages
- `Edit` (not `Write`) to make minimal changes — Claude shouldn't be rewriting whole files for a small change

Then run the test again:

> run npm test -- --run

Should pass. If it doesn't, tell Claude what failed, don't fix it yourself.

## Step 4 — Render it in the UI

> render the priority next to the todo title in TodoItem. small coloured dot — red for high, yellow for medium, green for low. write a quick test for the rendering.

Run tests again. Check the browser. Add a couple of todos at different priorities to make sure the dot actually shows up.

## Step 5 — /review

Now ask Claude to review its own diff:

> /review

Watch what it catches. Often it'll spot something you didn't — missing edge case, a typing inconsistency, a place where the new field wasn't propagated.

## Talk about

- Don't fix typos by hand mid-session. Ask Claude. Build the muscle.
- Don't run tests yourself. Ask Claude. (Yes, even though it's slower the first few times. The point is Claude reads the failure, not you.)
- The loop is: plan -> failing test -> code -> review -> commit. Every step builds context for the next one.

## By the end of this phase you should…

- [ ] One real feature added through the full loop
- [ ] At least one failing test you watched pass
- [ ] A `/review` pass that caught something useful (or, if it didn't, a sense of where its blind spots are)
- [ ] A working dev server showing the new feature in the browser
