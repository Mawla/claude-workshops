import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Todo } from '../types';

type TodosState = {
  todos: Todo[];
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
  editTodo: (id: string, title: string) => void;
  deleteTodo: (id: string) => void;
  clearCompleted: () => void;
  toggleAll: (completed: boolean) => void;
};

const makeId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

export const useTodos = create<TodosState>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (title) => {
        const trimmed = title.trim();
        if (!trimmed) return;
        set((state) => ({
          todos: [
            ...state.todos,
            { id: makeId(), title: trimmed, completed: false },
          ],
        }));
      },
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t,
          ),
        })),
      editTodo: (id, title) => {
        const trimmed = title.trim();
        set((state) => ({
          todos: trimmed
            ? state.todos.map((t) =>
                t.id === id ? { ...t, title: trimmed } : t,
              )
            : state.todos.filter((t) => t.id !== id),
        }));
      },
      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        })),
      clearCompleted: () =>
        set((state) => ({
          todos: state.todos.filter((t) => !t.completed),
        })),
      toggleAll: (completed) =>
        set((state) => ({
          todos: state.todos.map((t) => ({ ...t, completed })),
        })),
    }),
    {
      name: 'todomvc-workshop',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
