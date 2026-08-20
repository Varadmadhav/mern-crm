import { User } from '../models/User.js';
import { Client } from '../models/Client.js';
import { hashPassword } from '../utils/password.js';

// Get all users
export const getUsers = async (req, res) => {
  try {
    const { role, status, userType } = req.query;
    let query = {};
    if (role) query.role = role;
    if (status) query.status = status;
    if (userType) query.userType = userType;

    const users = await User.find(query).select('-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a user
export const createUser = async (req, res) => {
  try {
    const userData = { ...req.body };
    if (userData.password) {
      userData.password = await hashPassword(userData.password);
    } else {
      userData.password = await hashPassword('Employee@123');
    }
    const newUser = new User(userData);
    const savedUser = await newUser.save();

    // Auto-create Client record if userType is client
    if (userData.userType === 'client') {
      const clientExists = await Client.findOne({ email: userData.email });
      if (!clientExists) {
        await Client.create({
          companyName: userData.companyName || userData.name,
          contactPerson: userData.name,
          email: userData.email,
          phone: userData.phone || 'N/A',
          industry: 'N/A',
          status: userData.status || 'active'
        });
      }
    }

    const userResponse = savedUser.toObject();
    delete userResponse.password;
    res.status(201).json(userResponse);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update a user
export const updateUser = async (req, res) => {
  try {
    const userData = { ...req.body };
    const originalUser = await User.findById(req.params.id);

    if (userData.password) {
      userData.password = await hashPassword(userData.password);
    } else {
      delete userData.password;
    }
    const updatedUser = await User.findByIdAndUpdate(req.params.id, userData, { new: true }).select('-password');

    // Sync to Client if userType is client
    if (updatedUser && updatedUser.userType === 'client' && originalUser) {
      await Client.findOneAndUpdate(
        { email: originalUser.email },
        {
          contactPerson: updatedUser.name,
          email: updatedUser.email,
          phone: updatedUser.phone,
          companyName: userData.companyName || updatedUser.name,
          status: updatedUser.status
        },
        { new: true }
      );
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a user
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (user && user.userType === 'client') {
      await Client.deleteOne({ email: user.email });
    }
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get logged-in user profile
export const getUserProfile = async (req, res) => {
  try {
    // req.user.id comes from your authMiddleware
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};