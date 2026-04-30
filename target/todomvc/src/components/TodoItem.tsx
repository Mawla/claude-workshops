import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTodos } from '../store/todos';
import type { Todo } from '../types';

type TodoItemProps = {
  todo: Todo;
};

export function TodoItem({ todo }: TodoItemProps) {
  const toggleTodo = useTodos((s) => s.toggleTodo);
  const editTodo = useTodos((s) => s.editTodo);
  const deleteTodo = useTodos((s) => s.deleteTodo);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const startEditing = () => {
    setDraft(todo.title);
    setEditing(true);
  };

  const commit = () => {
    editTodo(todo.id, draft);
    setEditing(false);
  };

  const cancel = () => {
    setDraft(todo.title);
    setEditing(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commit();
    else if (e.key === 'Escape') cancel();
  };

  const className = [
    todo.completed ? 'completed' : '',
    editing ? 'editing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={className}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          aria-label={`Toggle ${todo.title}`}
        />
        <label onDoubleClick={startEditing}>{todo.title}</label>
        <button
          className="destroy"
          onClick={() => deleteTodo(todo.id)}
          aria-label={`Delete ${todo.title}`}
        />
      </div>
      {editing && (
        <input
          ref={inputRef}
          className="edit"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
        />
      )}
    </li>
  );
}
