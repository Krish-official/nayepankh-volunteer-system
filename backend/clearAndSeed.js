import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Volunteer from './models/Volunteer.js';
import Event from './models/Event.js';

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@nayepankh.org',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Coordinator John',
    email: 'john@nayepankh.org',
    password: 'john123',
    role: 'coordinator',
  },
];

const volunteers = [
  {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@gmail.com',
    phone: '+91 98765 43210',
    address: {
      street: '123 MG Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
    },
    skills: ['Teaching', 'Event Management', 'Photography'],
    availability: 'weekends',
    status: 'active',
    hoursContributed: 45,
    joinedDate: new Date('2023-06-15'),
    notes: 'Very dedicated volunteer with great teaching skills',
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@gmail.com',
    phone: '+91 98765 43211',
    address: {
      street: '456 Brigade Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
    },
    skills: ['Social Media', 'Content Writing', 'Design'],
    availability: 'flexible',
    status: 'active',
    hoursContributed: 67,
    joinedDate: new Date('2023-05-20'),
    notes: 'Expert in digital marketing and social media outreach',
  },
  {
    name: 'Amit Patel',
    email: 'amit.patel@gmail.com',
    phone: '+91 98765 43212',
    address: {
      street: '789 CG Road',
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '380009',
    },
    skills: ['Fundraising', 'Public Speaking', 'Networking'],
    availability: 'weekdays',
    status: 'active',
    hoursContributed: 89,
    joinedDate: new Date('2023-04-10'),
    notes: 'Excellent at fundraising and corporate partnerships',
  },
  {
    name: 'Sneha Reddy',
    email: 'sneha.reddy@gmail.com',
    phone: '+91 98765 43213',
    address: {
      street: '321 Jubilee Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500033',
    },
    skills: ['Healthcare', 'First Aid', 'Counseling'],
    availability: 'both',
    status: 'active',
    hoursContributed: 52,
    joinedDate: new Date('2023-07-05'),
    notes: 'Medical professional, great with health camps',
  },
  {
    name: 'Vikram Singh',
    email: 'vikram.singh@gmail.com',
    phone: '+91 98765 43214',
    address: {
      street: '567 Connaught Place',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110001',
    },
    skills: ['Sports', 'Youth Mentoring', 'Coaching'],
    availability: 'weekends',
    status: 'active',
    hoursContributed: 38,
    joinedDate: new Date('2023-08-12'),
    notes: 'Former athlete, passionate about youth development',
  },
  {
    name: 'Ananya Iyer',
    email: 'ananya.iyer@gmail.com',
    phone: '+91 98765 43215',
    address: {
      street: '890 Anna Salai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600002',
    },
    skills: ['Music', 'Arts', 'Cultural Activities'],
    availability: 'flexible',
    status: 'active',
    hoursContributed: 41,
    joinedDate: new Date('2023-03-25'),
    notes: 'Professional musician, conducts music therapy sessions',
  },
  {
    name: 'Arjun Mehta',
    email: 'arjun.mehta@gmail.com',
    phone: '+91 98765 43216',
    address: {
      street: '234 Park Street',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700016',
    },
    skills: ['Technology', 'Web Development', 'IT Training'],
    availability: 'weekdays',
    status: 'active',
    hoursContributed: 73,
    joinedDate: new Date('2023-02-18'),
    notes: 'Software engineer, teaches coding to underprivileged students',
  },
  {
    name: 'Kavya Nair',
    email: 'kavya.nair@gmail.com',
    phone: '+91 98765 43217',
    address: {
      street: '678 Marine Drive',
      city: 'Kochi',
      state: 'Kerala',
      pincode: '682011',
    },
    skills: ['Environmental Conservation', 'Sustainability', 'Gardening'],
    availability: 'weekends',
    status: 'active',
    hoursContributed: 56,
    joinedDate: new Date('2023-09-08'),
    notes: 'Environmental activist, leads tree plantation drives',
  },
  {
    name: 'Rohit Verma',
    email: 'rohit.verma@gmail.com',
    phone: '+91 98765 43218',
    address: {
      street: '901 Civil Lines',
      city: 'Jaipur',
      state: 'Rajasthan',
      pincode: '302006',
    },
    skills: ['Education', 'Mathematics', 'Science'],
    availability: 'both',
    status: 'pending',
    hoursContributed: 0,
    joinedDate: new Date('2024-01-10'),
    notes: 'Recently joined, mathematics teacher by profession',
  },
  {
    name: 'Meera Das',
    email: 'meera.das@gmail.com',
    phone: '+91 98765 43219',
    address: {
      street: '432 Residency Road',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
    },
    skills: ['Women Empowerment', 'Skill Training', 'Leadership'],
    availability: 'flexible',
    status: 'active',
    hoursContributed: 61,
    joinedDate: new Date('2023-10-22'),
    notes: 'Runs skill development programs for women',
  },
  {
    name: 'Karthik Krishnan',
    email: 'karthik.k@gmail.com',
    phone: '+91 98765 43220',
    address: {
      street: '765 Whitefield',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560066',
    },
    skills: ['Data Analysis', 'Research', 'Report Writing'],
    availability: 'weekdays',
    status: 'active',
    hoursContributed: 29,
    joinedDate: new Date('2023-11-15'),
    notes: 'Data scientist, helps with impact assessment',
  },
  {
    name: 'Divya Malhotra',
    email: 'divya.malhotra@gmail.com',
    phone: '+91 98765 43221',
    address: {
      street: '543 Sector 17',
      city: 'Chandigarh',
      state: 'Punjab',
      pincode: '160017',
    },
    skills: ['Event Planning', 'Coordination', 'Logistics'],
    availability: 'weekends',
    status: 'pending',
    hoursContributed: 0,
    joinedDate: new Date('2024-01-20'),
    notes: 'Professional event manager, new volunteer',
  },
];

const events = [
  {
    title: 'Digital Literacy Workshop for Rural Students',
    description:
      'A comprehensive workshop to teach basic computer skills and internet usage to students from rural areas. We will cover topics like MS Office, email, online learning platforms, and digital safety.',
    date: new Date('2024-02-15'),
    endDate: new Date('2024-02-17'),
    location: {
      address: 'Government School Campus',
      city: 'Nashik',
      state: 'Maharashtra',
    },
    volunteersNeeded: 15,
    category: 'education',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
  },
  {
    title: 'Tree Plantation Drive - Green Mumbai Initiative',
    description:
      'Join us in our mission to plant 1000 trees across Mumbai. We will be planting native species and creating green zones in urban areas. Bring your enthusiasm and help us make Mumbai greener!',
    date: new Date('2024-02-20'),
    endDate: new Date('2024-02-20'),
    location: {
      address: 'Sanjay Gandhi National Park',
      city: 'Mumbai',
      state: 'Maharashtra',
    },
    volunteersNeeded: 50,
    category: 'environment',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
  },
  {
    title: 'Free Health Check-up Camp',
    description:
      'Organizing a free health check-up camp for underprivileged communities. Services include general health screening, blood pressure check, diabetes screening, and basic medications.',
    date: new Date('2024-01-25'),
    endDate: new Date('2024-01-26'),
    location: {
      address: 'Community Health Center',
      city: 'Pune',
      state: 'Maharashtra',
    },
    volunteersNeeded: 20,
    category: 'health',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
  },
  {
    title: 'Children\'s Day Celebration at Orphanage',
    description:
      'Celebrate Children\'s Day with kids at the orphanage. Activities include games, art & craft, music, dance performances, and distributing gifts. Let\'s bring smiles to their faces!',
    date: new Date('2024-02-10'),
    endDate: new Date('2024-02-10'),
    location: {
      address: 'Bal Niketan Orphanage',
      city: 'Delhi',
      state: 'Delhi',
    },
    volunteersNeeded: 25,
    category: 'community',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800',
  },
  {
    title: 'Women\'s Empowerment Workshop',
    description:
      'Skill development and empowerment workshop for women. Topics include financial literacy, entrepreneurship, digital skills, and legal rights awareness. Free training and certificates provided.',
    date: new Date('2024-03-08'),
    endDate: new Date('2024-03-10'),
    location: {
      address: 'Women Development Center',
      city: 'Bangalore',
      state: 'Karnataka',
    },
    volunteersNeeded: 12,
    category: 'community',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
  },
  {
    title: 'Beach Cleanup Drive - Juhu Beach',
    description:
      'Help us clean Juhu Beach and raise awareness about plastic pollution. We will collect plastic waste, educate beachgoers, and promote environmental conservation.',
    date: new Date('2024-01-20'),
    endDate: new Date('2024-01-20'),
    location: {
      address: 'Juhu Beach',
      city: 'Mumbai',
      state: 'Maharashtra',
    },
    volunteersNeeded: 40,
    category: 'environment',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800',
  },
  {
    title: 'Annual Fundraising Gala',
    description:
      'Our annual fundraising gala to support various social causes. Event includes dinner, cultural performances, silent auction, and networking with donors and supporters.',
    date: new Date('2024-03-15'),
    endDate: new Date('2024-03-15'),
    location: {
      address: 'Grand Hotel Ballroom',
      city: 'Mumbai',
      state: 'Maharashtra',
    },
    volunteersNeeded: 30,
    category: 'other',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
  },
  {
    title: 'Winter Clothes Distribution Drive',
    description:
      'Distributing winter clothes and blankets to homeless people and those in need. Join us in spreading warmth and care during the cold season.',
    date: new Date('2024-01-15'),
    endDate: new Date('2024-01-16'),
    location: {
      address: 'Railway Station Area',
      city: 'Delhi',
      state: 'Delhi',
    },
    volunteersNeeded: 35,
    category: 'community',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800',
  },
  {
    title: 'Sports Day for Underprivileged Children',
    description:
      'Organizing sports activities for underprivileged children. Events include cricket, football, athletics, and traditional games. Prizes and refreshments for all participants!',
    date: new Date('2024-02-25'),
    endDate: new Date('2024-02-25'),
    location: {
      address: 'Municipal Sports Ground',
      city: 'Ahmedabad',
      state: 'Gujarat',
    },
    volunteersNeeded: 18,
    category: 'community',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800',
  },
  {
    title: 'Blood Donation Camp',
    description:
      'Organizing a blood donation camp in collaboration with local hospitals. Every donation can save three lives. Join us in this noble cause!',
    date: new Date('2024-02-28'),
    endDate: new Date('2024-02-28'),
    location: {
      address: 'City Hospital',
      city: 'Pune',
      state: 'Maharashtra',
    },
    volunteersNeeded: 10,
    category: 'health',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800',
  },
];

const clearAndSeed = async () => {
  try {
    console.log('🔄 Starting complete database reset and seeding...\n');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear ALL existing data
    console.log('🗑️  Clearing ALL existing data...');
    await User.deleteMany({});
    await Volunteer.deleteMany({});
    await Event.deleteMany({});
    console.log('✅ Database completely cleared\n');

    // Create Users
    console.log('👥 Creating users...');
    const createdUsers = await User.create(users);
    console.log(`✅ Created ${createdUsers.length} users`);
    console.log(`   - ${createdUsers[0].email} (${createdUsers[0].role})`);
    console.log(`   - ${createdUsers[1].email} (${createdUsers[1].role})\n`);

    // Create Volunteers
    console.log('🙋 Creating volunteers...');
    const createdVolunteers = await Volunteer.create(volunteers);
    console.log(`✅ Created ${createdVolunteers.length} volunteers\n`);

    // Create Events and assign volunteers
    console.log('📅 Creating events and assigning volunteers...');
    
    for (let i = 0; i < events.length; i++) {
      const eventData = {
        ...events[i],
        createdBy: createdUsers[0]._id, // Assign to admin
      };
      
      const event = await Event.create(eventData);

      // Randomly assign 3-8 volunteers to each event
      const numVolunteers = Math.floor(Math.random() * 6) + 3;
      const shuffled = [...createdVolunteers].sort(() => 0.5 - Math.random());
      const selectedVolunteers = shuffled.slice(0, numVolunteers);

      for (const volunteer of selectedVolunteers) {
        const attended = event.status === 'completed' ? Math.random() > 0.2 : false;
        const hours = event.status === 'completed' ? Math.floor(Math.random() * 8) + 2 : 0;

        event.volunteersRegistered.push({
          volunteer: volunteer._id,
          attended: attended,
          hoursContributed: hours,
        });

        // Update volunteer's events attended only if not already added
        if (!volunteer.eventsAttended.includes(event._id)) {
          volunteer.eventsAttended.push(event._id);
          await volunteer.save();
        }
      }

      await event.save();
      console.log(`   ✓ ${event.title} (${selectedVolunteers.length} volunteers assigned)`);
    }
    
    console.log(`\n✅ Created ${events.length} events with volunteer assignments\n`);

    console.log('═══════════════════════════════════════════════════════');
    console.log('🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY! 🎉');
    console.log('═══════════════════════════════════════════════════════\n');
    
    console.log('📊 SUMMARY:');
    console.log(`   ✓ Users Created: ${createdUsers.length}`);
    console.log(`   ✓ Volunteers Created: ${createdVolunteers.length}`);
    console.log(`   ✓ Events Created: ${events.length}\n`);

    console.log('🔐 LOGIN CREDENTIALS:\n');
    console.log('   👨‍💼 ADMIN ACCOUNT:');
    console.log('      Email:    admin@nayepankh.org');
    console.log('      Password: admin123\n');
    console.log('   👤 COORDINATOR ACCOUNT:');
    console.log('      Email:    john@nayepankh.org');
    console.log('      Password: john123\n');

    console.log('═══════════════════════════════════════════════════════');
    console.log('✨ You can now start the server and login!');
    console.log('═══════════════════════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    console.error('Error details:', error.message);
    process.exit(1);
  }
};

clearAndSeed();