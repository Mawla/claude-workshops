import { useTodos } from '../store/todos';
import type { Filter } from '../types';
import { TodoItem } from './TodoItem';

type TodoListProps = {
  filter: Filter;
};

export function TodoList({ filter }: TodoListProps) {
  const todos = useTodos((s) => s.todos);
  const toggleAll = useTodos((s) => s.toggleAll);

  if (todos.length === 0) return null;

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const allCompleted = todos.every((t) => t.completed);

  return (
    <section className="main">
      <input
        id="toggle-all"
        className="toggle-all"
        type="checkbox"
        checked={allCompleted}
        onChange={(e) => toggleAll(e.target.checked)}
      />
      <label htmlFor="toggle-all">Mark all as complete</label>
      <ul className="todo-list">
        {filtered.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </section>
  );
}
