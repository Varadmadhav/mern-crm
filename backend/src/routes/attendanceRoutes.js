import express from 'express';
import {
  getAttendance,
  clockIn,
  clockOut,
  deleteAttendance,
  getAllAttendance,
  startBreak,
  endBreak,
} from '../controllers/attendanceController.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.route('/').get(authMiddleware, getAttendance);
router.get('/all', authMiddleware, getAllAttendance);
router.post('/clock-in', authMiddleware, clockIn);
router.patch('/clock-out', authMiddleware, clockOut);
router.patch('/break/start', authMiddleware, startBreak);
router.patch('/break/end', authMiddleware, endBreak);
router.delete('/:id', authMiddleware, deleteAttendance);

export default router;