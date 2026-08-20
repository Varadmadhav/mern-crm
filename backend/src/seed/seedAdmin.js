import { connectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';
import { hashPassword } from '../utils/password.js';
import { logger } from '../config/logger.js';
import mongoose from 'mongoose';

const seedAdmin = async () => {
  try {
    await connectDB();
    const adminEmail = 'admin@gmail.com';
    const existingAdmin = await Admin.findOne({ email: adminEmail });

    if (existingAdmin) {
      logger.info('Admin already exists. Skipping seeding.');
    } else {
      const hashedPassword = await hashPassword('Admin@123');
      const newAdmin = new Admin({
        name: 'Administrator',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
        isActive: true
      });
      await newAdmin.save();
      logger.info('Admin seeded successfully.');
    }
  } catch (error) {
    logger.error(`Seeding failed: ${error.message}`);
  } finally {
    await mongoose.connection.close();
    logger.info('Database connection closed.');
  }
};

seedAdmin();
