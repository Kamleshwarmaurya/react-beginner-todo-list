import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const input = () => screen.getByRole('textbox', { name: 'New todo' });
const addButton = () => screen.getByRole('button', { name: 'Add' });
const items = () => screen.queryAllByRole('listitem');
const emptyState = () => screen.queryByText('No todos yet. Add your first one above.');

describe('Todo list with controlled input', () => {
  it('adding a todo (Enter or Add button) shows it and clears the input', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(input(), 'Buy milk{Enter}');
    expect(screen.getByRole('listitem')).toHaveTextContent('Buy milk');
    expect(input()).toHaveValue('');

    await user.type(input(), 'Walk the dog');
    await user.click(addButton());
    expect(items()).toHaveLength(2);
    expect(items()[1]).toHaveTextContent('Walk the dog');
    expect(input()).toHaveValue('');
  });

  it('empty or whitespace-only input is ignored', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(addButton());
    await user.type(input(), '   {Enter}');
    expect(items()).toHaveLength(0);
    expect(emptyState()).toBeInTheDocument();

    await user.clear(input());
    await user.type(input(), '  Real todo  {Enter}');
    expect(items()).toHaveLength(1);
    expect(screen.getByText('Real todo')).toBeInTheDocument();
  });

  it('toggling marks it done (checkbox checked + line-through) and updates the summary', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(input(), 'Buy milk{Enter}');
    expect(screen.getByText('0 of 1 done')).toBeInTheDocument();

    const checkbox = screen.getByRole('checkbox', { name: 'Buy milk' });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(screen.getByText('Buy milk')).toHaveClass('line-through');
    expect(screen.getByText('1 of 1 done')).toBeInTheDocument();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
    expect(screen.getByText('Buy milk')).not.toHaveClass('line-through');
  });

  it('deleting removes it', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(input(), 'Buy milk{Enter}');
    await user.type(input(), 'Walk the dog{Enter}');

    await user.click(screen.getByRole('button', { name: 'Delete Buy milk' }));

    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
    expect(items()).toHaveLength(1);
    expect(within(items()[0]).getByText('Walk the dog')).toBeInTheDocument();
  });

  it('empty state shows when there are no todos', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(emptyState()).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();

    await user.type(input(), 'Buy milk{Enter}');
    expect(emptyState()).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete Buy milk' }));
    expect(emptyState()).toBeInTheDocument();
  });
});
