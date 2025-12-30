// backend/testAuth.js - Run this to test auth
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const testAuth = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI);
    console.log('✅ MongoDB connected\n');

    // Test 1: Create a test user
    console.log('📝 Test 1: Creating test user...');
    
    // Delete if exists
    await User.deleteOne({ email: 'test@test.com' });
    
    const testUser = await User.create({
      name: 'Test User',
      email: 'test@test.com',
      password: 'test123'
    });
    
    console.log('✅ User created:', {
      id: testUser._id,
      name: testUser.name,
      email: testUser.email,
      hasPassword: !!testUser.password,
      passwordLength: testUser.password ? testUser.password.length : 0
    });

    // Test 2: Fetch user with password
    console.log('\n📝 Test 2: Fetching user with password...');
    const userWithPassword = await User.findOne({ email: 'test@test.com' }).select('+password');
    
    console.log('✅ User fetched:', {
      id: userWithPassword._id,
      email: userWithPassword.email,
      hasPassword: !!userWithPassword.password,
      passwordIsHashed: userWithPassword.password?.length > 20,
      passwordStart: userWithPassword.password?.substring(0, 10) + '...'
    });

    // Test 3: Compare password
    console.log('\n📝 Test 3: Testing password comparison...');
    const isMatch = await userWithPassword.comparePassword('test123');
    console.log('✅ Password match:', isMatch);

    if (!isMatch) {
      console.log('❌ Password comparison failed!');
      console.log('This means the comparePassword method is not working correctly.');
    } else {
      console.log('✅ All tests passed! Auth should work now.');
      console.log('\n🎯 Try logging in with:');
      console.log('   Email: test@test.com');
      console.log('   Password: test123');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  }
};

testAuth();