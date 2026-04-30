# TodoMVC — Workshop Target

A small React + TypeScript TodoMVC bundled for the Mawla Claude Code workshop. Real app, real tests, real persistence. Small enough that you can read the whole codebase in five minutes.

## Stack

React 18 + TypeScript + Vite + Vitest + Zustand (persisted to `localStorage`).

## Scripts

| Script | What |
|---|---|
| `npm run dev` | Vite dev server on `:5173` |
| `npm test -- --run` | Vitest, single run |
| `npm run build` | Type-check + build to `dist/` |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run lint` | ESLint over the repo |

Always run `npm test -- --run` after a change. Don't run `npm test` on its own — it starts watch mode and hangs the agent.

## Conventions

- Functional components only. No classes.
- Named exports for components (`export function Foo`). `main.tsx` is the one default-export-ish entry point.
- Tests live in `src/__tests__/`. Co-located by name (e.g. `TodoItem.tsx` -> `__tests__/TodoItem.test.tsx`).
- Store mutations only via `useTodos` actions. Never call `useTodos.setState` from app code — only in tests for resetting state between cases.
- Hash routing for filters: `#/`, `#/active`, `#/completed`. Anything unknown falls back to `all`.

## Don't touch

- `src/index.css` is vendored TodoMVC CSS. Don't edit it unless you're pinning a new upstream version. If you need to override something, do it in a new file and import it after.

## Commit style

Conventional commits, lowercase scope. Examples:

- `feat(store): add priority field to todos`
- `fix(input): trim whitespace before adding`
- `test(todo-item): cover escape-cancels-edit case`

Keep commits small. One logical change per commit.
