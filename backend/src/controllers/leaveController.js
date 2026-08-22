import { Leave } from '../models/Leave.js';
import { Attendance } from '../models/Attendance.js';

// ============================================================
// EMPLOYEE - APPLY FOR LEAVE
// ============================================================

export const applyLeave = async (req, res) => {
  try {
    const employeeId = req.user._id || req.user.id;

    const {
      leaveType,
      startDate,
      endDate,
      reason,
    } = req.body;

    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({
        message: 'All leave fields are required',
      });
    }

    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({
        message: 'End date cannot be before start date',
      });
    }

    // Check overlapping pending/approved leave
    const existingLeave = await Leave.findOne({
      employeeId,
      status: { $in: ['Pending', 'Approved'] },
      startDate: { $lte: endDate },
      endDate: { $gte: startDate },
    });

    if (existingLeave) {
      return res.status(400).json({
        message: 'You already have a pending or approved leave for these dates',
      });
    }

    const leave = await Leave.create({
      employeeId,
      leaveType,
      startDate,
      endDate,
      reason,
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      message: 'Leave application submitted successfully',
      leave,
    });
  } catch (error) {
    console.error('Apply leave error:', error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// ============================================================
// EMPLOYEE - GET OWN LEAVES
// ============================================================

export const getMyLeaves = async (req, res) => {
  try {
    const employeeId = req.user._id || req.user.id;

    const leaves = await Leave.find({
      employeeId,
    })
      .sort({ createdAt: -1 })
      .populate('employeeId', 'name email');

    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ============================================================
// MANAGER - GET PENDING LEAVES
// ============================================================

export const getPendingLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({
      status: 'Pending',
    })
      .sort({ createdAt: -1 })
      .populate('employeeId', 'name email');

    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ============================================================
// MANAGER - GET ALL LEAVES
// ============================================================

export const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({})
      .sort({ createdAt: -1 })
      .populate('employeeId', 'name email');

    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


export const approveLeave = async (req, res) => {
  try {
    const approverId = req.user._id || req.user.id;
    const approverModel = req.userModel || 'User';

    const { id } = req.params;

    const leave = await Leave.findById(id);

    if (!leave) {
      return res.status(404).json({
        message: 'Leave application not found',
      });
    }

    // ========================================================
    // PREVENT SELF-APPROVAL
    // ========================================================

    if (leave.employeeId && leave.employeeId.toString() === approverId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You cannot approve your own leave',
      });
    }

    if (leave.status !== 'Pending') {
      return res.status(400).json({
        message: `Leave is already ${leave.status}`,
      });
    }

    // ========================================================
    // APPROVAL
    // ========================================================

    leave.status = 'Approved';

    // Keep old managerId field working for User accounts
    if (approverModel === 'User') {
      leave.managerId = approverId;
    }

    // Actual person who processed the request
    leave.processedBy = approverId;
    leave.processedByModel = approverModel;
    leave.processedAt = new Date();

    leave.approvedAt = new Date();

    await leave.save();

    res.status(200).json({
      success: true,
      message: 'Leave approved successfully',
      leave,
    });
  } catch (error) {
    console.error('Approve leave error:', error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ============================================================
// MANAGER - REJECT LEAVE
// ============================================================

export const rejectLeave = async (req, res) => {
  try {
    const approverId = req.user._id || req.user.id;
    const approverModel = req.userModel || 'User';

    const { id } = req.params;
    const { managerComment } = req.body;

    const leave = await Leave.findById(id);

    if (!leave) {
      return res.status(404).json({
        message: 'Leave application not found',
      });
    }

    // ========================================================
    // PREVENT SELF-REJECTION
    // ========================================================

    if (leave.employeeId && leave.employeeId.toString() === approverId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You cannot reject your own leave',
      });
    }

    if (leave.status !== 'Pending') {
      return res.status(400).json({
        message: `Leave is already ${leave.status}`,
      });
    }

    // ========================================================
    // REJECTION
    // ========================================================

    leave.status = 'Rejected';

    // Keep old managerId field working for User accounts
    if (approverModel === 'User') {
      leave.managerId = approverId;
    }

    // Actual person who processed the request
    leave.processedBy = approverId;
    leave.processedByModel = approverModel;
    leave.processedAt = new Date();

    leave.managerComment = managerComment || '';
    leave.rejectedAt = new Date();

    await leave.save();

    res.status(200).json({
      success: true,
      message: 'Leave rejected',
      leave,
    });
  } catch (error) {
    console.error('Reject leave error:', error);

    res.status(500).json({
      message: error.message,
    });
  }
};