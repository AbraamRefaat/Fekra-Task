import { createSlice, nanoid } from "@reduxjs/toolkit";
import { loadTasks } from "./localStorage";

const initialState = {
  // Tasks are rehydrated from localStorage on startup.
  items: loadTasks(),
  // Active priority filter: "All" | "High" | "Medium" | "Low"
  filter: "All",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      // Prepare callback builds the task object (so id is generated in the action).
      prepare(title, priority) {
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            priority: priority || "Medium",
            completed: false,
          },
        };
      },
    },

    editTask(state, action) {
      const { id, title, priority } = action.payload;
      const task = state.items.find((t) => t.id === id);
      if (task) {
        if (title !== undefined) task.title = title.trim();
        if (priority !== undefined) task.priority = priority;
      }
    },

    deleteTask(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },

    toggleTask(state, action) {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },

    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, editTask, deleteTask, toggleTask, setFilter } =
  tasksSlice.actions;

// --- Selectors ---
export const selectFilter = (state) => state.tasks.filter;

export const selectFilteredTasks = (state) => {
  const { items, filter } = state.tasks;
  if (filter === "All") return items;
  return items.filter((t) => t.priority === filter);
};

export default tasksSlice.reducer;
