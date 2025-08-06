import React, { useState } from 'react';
import { updateTask, deleteTask as apiDeleteTask } from '../services/api';
import '../styles/TaskItem.css';

function TaskItem({ task, onUpdated, onDeleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title || '');
  const [description, setDescription] = useState(task.description || '');
  const [completed, setCompleted] = useState(!!task.completed);
  const [loading, setLoading] = useState(false);

  const displayedTitle = isEditing ? title : (task.title ?? title);
  const displayedDescription = isEditing ? description : (task.description ?? description);

  const handleSave = async () => {
    if (!title.trim()) return alert('Title is required');
    setLoading(true);
    try {
      const payload = {
        title,
        description,
        completed: completed ? 1 : 0,
      };
      await updateTask(task.id, payload);
      onUpdated(task.id, {
        id: task.id,
        title,
        description,
        completed: completed ? 1 : 0,
      });
      setIsEditing(false);
    } catch (err) {
      console.error('Update error:', err.response?.data || err.message);
      alert('Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await apiDeleteTask(task.id);
      onDeleted(task.id);
    } catch (err) {
      console.error('Delete error:', err.response?.data || err.message);
      alert('Delete failed');
    }
  };

  const toggleCompleted = async () => {
    const newCompleted = !completed;
    setCompleted(newCompleted);
    try {
      await updateTask(task.id, { title: title || task.title, description: description || task.description, completed: newCompleted ? 1 : 0 });
      onUpdated(task.id, { id: task.id, title: title || task.title, description: description || task.description, completed: newCompleted ? 1 : 0 });
    } catch (err) {
      console.error('Toggle error:', err.response?.data || err.message);
      alert('Update failed');
      setCompleted(newCompleted);
    }
  };

  if (isEditing) {
    return (
      <li className={`taskitem-listitem ${completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}>
        <div className={`taskitem-left ${isEditing ? 'editing' : ''}`}>
          <input
            className="taskitem-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
            placeholder="Title"
          />
          <textarea
            className="taskitem-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            placeholder="Description (optional)"
          />
        </div>

        <div className="taskitem-actions">
          <button className="taskitem-savebtn" onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button className="taskitem-cancelbtn" onClick={() => setIsEditing(false)} disabled={loading}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`taskitem-listitem ${completed ? 'completed' : ''}`}>
      <div className="taskitem-left">
        <label className="custom-checkbox">
          <input
            type="checkbox"
            checked={completed}
            onChange={toggleCompleted}
            disabled={loading}
          />
          <span className="checkmark" aria-hidden="true" />
        </label>

        <div className="taskitem-main">
          <div className="taskitem-title">{displayedTitle}</div>
          {displayedDescription && <div className="taskitem-description">{displayedDescription}</div>}
        </div>
      </div>

      <div className="taskitem-actions">
        <button className="taskitem-editbtn" onClick={() => setIsEditing(true)} disabled={loading}>
          Edit
        </button>
        <button className="taskitem-deletebtn" onClick={handleDelete} disabled={loading}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
