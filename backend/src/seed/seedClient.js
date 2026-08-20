import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { hashPassword } from '../utils/password.js';
import mongoose from 'mongoose';

const seedClient = async () => {
  try {
    await connectDB();
    const email = 'client@unexpected.com';
    const existing = await User.findOne({ email });

    if (!existing) {
      const hashedPassword = await hashPassword('Unexpected@123');
      const newClient = new User({
        name: 'Client Name',
        email: email,
        password: hashedPassword,
        userType: 'client',
        role: 'client',
        status: 'active'
      });
      await newClient.save();
      console.log('Client seeded successfully.');
    } else {
      console.log('Client already exists.');
    }
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
  } finally {
    await mongoose.connection.close();
  }
};

seedClient();
