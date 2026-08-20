import { User } from '../models/User.js';
import { Admin } from '../models/Admin.js';
import { comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/generateToken.js';
import { ApiError } from '../utils/ApiError.js';

export const loginAdmin = async (email, password) => {
  // 1. Try finding the account in the general User collection first
  let account = await User.findOne({ email });
  let isUserCollection = true;

  // 2. If not found in User, try finding in the Admin collection
  if (!account) {
    account = await Admin.findOne({ email });
    isUserCollection = false;
  }

  if (!account) {
    throw new ApiError(401, 'Invalid email or password');
  }

  // 3. Check status depending on which collection it came from
  if (isUserCollection && account.status && account.status !== 'active') {
    throw new ApiError(403, 'Account is disabled');
  }
  if (!isUserCollection && account.isActive === false) {
    throw new ApiError(403, 'Account is disabled');
  }

  // 4. Ensure password field exists
  if (!account.password) {
    throw new ApiError(401, 'Password not configured for this account');
  }

  // 5. Compare password
  const isPasswordMatch = await comparePassword(password, account.password);
  if (!isPasswordMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = generateToken({ id: account._id, role: account.role });

  return {
    token,
    user: {
      id: account._id,
      name: account.name,
      email: account.email,
      role: account.role
    }
  };
};