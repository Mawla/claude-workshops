import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import type { Filter } from './types';

const filterFromHash = (hash: string): Filter => {
  if (hash === '#/active') return 'active';
  if (hash === '#/completed') return 'completed';
  return 'all';
};

export function App() {
  const [filter, setFilter] = useState<Filter>(() =>
    filterFromHash(window.location.hash),
  );

  useEffect(() => {
    const handleHashChange = () => {
      setFilter(filterFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <>
      <section className="todoapp">
        <header className="header">
          <h1>todos</h1>
          <TodoInput />
        </header>
        <TodoList filter={filter} />
        <Footer filter={filter} />
      </section>
      <footer className="info">
        <p>Double-click to edit a todo</p>
        <p>Built for the Mawla Claude Code workshop</p>
      </footer>
    </>
  );
}
