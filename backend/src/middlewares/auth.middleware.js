import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { Admin } from '../models/Admin.js';
import { User } from '../models/User.js';
import { asyncHandler } from './asyncHandler.js';

export const authMiddleware = asyncHandler(async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    throw new ApiError(401, 'Not authorized, token missing');
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    
    // Find in general User collection first
    let account = await User.findById(decoded.id).select('-password');
    let isUserCollection = true;

    // Fallback to Admin collection
    if (!account) {
      account = await Admin.findById(decoded.id).select('-password');
      isUserCollection = false;
    }

    if (!account) {
      throw new ApiError(401, 'Not authorized, user not found');
    }

    if (isUserCollection && account.status && account.status !== 'active') {
      throw new ApiError(403, 'Account is disabled');
    }
    if (!isUserCollection && account.isActive === false) {
      throw new ApiError(403, 'Account is disabled');
    }

    req.user = account;
    next();
  } catch (error) {
    throw new ApiError(401, 'Not authorized, token failed');
  }
});
