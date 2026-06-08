// controllers/taskController.js
const Task = require('../models/Task');

// CREATE a task
exports.createTask = async (req, res) => {
    try {
        const newTask = await Task.create({
            ...req.body,
            user: req.user.id // Assigns the task to the logged-in user automatically
        });
        res.status(201).json({ status: 'success', data: newTask });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
};

// READ tasks (Role-based: Admins see all, Users see only their own)
exports.getTasks = async (req, res) => {
    try {
        let filter = {};
        // If the user is NOT an admin, only search for their specific tasks
        if (req.user.role !== 'admin') {
            filter = { user: req.user.id };
        }

        const tasks = await Task.find(filter);
        res.status(200).json({ status: 'success', results: tasks.length, data: tasks });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// UPDATE a task
exports.updateTask = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ status: 'fail', message: 'Task not found' });

        // Ensure user owns the task OR is an admin
        if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ status: 'fail', message: 'Not authorized to update this task' });
        }

        task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ status: 'success', data: task });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
};

// DELETE a task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ status: 'fail', message: 'Task not found' });

        // Ensure user owns the task OR is an admin
        if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ status: 'fail', message: 'Not authorized to delete this task' });
        }

        await task.deleteOne();
        res.status(200).json({ status: 'success', message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};