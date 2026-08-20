import { Notification } from '../models/Notification.js';

// Get notifications for a client
export const getNotifications = async (req, res) => {
  try {
    let { clientId } = req.params;
    
    // Check if clientId is actually a User ID (from frontend), map to Client ID
    const { User } = await import('../models/User.js');
    const { Client } = await import('../models/Client.js');
    const userDoc = await User.findById(clientId).catch(() => null);
    if (userDoc) {
      const clientDoc = await Client.findOne({ email: userDoc.email });
      if (clientDoc) clientId = clientDoc._id.toString();
    }

    const notifications = await Notification.find({ clientId }).sort({ timestamp: -1 });
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a new notification
export const createNotification = async (req, res) => {
  try {
    let { clientId, type, message, relatedId } = req.body;
    
    const { User } = await import('../models/User.js');
    const { Client } = await import('../models/Client.js');
    const userDoc = await User.findById(clientId).catch(() => null);
    if (userDoc) {
      const clientDoc = await Client.findOne({ email: userDoc.email });
      if (clientDoc) clientId = clientDoc._id.toString();
    }

    const newNotification = new Notification({
      clientId,
      type,
      message,
      relatedId
    });
    const savedNotification = await newNotification.save();
    res.status(201).json(savedNotification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Mark all notifications as read for a client
export const markAllAsRead = async (req, res) => {
  try {
    let { clientId } = req.params;

    const { User } = await import('../models/User.js');
    const { Client } = await import('../models/Client.js');
    const userDoc = await User.findById(clientId).catch(() => null);
    if (userDoc) {
      const clientDoc = await Client.findOne({ email: userDoc.email });
      if (clientDoc) clientId = clientDoc._id.toString();
    }

    await Notification.updateMany(
      { clientId, read: false },
      { $set: { read: true } }
    );
    res.status(200).json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
