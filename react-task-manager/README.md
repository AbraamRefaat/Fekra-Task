# React Task Manager

A task management app built with **React hooks** and **Redux Toolkit**.

## Features
- Add, edit, delete, and toggle task completion
- Each task has `id`, `title`, `priority` (High / Medium / Low), `completed`
- Filter tasks by priority
- Tasks persist in `localStorage` across reloads

## Tech
- React 18 (function components + hooks)
- Redux Toolkit + React-Redux
- Create React App tooling

## Getting Started
```bash
npm install
npm start
```
Then open http://localhost:3000

## Structure
```
src/
├── components/
│   ├── TaskForm.js     # add a new task
│   ├── TaskItem.js     # single row, inline edit / toggle / delete
│   ├── TaskList.js     # renders filtered tasks
│   └── TaskFilter.js   # priority filter buttons
├── redux/
│   ├── store.js        # store config + localStorage subscriber
│   ├── tasksSlice.js   # reducers, actions, selectors
│   └── localStorage.js # load/save helpers
├── App.js
└── index.js
```

## Design notes
- Reducers stay pure; persistence is handled by a `store.subscribe` listener in `store.js`.
- Selectors (`selectFilteredTasks`, `selectFilter`) keep filtering logic out of components.
- `nanoid` (bundled with Redux Toolkit) generates task IDs inside the action `prepare` step.
