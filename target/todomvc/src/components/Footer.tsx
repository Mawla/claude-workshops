import { useTodos } from '../store/todos';
import type { Filter } from '../types';

type FooterProps = {
  filter: Filter;
};

const filters: { key: Filter; label: string; href: string }[] = [
  { key: 'all', label: 'All', href: '#/' },
  { key: 'active', label: 'Active', href: '#/active' },
  { key: 'completed', label: 'Completed', href: '#/completed' },
];

export function Footer({ filter }: FooterProps) {
  const todos = useTodos((s) => s.todos);
  const clearCompleted = useTodos((s) => s.clearCompleted);

  if (todos.length === 0) return null;

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;
  const itemWord = activeCount === 1 ? 'item' : 'items';

  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> {itemWord} left
      </span>
      <ul className="filters">
        {filters.map((f) => (
          <li key={f.key}>
            <a className={filter === f.key ? 'selected' : ''} href={f.href}>
              {f.label}
            </a>
          </li>
        ))}
      </ul>
      {completedCount > 0 && (
        <button className="clear-completed" onClick={clearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  );
}
