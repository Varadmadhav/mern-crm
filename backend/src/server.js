import app from './app.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB, then start the server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to Database successfully');
    
    // Drop legacy unique index if it exists
    mongoose.connection.db.collection('projects').dropIndex('code_1')
      .then(() => console.log('Dropped legacy projects code_1 index'))
      .catch(() => {}); // Ignore if the index doesn't exist

    app.listen(PORT, () => {
      console.log(`Server running and listening on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });