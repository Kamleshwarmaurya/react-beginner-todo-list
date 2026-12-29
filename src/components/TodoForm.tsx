import type { FormEvent } from 'react';

interface TodoFormProps {
  onAdd: (text: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  // TODO 1: make the input controlled: keep its text in useState and pass value + onChange.

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // a form submit (Enter or the Add button) must not reload the page
    // TODO 2: trim the text. If it is empty, do nothing.
    //         Otherwise call onAdd(trimmedText) and clear the input.
    void onAdd;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
      <label htmlFor="new-todo" className="sr-only">
        New todo
      </label>
      <input
        id="new-todo"
        type="text"
        placeholder="What needs doing?"
        autoComplete="off"
        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
      >
        Add
      </button>
    </form>
  );
}
