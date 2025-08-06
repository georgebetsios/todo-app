const db = require('../models/db');

exports.getTasks = async (req, res) => {
  try {
    const [tasks] = await db.query('SELECT * FROM tasks WHERE user_id = ?', [req.user.id]);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.addTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const [result] = await db.query(
      'INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)',
      [req.user.id, title, description]
    );
    res.json({ message: 'Task added', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const [result] = await db.query(
      'UPDATE tasks SET title=?, description=?, completed=? WHERE id=? AND user_id=?',
      [title, description, completed, req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Task not found or not authorized' });
    }

    res.json({ success: true, id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM tasks WHERE id=? AND user_id=?',
      [req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Task not found or not authorized' });
    }

    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
