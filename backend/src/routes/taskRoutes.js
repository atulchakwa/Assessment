const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { taskSchema, validate } = require('../middleware/zod');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.post('/', validate(taskSchema), taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/all', authorize('admin'), taskController.getAllTasks);
router.get('/:id', taskController.getTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;