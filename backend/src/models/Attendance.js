import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    checkInTimestamp: {
      type: Number,
      default: null,
    },

    checkInTime: {
      type: String,
      default: null,
    },

    checkOutTimestamp: {
      type: Number,
      default: null,
    },

    checkOutTime: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: [
        'Present',
        'On Break',
        'Completed',
        'Leave',
        'Half Day',
        'Absent',
      ],
      default: 'Present',
    },

    currentBreakStartTimestamp: {
      type: Number,
      default: null,
    },

    totalBreakSeconds: {
      type: Number,
      default: 0,
    },

    leaveId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Leave',
      default: null,
    },
  },
  { timestamps: true }
);

// Prevent duplicate attendance for same employee/date
attendanceSchema.index(
  { userId: 1, date: 1 },
  { unique: true }
);

export const Attendance = mongoose.model(
  'Attendance',
  attendanceSchema
);