import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  clientId: { type: String, required: true },
  type: { type: String, enum: ['invoice', 'ticket', 'file', 'general'], default: 'general' },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  relatedId: { type: String, default: null },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

export const Notification = mongoose.model('Notification', notificationSchema);
