import { asyncHandler } from '../middlewares/asyncHandler.js';
import { getAdminProfile } from '../services/admin.service.js';

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      userType: req.user.userType || 'admin'
    }
  });
});
