import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  interestedService: { type: String, required: true },
  dealValue: { type: Number, required: true },
  assignedSalesId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  expectedClosingDate: { type: Date },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  status: { type: String, enum: ['Lead', 'Contacted', 'Interested', 'Meeting', 'Proposal', 'Negotiation', 'Won', 'Lost'], default: 'Lead' },
  notes: { type: String }
}, { timestamps: true });

export const Lead = mongoose.model('Lead', leadSchema);
