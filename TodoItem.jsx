import React from 'react';

function TodoItem({ tasks, deleteTask, editTask }) {
  return (
    <ul>
      {tasks.length === 0 && <p>no tasks added</p>}
      {tasks.map((task) => (
        <li key={task.id} style={{ textDecoration: task.completed ? 'line-through' : 'none'}}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <button onClick={()=>deleteTask(task.id)}>Delete</button>
          <button onClick={()=>editTask(task.id)}>Edit</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoItem;
