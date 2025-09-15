import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TodoList from './Components/TodoList';
import TodoItem from './Components/TodoItem';

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (title, description) => {
    const newTodo = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };
    setTasks([...tasks, newTodo]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id) => {
    const taskToEdit = tasks.find((t) => t.id === id);
    const newTitle = prompt("Edit title", taskToEdit.title);
    const newDesc = prompt("Edit description", taskToEdit.description);
    if (newTitle !== null && newDesc !== null) {
      setTasks(tasks.map((t) =>
        t.id === id ? { ...t, title: newTitle, description: newDesc } : t
      ));
    }
  };

  return (
    <div className="App">
      <BrowserRouter>
        <nav>
          <Link to="/TodoList">Todolist || </Link>
          <Link to="/TodoItem">Todoitem</Link>
        </nav>
        <Routes>
          <Route path="/TodoList" element={<TodoList addTask={addTask} />} />
          <Route path="/TodoItem" element={<TodoItem 
          tasks={tasks} 
          deleteTask={deleteTask}
          editTask={editTask} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
