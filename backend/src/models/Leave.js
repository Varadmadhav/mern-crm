import mongoose from 'mongoose';

const leaveSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Kept for backward compatibility
    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    // Actual person who approved/rejected the leave
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'processedByModel',
      default: null,
    },

    processedByModel: {
      type: String,
      enum: ['User', 'Admin'],
      default: null,
    },

    processedAt: {
      type: Date,
      default: null,
    },

    leaveType: {
      type: String,
      enum: [
        'Casual Leave',
        'Sick Leave',
        'Earned Leave',
        'Emergency Leave',
        'Other',
      ],
      required: true,
    },

    startDate: {
      type: String,
      required: true,
    },

    endDate: {
      type: String,
      required: true,
    },

    reason: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },

    managerComment: {
      type: String,
      default: '',
    },

    approvedAt: {
      type: Date,
      default: null,
    },

    rejectedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const Leave = mongoose.model('Leave', leaveSchema);