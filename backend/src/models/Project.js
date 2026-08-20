import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  projectName: { type: String, required: true },
  description: { type: String },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  projectType: { type: String, required: true },
  managerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  developerIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  salesRepId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startDate: { type: Date },
  deadline: { type: Date },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  status: { type: String, enum: ['Not Started', 'Planning', 'In Progress', 'Testing', 'On Hold', 'Completed'], default: 'Not Started' },
  progress: { type: Number, min: 0, max: 100, default: 0 }
}, { timestamps: true });

export const Project = mongoose.model('Project', projectSchema);