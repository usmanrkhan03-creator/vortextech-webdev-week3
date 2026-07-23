# Task List

A small React task manager: add tasks, mark them done (strikethrough, not removed), delete them.

## Run it

```
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Structure

- `src/App.jsx` — holds the `tasks` state (useState) and the add/toggle/delete handlers
- `src/components/TaskInput.jsx` — controlled input + button that calls `onAdd(text)`
- `src/components/TaskList.jsx` — maps tasks to `TaskItem`, shows an empty state
- `src/components/TaskItem.jsx` — one row: complete-toggle, task text, delete button
- `src/App.css` — plain CSS styling (notepad / ledger look)
