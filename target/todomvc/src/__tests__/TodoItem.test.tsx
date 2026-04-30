import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { TodoItem } from '../components/TodoItem';
import { useTodos } from '../store/todos';

const seedTodo = (title: string) => {
  useTodos.getState().addTodo(title);
  return useTodos.getState().todos[0];
};

describe('<TodoItem />', () => {
  beforeEach(() => {
    useTodos.setState({ todos: [] });
  });

  it('renders title and unchecked checkbox', () => {
    const todo = seedTodo('write tests');
    render(<TodoItem todo={todo} />);
    expect(screen.getByText('write tests')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('clicking checkbox toggles completed in the store', async () => {
    const user = userEvent.setup();
    const todo = seedTodo('toggle me');
    render(<TodoItem todo={todo} />);
    await user.click(screen.getByRole('checkbox'));
    expect(useTodos.getState().todos[0].completed).toBe(true);
  });

  it('double-clicking the label enters edit mode with current value', async () => {
    const user = userEvent.setup();
    const todo = seedTodo('rename me');
    render(<TodoItem todo={todo} />);
    await user.dblClick(screen.getByText('rename me'));
    const input = screen.getByDisplayValue('rename me') as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input.className).toContain('edit');
  });

  it('typing a new value and pressing Enter commits the edit', async () => {
    const user = userEvent.setup();
    const todo = seedTodo('before');
    render(<TodoItem todo={todo} />);
    await user.dblClick(screen.getByText('before'));
    const input = screen.getByDisplayValue('before');
    await user.clear(input);
    await user.type(input, 'after{Enter}');
    expect(useTodos.getState().todos[0].title).toBe('after');
  });

  it('Escape cancels the edit and restores the original title', async () => {
    const user = userEvent.setup();
    const todo = seedTodo('original');
    render(<TodoItem todo={todo} />);
    await user.dblClick(screen.getByText('original'));
    const input = screen.getByDisplayValue('original');
    await user.clear(input);
    await user.type(input, 'changed{Escape}');
    expect(useTodos.getState().todos[0].title).toBe('original');
    expect(screen.queryByDisplayValue('changed')).not.toBeInTheDocument();
  });
});
