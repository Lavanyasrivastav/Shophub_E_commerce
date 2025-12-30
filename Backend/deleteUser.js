// backend/deleteUser.js
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const deleteUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Replace with the email that's having issues
    const email = 'y@gmail.com'; // ← Change this to your email
    
    const result = await User.deleteOne({ email });
    
    if (result.deletedCount > 0) {
      console.log(`✅ Successfully deleted user: ${email}`);
      console.log('You can now register again with this email');
    } else {
      console.log(`❌ User not found: ${email}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

deleteUser();