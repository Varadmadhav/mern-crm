import express from 'express';
import { getNotifications, createNotification, markAllAsRead } from '../controllers/notificationController.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Require authentication for all notification routes
router.use(authMiddleware);

router.get('/:clientId', getNotifications);
router.post('/', createNotification);
router.put('/:clientId/read', markAllAsRead);

export default router;
