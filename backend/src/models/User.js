import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  userType: { type: String, enum: ['admin', 'employee', 'client'], required: true },
  role: { type: String }, // 'manager', 'developer', 'sales'
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  password: { type: String },
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);