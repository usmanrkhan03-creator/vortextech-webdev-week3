export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task-row">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <span className={task.completed ? "completed" : ""}>{task.text}</span>

      <span className="task-time">{task.time}</span>

      <button className="delete" onClick={() => onDelete(task.id)} aria-label="Delete task">
        ✕
      </button>
    </li>
  );
}
