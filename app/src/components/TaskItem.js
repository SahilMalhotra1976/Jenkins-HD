import React from "react";

export default function TaskItem({ task, onUpdate, onDelete }) {
  function toggle() {
    onUpdate({ ...task, completed: !task.completed });
  }

  function remove() {
    onDelete(task.id);
  }

  return (
    <div className={`task ${task.completed ? "completed" : ""}`} data-testid="task-item">
      <div>
        <input type="checkbox" checked={task.completed} onChange={toggle} />
        <span style={{ marginLeft: 8 }}>{task.text}</span>
      </div>
      <div>
        <button className="btn btn-ghost" onClick={toggle}>Toggle</button>
        <button className="btn btn-danger" onClick={remove}>Delete</button>
      </div>
    </div>
  );
}
