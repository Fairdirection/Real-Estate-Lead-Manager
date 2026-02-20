require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user.model');

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('DB connected for seeding');

    const username = 'adham';
    const password = 'adham2002';

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      console.log('User already exists. Updating password...');
      existingUser.password = password;
      await existingUser.save();
    } else {
      await User.create({ username, password });
      console.log('User created successfully');
    }

    console.log('Seeding completed');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedUser();
