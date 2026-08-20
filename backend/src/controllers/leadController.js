import { Lead } from '../models/Lead.js';

// Get leads assigned to the logged-in user
export const getMyLeads = async (req, res) => {
  try {
    // Assuming your auth middleware attaches the user object to req.user
    const userId = req.user?.id || req.user?._id;

    const leads = await Lead.find({ assignedSalesId: userId });
    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all leads
export const getLeads = async (req, res) => {
  try {
    const { status, priority, assignedSalesId } = req.query;
    let query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assignedSalesId) query.assignedSalesId = assignedSalesId;

    const leads = await Lead.find(query);
    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a lead
export const createLead = async (req, res) => {
  try {
    const newLead = new Lead(req.body);
    const savedLead = await newLead.save();
    res.status(201).json(savedLead);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update a lead
export const updateLead = async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedLead);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a lead
export const deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Lead deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};