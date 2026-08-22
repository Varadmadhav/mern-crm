import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { Admin } from '../models/Admin.js';
import { User } from '../models/User.js';
import { asyncHandler } from './asyncHandler.js';

export const authMiddleware = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    throw new ApiError(401, 'Not authorized, token missing');
  }

  let decoded;

  try {
    decoded = jwt.verify(token, env.JWT_SECRET);
  } catch (error) {
    throw new ApiError(401, 'Not authorized, token failed');
  }

  // ============================================================
  // FIND ACCOUNT
  // ============================================================

  let account = await User.findById(decoded.id).select('-password');
  let userModel = 'User';

  // Fallback to separate Admin collection
  if (!account) {
    account = await Admin.findById(decoded.id).select('-password');
    userModel = 'Admin';
  }

  if (!account) {
    throw new ApiError(401, 'Not authorized, user not found');
  }

  // ============================================================
  // CHECK ACCOUNT STATUS
  // ============================================================

  if (userModel === 'User' && account.status !== 'active') {
    throw new ApiError(403, 'Account is disabled');
  }

  if (userModel === 'Admin' && account.isActive === false) {
    throw new ApiError(403, 'Account is disabled');
  }

  // ============================================================
  // ATTACH AUTHENTICATED ACCOUNT
  // ============================================================

  req.user = account;

  // Important:
  // Tells controllers whether req.user came from User or Admin
  req.userModel = userModel;

  next();
});