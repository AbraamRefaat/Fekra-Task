import { useSelector } from "react-redux";
import { selectFilteredTasks } from "../redux/tasksSlice";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const tasks = useSelector(selectFilteredTasks);

  if (tasks.length === 0) {
    return <p className="empty-state">No tasks here yet.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
