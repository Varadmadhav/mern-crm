import { Project } from '../models/Project.js';
import { Client } from '../models/Client.js';
import { User } from '../models/User.js';

// Get all projects
export const getProjects = async (req, res) => {
  try {
    const { status, priority, clientId, userId } = req.query;
    let query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (clientId) query.clientId = clientId;

    if (userId) {
      const user = await User.findById(userId);
      if (user && user.role === 'client') {
        const client = await Client.findOne({ email: user.email });
        if (client) {
          query.clientId = client._id;
        } else {
          return res.status(200).json([]);
        }
      }
    }

    const projects = await Project.find(query);
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a project
export const createProject = async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update a project
export const updateProject = async (req, res) => {
  try {
    const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedProject);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a project
export const deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};