import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>Organize your tasks by priority.</p>
      </header>
      <main className="app-main">
        <TaskForm />
        <TaskFilter />
        <TaskList />
      </main>
    </div>
  );
}
