import { Task } from '../models/Task.js';

// Get all tasks
export const getTasks = async (req, res) => {
  try {
    const { projectId, assignedToId, status, priority } = req.query;
    let query = {};
    if (projectId) query.projectId = projectId;
    if (assignedToId) query.assignedToId = assignedToId;
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const tasks = await Task.find(query);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a task
export const createTask = async (req, res) => {
  try {
    console.log('CREATE TASK BODY:', req.body);

    const newObj = new Task(req.body);
    const savedObj = await newObj.save();

    res.status(201).json(savedObj);
  } catch (error) {
    console.error('CREATE TASK ERROR:', error);

    res.status(400).json({
      message: 'Failed to create task',
      error: error.message
    });
  }
};

// Update a task
export const updateTask = async (req, res) => {
  try {
    const updatedObj = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedObj);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a task
export const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
