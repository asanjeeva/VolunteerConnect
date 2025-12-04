const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Load models
const Event = require('./models/Event');
const User = require('./models/User');
const Signup = require('./models/Signup');

// Connect to DB
mongoose.connect(process.env.MONGODB_URI);

// Sample events data
const events = [
  {
    title: 'Community Park Cleanup',
    description: 'Join us for a morning of cleaning and beautifying Central Park. We will be picking up litter, planting flowers, and maintaining the walking trails. All supplies will be provided. This is a great opportunity to meet fellow community members while making a positive impact on our shared green spaces.',
    mission: 'To create cleaner, more beautiful public spaces for our community to enjoy.',
    volunteerType: 'Environmental',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    startTime: '9:00 AM',
    endTime: '12:00 PM',
    location: {
      address: '123 Park Avenue',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701'
    },
    hoursNeeded: 3,
    spotsAvailable: 25,
    spotsTotal: 30,
    organization: 'Green Springfield Initiative',
    contactEmail: 'parks@greenspringfield.org',
    requirements: ['Wear comfortable clothes', 'Bring water bottle', 'Sunscreen recommended']
  },
  {
    title: 'Food Bank Sorting & Distribution',
    description: 'Help sort and distribute food packages to families in need. Volunteers will organize donated food items, check expiration dates, pack family boxes, and assist with distribution. No experience necessary - we provide training!',
    mission: 'To fight hunger in our community by ensuring every family has access to nutritious food.',
    volunteerType: 'Food Bank',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    startTime: '10:00 AM',
    endTime: '2:00 PM',
    location: {
      address: '456 Helping Hands Blvd',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62702'
    },
    hoursNeeded: 4,
    spotsAvailable: 15,
    spotsTotal: 20,
    organization: 'Springfield Food Bank',
    contactEmail: 'volunteer@springfieldfoodbank.org',
    requirements: ['Must be able to lift 25 lbs', 'Closed-toe shoes required']
  },
  {
    title: 'Senior Center Technology Workshop',
    description: 'Teach seniors basic smartphone and computer skills. Help them learn to video chat with family, use email, navigate social media, and access online services. Patience and a friendly attitude are more important than technical expertise!',
    mission: 'To bridge the digital divide and help seniors stay connected with loved ones.',
    volunteerType: 'Elderly Care',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    startTime: '2:00 PM',
    endTime: '4:00 PM',
    location: {
      address: '789 Golden Years Lane',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62703'
    },
    hoursNeeded: 2,
    spotsAvailable: 10,
    spotsTotal: 10,
    organization: 'Springfield Senior Center',
    contactEmail: 'activities@springseniorcenter.org',
    requirements: ['Basic tech knowledge', 'Patience and friendliness']
  },
  {
    title: 'Youth Tutoring Program',
    description: 'Provide academic support to middle school students in math, science, and reading. Work one-on-one or in small groups to help students with homework, study skills, and test preparation. Make a lasting impact on a young person\'s educational journey!',
    mission: 'To empower youth through education and mentorship for a brighter future.',
    volunteerType: 'Youth Mentoring',
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    startTime: '3:30 PM',
    endTime: '5:30 PM',
    location: {
      address: '321 Education Drive',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62704'
    },
    hoursNeeded: 2,
    spotsAvailable: 8,
    spotsTotal: 12,
    organization: 'Springfield Youth Alliance',
    contactEmail: 'tutoring@springfieldyouth.org',
    requirements: ['Background check required', 'High school diploma minimum', 'Commitment to weekly sessions preferred']
  },
  {
    title: 'Animal Shelter Dog Walking',
    description: 'Give our shelter dogs some exercise and socialization! Walk dogs around our facility and nearby trails. This helps keep our animals healthy and happy while they wait for their forever homes. Training provided for first-time volunteers.',
    mission: 'To provide loving care for homeless animals and help them find forever families.',
    volunteerType: 'Animal Welfare',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    startTime: '8:00 AM',
    endTime: '11:00 AM',
    location: {
      address: '555 Paws & Claws Road',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62705'
    },
    hoursNeeded: 3,
    spotsAvailable: 12,
    spotsTotal: 15,
    organization: 'Springfield Animal Shelter',
    contactEmail: 'volunteer@springfieldanimals.org',
    requirements: ['Must be 16 or older', 'Comfortable around dogs', 'Wear athletic shoes']
  },
  {
    title: 'Community Health Fair Support',
    description: 'Assist with our annual community health fair! Help with registration, direct visitors to stations, distribute health information materials, and support medical professionals with non-clinical tasks. A great way to support community wellness!',
    mission: 'To promote health awareness and provide accessible healthcare resources to all.',
    volunteerType: 'Healthcare',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
    startTime: '7:00 AM',
    endTime: '3:00 PM',
    location: {
      address: '999 Wellness Way',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62706'
    },
    hoursNeeded: 8,
    spotsAvailable: 30,
    spotsTotal: 40,
    organization: 'Springfield Health Department',
    contactEmail: 'healthfair@springfieldhealth.gov',
    requirements: ['Must commit to full day', 'Comfortable standing for extended periods', 'Bilingual (Spanish) volunteers especially needed']
  },
  {
    title: 'River Cleanup & Conservation',
    description: 'Join our river conservation effort! We will be removing debris from the riverbanks, cataloging wildlife, and planting native species. Learn about local ecosystems while protecting our waterways for future generations.',
    mission: 'To preserve and restore our local waterways for wildlife and community enjoyment.',
    volunteerType: 'Environmental',
    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 3 weeks from now
    startTime: '8:00 AM',
    endTime: '1:00 PM',
    location: {
      address: '100 Riverside Trail',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62707'
    },
    hoursNeeded: 5,
    spotsAvailable: 20,
    spotsTotal: 25,
    organization: 'Springfield River Conservancy',
    contactEmail: 'conservation@springfieldriver.org',
    requirements: ['Wear waterproof boots', 'Long pants recommended', 'Bring bug spray']
  },
  {
    title: 'Literacy Reading Program',
    description: 'Read with elementary school children and help foster a love of reading. Volunteers are paired with students for one-on-one reading sessions. Books are provided, and training is available for all new volunteers.',
    mission: 'To improve childhood literacy and inspire a lifelong love of learning.',
    volunteerType: 'Education',
    date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
    startTime: '1:00 PM',
    endTime: '3:00 PM',
    location: {
      address: '200 Library Lane',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62708'
    },
    hoursNeeded: 2,
    spotsAvailable: 6,
    spotsTotal: 8,
    organization: 'Springfield Public Library',
    contactEmail: 'literacy@springfieldlibrary.org',
    requirements: ['Background check required', 'Enjoy working with children', 'Weekly commitment preferred']
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    // Clear existing data
    await Event.deleteMany({});
    await Signup.deleteMany({});
    console.log('Cleared existing events and signups');

    // Insert sample events
    const createdEvents = await Event.insertMany(events);
    console.log(`Inserted ${createdEvents.length} sample events`);

    console.log('\n=== Sample Events Created ===');
    createdEvents.forEach(event => {
      console.log(`- ${event.title} (${event.volunteerType}) - ${event.date.toLocaleDateString()}`);
    });

    console.log('\nDatabase seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();
