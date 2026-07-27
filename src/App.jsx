import { useState } from "react";
import TaskInput from "./components/TaskInput.jsx";
import TaskList from "./components/TaskList.jsx";

let idCounter = 1;

export default function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(text) {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setTasks((prev) => [...prev, { id: idCounter++, text, completed: false, time }]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const doneCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="page">
      <div className="pad">
        <div className="tear" />
        <div className="pad-head">
          <h1>Task list</h1>
          <span className="count">{doneCount} / {tasks.length} done</span>
        </div>
        <TaskInput onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      </div>
    </div>
  );
}
