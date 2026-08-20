import { Attendance } from '../models/Attendance.js';

// Get attendance logs for the logged-in user
export const getAttendance = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const records = await Attendance.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Clock In
export const clockIn = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { date, checkInTimestamp, checkInTime, status } = req.body;

    const newAttendance = new Attendance({
      userId,
      date,
      checkInTimestamp,
      checkInTime,
      status: status || 'Present',
    });

    const savedRecord = await newAttendance.save();
    res.status(201).json(savedRecord);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Clock Out
export const clockOut = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { checkOutTime, checkOutTimestamp } = req.body;

    // Find the active attendance record for today that hasn't checked out yet
    const todayStr = new Date().toISOString().split('T')[0];

    const record = await Attendance.findOne({
      userId,
      date: { $regex: `^${todayStr}` },
      checkOutTimestamp: { $in: [null, undefined] },
    });

    if (!record) {
      return res.status(404).json({ error: 'No active clock-in found for today' });
    }

    record.checkOutTime = checkOutTime;
    record.checkOutTimestamp = checkOutTimestamp;
    record.status = 'Completed';

    const updatedRecord = await record.save();
    res.status(200).json(updatedRecord);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete Attendance Record
export const deleteAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    await Attendance.findByIdAndDelete(id);
    res.status(200).json({ message: 'Attendance record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all attendance logs (for Admin and Manager)
export const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({}).sort({ createdAt: -1 });
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};