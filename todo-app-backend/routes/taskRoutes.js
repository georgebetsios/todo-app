const express = require('express');
const router = express.Router();
const { getTasks, addTask, updateTask, deleteTask } = require('../controllers/taskController');
const authenticateToken = require('../middleware/authenticateToken');
const { validateTask } = require('../middleware/validation');

router.get('/', authenticateToken, getTasks);
router.post('/', authenticateToken, validateTask, addTask);
router.put('/:id', authenticateToken, validateTask, updateTask);
router.delete('/:id', authenticateToken, deleteTask);

module.exports = router;
