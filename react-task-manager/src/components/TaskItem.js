import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask, editTask } from "../redux/tasksSlice";

const PRIORITIES = ["High", "Medium", "Low"];

export default function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);

  const handleSave = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    dispatch(editTask({ id: task.id, title: trimmed, priority: draftPriority }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="task-item editing">
        <input
          type="text"
          className="task-input"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
        />
        <select
          className="priority-select"
          value={draftPriority}
          onChange={(e) => setDraftPriority(e.target.value)}
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <button className="btn btn-primary" onClick={handleSave}>
          Save
        </button>
        <button className="btn btn-ghost" onClick={handleCancel}>
          Cancel
        </button>
      </li>
    );
  }

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      <span className="task-title">{task.title}</span>
      <span className={`badge badge-${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>
      <button className="btn btn-ghost" onClick={() => setIsEditing(true)}>
        Edit
      </button>
      <button
        className="btn btn-danger"
        onClick={() => dispatch(deleteTask(task.id))}
      >
        Delete
      </button>
    </li>
  );
}
