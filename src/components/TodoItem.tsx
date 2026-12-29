import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 px-3 py-2 hover:bg-slate-50">
      <label className="flex flex-1 cursor-pointer items-center gap-3">
        {/* TODO 3: make this a controlled checkbox: checked={todo.done}, onChange calls onToggle(todo.id). */}
        <input type="checkbox" className="h-4 w-4 accent-indigo-600" />
        {/* TODO 4: when todo.done, add the classes "line-through text-slate-400". */}
        <span className="text-slate-800">{todo.text}</span>
      </label>
      <button
        type="button"
        aria-label={`Delete ${todo.text}`}
        onClick={() => {
          // TODO 5: call onDelete(todo.id).
          void onToggle;
          void onDelete;
        }}
        className="rounded-md px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300"
      >
        Delete
      </button>
    </li>
  );
}
