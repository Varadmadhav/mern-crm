import express from 'express';
import { getUsers, createUser, updateUser, deleteUser, getUserProfile } from '../controllers/userController.js';
import { authMiddleware } from '../middlewares/auth.middleware.js'; 
const router = express.Router();

router.route('/').get(getUsers).post(createUser);
router.route('/:id').put(updateUser).delete(deleteUser);
router.get('/profile', authMiddleware, getUserProfile);

export default router;