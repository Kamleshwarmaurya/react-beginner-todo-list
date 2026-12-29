# Todo list with controlled input

**Level:** Beginner · **Stack:** React 19 + TypeScript + Vite + Tailwind

Practise a controlled input inside a form, stable keys and immutable array updates (add, toggle, delete).

> You are on the **solution** branch.

## Open in StackBlitz

- Starter: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-todo-list
- Solution: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-todo-list/tree/solution

## Run locally

```bash
npm install
npm run start   # dev server
npm test        # Vitest + React Testing Library
```

## Your task

Build a small todo list. The input is controlled and submits on Enter or the Add button, ignoring blank text.
Todos can be ticked off (shown with a line-through) and deleted. Show an "x of y done" summary, and an empty
state when the list is empty. The styled UI is ready; fill in the `// TODO` comments.

## Requirements

- [ ] The input is controlled (`value` + `onChange`) and is cleared after a todo is added.
- [ ] Submitting works with Enter and with the Add button (one `onSubmit` on the `<form>`, with `preventDefault()`).
- [ ] Text is trimmed; empty or whitespace-only input adds nothing.
- [ ] Each todo has a stable `id` (`crypto.randomUUID()`) used as its `key`, never the array index.
- [ ] Add, toggle and delete use immutable updates (`[...prev, x]`, `map`, `filter`), never `push` or mutation.
- [ ] A done todo has its checkbox checked and its text styled `line-through`.
- [ ] Each Delete button is named `Delete <todo text>` for screen readers.
- [ ] The summary reads `x of y done`; the empty state shows when there are no todos.

## Test cases

1. adding a todo (Enter or Add button) shows it and clears the input
2. empty or whitespace-only input is ignored
3. toggling marks it done (checkbox checked + line-through) and updates the summary
4. deleting removes it
5. empty state shows when there are no todos

## Hints

- Controlled components: the input's value lives in `useState`; `onChange` writes it back.
- A `<form onSubmit>` gets Enter and the submit button for free; call `event.preventDefault()`.
- Functional updates: `setTodos((prev) => prev.map(...))` always works on the latest state.
- Derived state: compute the done count from `todos` during render instead of storing it in state.
- Angular equivalent: `[(ngModel)]` or a `FormControl` for the input, a `signal<Todo[]>` updated with `update()`, and `@for (todo of todos(); track todo.id)`.

## Files to work in

- `src/App.tsx` (state and the add / toggle / delete handlers)
- `src/components/TodoForm.tsx` (controlled input and submit)
- `src/components/TodoItem.tsx` (checkbox, line-through, delete)
- `src/App.test.tsx` (the tests)

← Back to the [React practice index](https://github.com/Kamleshwarmaurya/react-practice-index)
