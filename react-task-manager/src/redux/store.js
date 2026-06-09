import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice";
import { saveTasks } from "./localStorage";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

// Persist tasks to localStorage on every change.
// Subscribing here (rather than inside the slice) keeps reducers pure.
store.subscribe(() => {
  saveTasks(store.getState().tasks.items);
});
