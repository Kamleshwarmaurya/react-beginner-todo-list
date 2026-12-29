import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import type { Todo } from './types';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  function addTodo(text: string) {
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }]);
  }

  function toggleTodo(id: string) {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // Derived from state during render, so it can never get out of sync.
  const doneCount = todos.filter((todo) => todo.done).length;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Todo list with controlled input</h1>
        <p className="mt-1 text-sm text-slate-600">
          Add todos with Enter or the Add button, tick them off and delete them, all with immutable
          state updates.
        </p>

        <TodoForm onAdd={addTodo} />

        {todos.length === 0 ? (
          <p className="mt-6 rounded-lg border-2 border-dashed border-slate-200 px-4 py-8 text-center text-slate-500">
            No todos yet. Add your first one above.
          </p>
        ) : (
          <>
            <p className="mt-6 text-sm font-medium text-slate-600" aria-live="polite">
              {doneCount} of {todos.length} done
            </p>
            <ul
              aria-label="Todos"
              className="mt-2 divide-y divide-slate-100 overflow-hidden rounded-lg ring-1 ring-slate-200"
            >
              {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
