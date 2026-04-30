import { useState, type KeyboardEvent } from 'react';
import { useTodos } from '../store/todos';

export function TodoInput() {
  const [value, setValue] = useState('');
  const addTodo = useTodos((s) => s.addTodo);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    addTodo(value);
    setValue('');
  };

  return (
    <input
      className="new-todo"
      placeholder="What needs to be done?"
      autoFocus
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
    />
  );
}
