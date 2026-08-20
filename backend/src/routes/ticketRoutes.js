import express from 'express';
import Ticket from '../models/Ticket.js';

const router = express.Router();

// GET tickets role-aware
router.get('/', async (req, res) => {
  try {
    const { role, userId } = req.query;
    let query = {};

    if (role === 'client') {
      query.clientId = userId;
    } else if (role === 'developer') {
      query.$or = [{ assignedTo: userId }, { assignedTo: null }];
    }

    const tickets = await Ticket.find(query).sort({ updatedAt: -1 });
    res.status(200).json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create ticket
router.post('/', async (req, res) => {
  try {
    const newTicket = new Ticket(req.body);
    const savedTicket = await newTicket.save();
    res.status(201).json(savedTicket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST reply to a ticket thread
router.post('/:id/reply', async (req, res) => {
  try {
    const { message, attachmentUrl, sender, senderId, senderRole } = req.body;
    
    // Fixed: Use findById to correctly target MongoDB _id
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    ticket.thread.push({
      sender: sender || 'User',
      senderId: senderId || 'unknown',
      senderRole: senderRole || 'client',
      message,
      attachmentUrl: attachmentUrl || null,
      timestamp: new Date()
    });
    
    ticket.updatedDate = new Date().toISOString().split('T')[0];
    const updatedTicket = await ticket.save();
    
    // Notification logic
    if (senderRole !== 'client' && ticket.clientId) {
      try {
        const { Notification } = await import('../models/Notification.js');
        const { User } = await import('../models/User.js');
        const { Client } = await import('../models/Client.js');
        
        let targetClientId = ticket.clientId.toString();
        const userDoc = await User.findById(targetClientId).catch(() => null);
        if (userDoc) {
          const clientDoc = await Client.findOne({ email: userDoc.email });
          if (clientDoc) targetClientId = clientDoc._id.toString();
        }

        const notif = new Notification({
          clientId: targetClientId,
          type: 'ticket',
          message: `New reply from ${sender || 'Admin'} on your ticket: "${ticket.subject}"`,
          relatedId: ticket._id.toString()
        });
        await notif.save();
      } catch (err) {
        console.error('Failed to create notification:', err);
      }
    }
    
    res.status(200).json(updatedTicket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;