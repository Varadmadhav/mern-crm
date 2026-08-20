import mongoose from 'mongoose';

const threadSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  senderId: { type: String, required: true },
  senderRole: { type: String, required: true },
  message: { type: String, required: true },
  attachmentUrl: { type: String, default: null },
  timestamp: { type: Date, default: Date.now }
});

const ticketSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  description: { type: String, required: true },
  projectId: { type: String, default: null },
  priority: { type: String, default: 'Medium' },
  status: { type: String, default: 'Open' },
  clientId: { type: String, required: true },
  assignedTo: { type: String, default: null },
  updatedDate: { type: String },
  thread: [threadSchema]
}, { timestamps: true });

const Ticket = mongoose.model('Ticket', ticketSchema);
export default Ticket; // or export default Ticket; depending on your setup