import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: String, // Stored as ISO string or YYYY-MM-DD
      required: true,
    },
    checkInTimestamp: {
      type: Number,
      required: true,
    },
    checkInTime: {
      type: String,
      required: true,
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
      enum: ['Present', 'Completed'],
      default: 'Present',
    },
  },
  { timestamps: true }
);

export const Attendance = mongoose.model('Attendance', attendanceSchema);