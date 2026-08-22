import express from 'express';

import {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  getPendingLeaves,
  approveLeave,
  rejectLeave,
} from '../controllers/leaveController.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', authMiddleware, getAllLeaves);
router.post('/', authMiddleware, applyLeave);

router.get('/my', authMiddleware, getMyLeaves);

router.get('/pending', authMiddleware, getPendingLeaves);

router.patch('/:id/approve', authMiddleware, approveLeave);

router.patch('/:id/reject', authMiddleware, rejectLeave);

export default router;