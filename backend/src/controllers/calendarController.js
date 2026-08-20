import { CalendarEvent } from '../models/CalendarEvent.js';

// Get all calendar events
export const getCalendarEvents = async (req, res) => {
  try {
    const { eventType, assignedToId, projectId, clientId } = req.query;
    let query = {};
    if (eventType) query.eventType = eventType;
    if (assignedToId) query.assignedToId = assignedToId;
    if (projectId) query.projectId = projectId;
    if (clientId) query.clientId = clientId;

    const events = await CalendarEvent.find(query);
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a calendar event
export const createCalendarEvent = async (req, res) => {
  try {
    const newEvent = new CalendarEvent(req.body);
    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update a calendar event
export const updateCalendarEvent = async (req, res) => {
  try {
    const updatedEvent = await CalendarEvent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedEvent);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a calendar event
export const deleteCalendarEvent = async (req, res) => {
  try {
    await CalendarEvent.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Calendar event deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
