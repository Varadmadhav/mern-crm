import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  type: {
    type: String,
  },
  size: {
    type: Number, // in bytes
  },
  projectId: {
    type: String, // Optional, if the file belongs to a specific project
    default: null,
  },
  projectName: {
    type: String,
    default: null,
  },
  uploadedBy: {
    type: String, // Client ID or User ID
    required: true,
  },
  uploadedByName: {
    type: String, // Client Name or User Name
    default: null,
  },
  uploadedDate: {
    type: Date,
    default: Date.now,
  },
  visibleTo: [{
    type: String,
    enum: ['all', 'client', 'developer', 'manager', 'admin'],
    default: 'all'
  }]
}, { timestamps: true });

const File = mongoose.model('File', fileSchema);
export default File;
