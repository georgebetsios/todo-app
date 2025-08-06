import React, { useState, useEffect } from 'react';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import { getTasks } from '../services/api';
import '../styles/TaskList.css';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getTasks();
      setTasks(res.data || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleTaskAdded = (t) => {
    setTasks(prev => [...prev, t]);
  };

  const handleUpdated = (id, updatedTask) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updatedTask } : t)));
  };

  const handleDeleted = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="tasklist-container">
      <h2>Your Tasks</h2>
      <TaskForm onTaskAdded={handleTaskAdded} />
      <ul className="tasklist-list">
        {tasks.length === 0 ? (
          <p>No tasks yet. Start by adding one!</p>
        ) : (
          tasks.map((t) => (
            <TaskItem
              key={t.id}
              task={t}
              onUpdated={handleUpdated}
              onDeleted={handleDeleted}
            />
          ))
        )}
      </ul>
    </div>
  );
}

export default TaskList;
