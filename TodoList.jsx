import React, { useState } from "react";
import "./TodoList.css";

function TodoList({ addTask }) {
  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");

  const handleAdd = () => {
    if (Title.trim() !== "") {
      addTask(Title, Description);
      setTitle("");
      setDescription("");
    }
  };

  return (
    <div className="todo-container">
      <input
        type="text"
        placeholder="Add title"
        value={Title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Add description"
        value={Description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}

export default TodoList;
