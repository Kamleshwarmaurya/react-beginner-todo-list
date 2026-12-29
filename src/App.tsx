import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import type { Todo } from './types';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // TODO 6: add a new todo immutably: [...prev, { id: crypto.randomUUID(), text, done: false }].
  function addTodo(text: string) {
    void text;
    void setTodos;
  }

  // TODO 7: flip `done` for the matching id with prev.map(...), returning a NEW object for that todo.
  function toggleTodo(id: string) {
    void id;
  }

  // TODO 8: remove the matching todo with prev.filter(...).
  function deleteTodo(id: string) {
    void id;
  }

  // TODO 9: count the todos whose `done` is true.
  const doneCount = 0;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Todo list with controlled input</h1>
        <p className="mt-1 text-sm text-slate-600">
          Add todos with Enter or the Add button, tick them off and delete them, all with immutable
          state updates.
        </p>

        {/* TODO: remove this note once adding todos works. */}
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          Starter: adding does nothing yet. Work through the TODOs in <code>src/App.tsx</code>,{' '}
          <code>TodoForm.tsx</code> and <code>TodoItem.tsx</code>.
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
