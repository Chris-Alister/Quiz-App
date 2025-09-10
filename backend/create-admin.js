// Script to create an admin user for the quiz app
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/quiz';

async function createAdmin() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  const username = 'admin';
  const password = 'admin123';
  const hash = await bcrypt.hash(password, 10);
  let user = await User.findOne({ username });
  if (!user) {
    user = await User.create({ username, password: hash, isAdmin: true });
    console.log('Admin user created:', username, password);
  } else {
    user.isAdmin = true;
    user.password = hash;
    await user.save();
    console.log('Admin user updated:', username, password);
  }
  mongoose.disconnect();
}

createAdmin();
