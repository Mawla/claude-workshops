# TodoMVC — Workshop Target

A small React + TypeScript TodoMVC app, bundled here so you've got something real to point Claude Code at during the workshop. It's the canonical TodoMVC behaviour — add, toggle, edit, filter, clear completed — with a Zustand store, persisted to `localStorage`, and a few unit tests so you know it actually works.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Add a few todos. Reload the page. They'll stick around.

## Test it

```bash
npm test -- --run
```

You should see two test files (store + TodoItem) passing. If they don't, something is off — fix it before going further.

Other scripts:

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server on `:5173` |
| `npm run build` | Type-check then build to `dist/` |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run lint` | ESLint over the repo |
| `npm test -- --run` | Vitest, single run (no watch) |

## File map

```
src/
  main.tsx            # React entry, mounts <App />
  App.tsx             # Root layout + hash routing for filter
  index.css           # Vendored TodoMVC styles — don't edit unless you know why
  types.ts            # Todo + Filter types
  store/
    todos.ts          # Zustand store (addTodo, toggleTodo, editTodo, ...)
  components/
    TodoInput.tsx     # The "What needs to be done?" input
    TodoList.tsx      # The list + toggle-all checkbox
    TodoItem.tsx      # Single row with double-click-to-edit
    Footer.tsx        # Count, filter links, clear-completed
  __tests__/
    todos.test.ts     # Store unit tests
    TodoItem.test.tsx # Render + interaction tests
```

## Where to start hacking

This is the bit you're meant to break. A few prompts that work well:

- "Try changing the empty-state text in `src/App.tsx`."
- "Add a `priority` field to `Todo` in `src/types.ts` and watch what breaks." (Spoiler — TypeScript will tell you exactly where.)
- "Add a 'due date' field. Store it. Render it. Sort by it."
- "What if instead of deleting completed todos, we archived them?"

Don't fix things by hand. Ask Claude. That's the whole point.
