import app from './src/app.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

const connectDB = async (retries = 3) => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected (QR System)');
  } catch (err) {
    if (retries > 0) {
      console.log(`❌ MongoDB Connection Failed. Retrying... (${retries} left)`);
      setTimeout(() => connectDB(retries - 1), 2000);
    } else {
      console.error('❌ MongoDB Final Failure:', err.message);
      process.exit(1);
    }
  }
};

if (process.env.NODE_ENV !== 'test') {
  connectDB();
}

const server = app.listen(PORT, () => {
  console.log(`🚀 QR Ticket Server running on port ${PORT}`);
});

process.on('SIGTERM', () => {
  server.close(() => {
    mongoose.connection.close();
    process.exit(0);
  });
});
