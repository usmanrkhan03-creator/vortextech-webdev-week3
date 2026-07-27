import { useState } from "react";

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <form className="input-row" onSubmit={handleSubmit}>
      <span className="input-rule" aria-hidden="true">+</span>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a new task…"
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  );
}
