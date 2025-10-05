import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    const item = { id: uuidv4(), text: value, completed: false, createdAt: Date.now() };
    onAdd(item);
    setText("");
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <input aria-label="task-input" placeholder="Add a new task" value={text} onChange={(e) => setText(e.target.value)} />
      <button className="btn" type="submit">Add</button>
    </form>
  );
}
