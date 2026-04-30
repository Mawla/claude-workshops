import { beforeEach, describe, expect, it } from 'vitest';
import { useTodos } from '../store/todos';

const reset = () => useTodos.setState({ todos: [] });

describe('useTodos store', () => {
  beforeEach(reset);

  it('addTodo trims input and ignores empty/whitespace', () => {
    const { addTodo } = useTodos.getState();
    addTodo('  buy milk  ');
    addTodo('   ');
    addTodo('');
    const { todos } = useTodos.getState();
    expect(todos).toHaveLength(1);
    expect(todos[0].title).toBe('buy milk');
    expect(todos[0].completed).toBe(false);
  });

  it('toggleTodo flips completed', () => {
    const { addTodo, toggleTodo } = useTodos.getState();
    addTodo('walk dog');
    const id = useTodos.getState().todos[0].id;
    toggleTodo(id);
    expect(useTodos.getState().todos[0].completed).toBe(true);
    toggleTodo(id);
    expect(useTodos.getState().todos[0].completed).toBe(false);
  });

  it('editTodo with empty title deletes the todo', () => {
    const { addTodo, editTodo } = useTodos.getState();
    addTodo('temporary');
    const id = useTodos.getState().todos[0].id;
    editTodo(id, '   ');
    expect(useTodos.getState().todos).toHaveLength(0);
  });

  it('editTodo with new title updates', () => {
    const { addTodo, editTodo } = useTodos.getState();
    addTodo('old title');
    const id = useTodos.getState().todos[0].id;
    editTodo(id, 'new title');
    expect(useTodos.getState().todos[0].title).toBe('new title');
  });

  it('deleteTodo removes', () => {
    const { addTodo, deleteTodo } = useTodos.getState();
    addTodo('one');
    addTodo('two');
    const id = useTodos.getState().todos[0].id;
    deleteTodo(id);
    const { todos } = useTodos.getState();
    expect(todos).toHaveLength(1);
    expect(todos[0].title).toBe('two');
  });

  it('clearCompleted removes only completed', () => {
    const { addTodo, toggleTodo, clearCompleted } = useTodos.getState();
    addTodo('keep');
    addTodo('drop');
    const dropId = useTodos.getState().todos[1].id;
    toggleTodo(dropId);
    clearCompleted();
    const { todos } = useTodos.getState();
    expect(todos).toHaveLength(1);
    expect(todos[0].title).toBe('keep');
  });

  it('toggleAll(true) marks all completed; toggleAll(false) marks all active', () => {
    const { addTodo, toggleAll } = useTodos.getState();
    addTodo('a');
    addTodo('b');
    addTodo('c');
    toggleAll(true);
    expect(useTodos.getState().todos.every((t) => t.completed)).toBe(true);
    toggleAll(false);
    expect(useTodos.getState().todos.every((t) => !t.completed)).toBe(true);
  });
});
