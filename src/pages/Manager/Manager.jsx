import React, { useState } from 'react';
import './Manager.css';

const Manager = () => {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Add new task
  const addTask = () => {
    if (newTaskTitle.trim() === '') return;
    const newTask = { id: Date.now(), title: newTaskTitle, status: 'in-progress' };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  // Update task status (toggle between in-progress and completed)
  const updateTaskStatus = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, status: task.status === 'in-progress' ? 'completed' : 'in-progress' }
        : task
    );
    setTasks(updatedTasks);
  };

  // Delete task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

  const totalTasks = tasks.length;
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress').length;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;

  return (
    <div className='manager'>
      <div className='manager-menu'>
        <h1>Entity Manager</h1>
        <p>Complete CRUD operations with the Task entity</p>
        <div className="new-task">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Enter task title"
          />
          <button onClick={addTask}> + Add Task</button>
        </div>
      </div>

      

      <div className="feature">
        <div className="feature-list">
          <p>Total Tasks</p>
          <h1>{totalTasks}</h1>
        </div>
        <div className="feature-list">
          <p>In Progress</p>
          <h1>{inProgressTasks}</h1>
        </div>
        <div className="feature-list">
          <p>Completed</p>
          <h1>{completedTasks}</h1>
        </div>
      </div>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className={`task-item ${task.status}`}>
            <span>{task.title}</span>
            <button onClick={() => updateTaskStatus(task.id)}>
              {task.status === 'in-progress' ? 'Complete' : 'Undo'}
            </button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Manager;
