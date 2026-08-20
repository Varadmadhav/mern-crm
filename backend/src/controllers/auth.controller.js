import { asyncHandler } from '../middlewares/asyncHandler.js';
import { loginAdmin } from '../services/auth.service.js';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  const data = await loginAdmin(email, password);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    token: data.token,
    user: data.user 
  });
});