require('dotenv').config();
const mongoose = require('mongoose');
const Destination = require('./models/Destination');
const User = require('./models/User'); // Import the User model

const destinationData = [
  {
    name: 'Netarhat',
    slug: 'netarhat',
    shortDescription: 'Hill station and sunset point',
    longDescription: 'Netarhat is known as the "Queen of Chotanagpur".',
    images: [],
    location: { type: 'Point', coordinates: [84.2379, 23.5528] },
    tags: ['nature', 'hill', 'sunset'],
    avgVisitHours: 4
  },
  {
    name: 'Hundru Falls',
    slug: 'hundru-falls',
    shortDescription: 'Scenic waterfall',
    longDescription: 'A major waterfall on the Subarnarekha River.',
    images: [],
    location: { type: 'Point', coordinates: [85.3113, 23.7004] },
    tags: ['waterfall', 'nature'],
    avgVisitHours: 2
  },
  {
    name: 'Betla National Park',
    slug: 'betla',
    shortDescription: 'Tiger reserve & forest',
    longDescription: 'Betla National Park is part of Palamu tiger reserve.',
    images: [],
    location: { type: 'Point', coordinates: [84.4036, 24.1010] },
    tags: ['wildlife', 'forest', 'ecotourism'],
    avgVisitHours: 6
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/sih_test');
    console.log('Connected to Mongo. Seeding...');

    // Clear existing data
    await Destination.deleteMany({});
    await User.deleteMany({});

    // Seed Destinations
    await Destination.insertMany(destinationData);
    console.log('Seeded destinations');

    // Seed Admin User
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'password123', // The pre-save hook on the User model will hash this
      role: 'admin'
    });
    console.log('Admin user seeded:', adminUser.email);

    // Exit the process
    console.log('Database seeding complete.');
    process.exit(0);
  } catch (err) {
    console.error('Error during seeding:', err);
    process.exit(1);
  }
}

seedDatabase();