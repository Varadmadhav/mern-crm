import { Admin } from '../models/Admin.js';
import { ApiError } from '../utils/ApiError.js';

export const getAdminProfile = async (id) => {
  const admin = await Admin.findById(id).select('-password');
  if (!admin) {
    throw new ApiError(404, 'Admin not found');
  }
  return admin;
};
