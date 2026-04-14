// Seed script to populate database with test data
// Usage: node seed.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => {
  console.error('❌ MongoDB connection error:', err);
  process.exit(1);
});

// Models
const User = require('./models/User');
const TrackingData = require('./models/TrackingData');

// Test data
const testUser = {
  email: 'demo@example.com',
  password: 'demo123456'
};

const testTrackingData = [
  {
    date: new Date('2026-03-01'),
    dailyStats: {
      productive: 25200,
      distracting: 7200
    },
    siteStats: new Map([
      ['github.com', { time: 10800, visits: 25, lastVisit: new Date('2026-03-01T16:30:00Z') }],
      ['stackoverflow.com', { time: 7200, visits: 15, lastVisit: new Date('2026-03-01T15:45:00Z') }],
      ['docs.google.com', { time: 5400, visits: 10, lastVisit: new Date('2026-03-01T14:20:00Z') }],
      ['youtube.com', { time: 3600, visits: 8, lastVisit: new Date('2026-03-01T17:00:00Z') }],
      ['reddit.com', { time: 1800, visits: 12, lastVisit: new Date('2026-03-01T13:30:00Z') }]
    ])
  },
  {
    date: new Date('2026-02-29'),
    dailyStats: {
      productive: 21600,
      distracting: 5400
    },
    siteStats: new Map([
      ['github.com', { time: 9000, visits: 20, lastVisit: new Date('2026-02-29T16:00:00Z') }],
      ['stackoverflow.com', { time: 6300, visits: 12, lastVisit: new Date('2026-02-29T15:00:00Z') }],
      ['medium.com', { time: 4500, visits: 8, lastVisit: new Date('2026-02-29T14:00:00Z') }],
      ['youtube.com', { time: 2700, visits: 6, lastVisit: new Date('2026-02-29T17:00:00Z') }]
    ])
  },
  {
    date: new Date('2026-02-28'),
    dailyStats: {
      productive: 28800,
      distracting: 3600
    },
    siteStats: new Map([
      ['github.com', { time: 12600, visits: 30, lastVisit: new Date('2026-02-28T17:00:00Z') }],
      ['vscode.dev', { time: 7200, visits: 15, lastVisit: new Date('2026-02-28T16:00:00Z') }],
      ['stackoverflow.com', { time: 5400, visits: 18, lastVisit: new Date('2026-02-28T15:00:00Z') }],
      ['notion.so', { time: 3600, visits: 8, lastVisit: new Date('2026-02-28T14:00:00Z') }]
    ])
  }
];

async function seed() {
  try {
    console.log('🌱 Starting database seed...\n');
    
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await TrackingData.deleteMany({});
    console.log('✅ Cleared\n');
    
    // Create test user
    console.log('👤 Creating test user...');
    const user = await User.create(testUser);
    console.log(`✅ User created: ${user.email}\n`);
    
    // Create tracking data
    console.log('📊 Creating tracking data...');
    for (const data of testTrackingData) {
      await TrackingData.create({
        user: user._id,
        ...data
      });
      console.log(`✅ Added data for ${data.date.toDateString()}`);
    }
    console.log('\n✅ All tracking data created\n');
    
    // Summary
    console.log('📋 Seed Summary:');
    console.log('================');
    console.log(`Email: ${testUser.email}`);
    console.log(`Password: ${testUser.password}`);
    console.log(`User ID: ${user._id}`);
    console.log(`Tracking records: ${testTrackingData.length}`);
    console.log('\n✨ Database seeded successfully!');
    console.log('\n🚀 You can now:');
    console.log(`   1. Login with: ${testUser.email} / ${testUser.password}`);
    console.log('   2. View the pre-populated tracking data');
    console.log('   3. Generate reports for the last 3 days');
    
  } catch (error) {
    console.error('❌ Seed error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
    process.exit(0);
  }
}

// Run seed
seed();
