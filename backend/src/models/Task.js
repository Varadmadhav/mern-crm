import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  taskName: { type: String, required: true },
  description: { type: String },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  assignedToId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['To Do', 'In Progress', 'Review', 'Completed', 'Cancelled'], default: 'To Do' }
}, { timestamps: true });

export const Task = mongoose.model('Task', taskSchema);
