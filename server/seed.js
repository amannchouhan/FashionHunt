import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Subscription from './models/Subscription.js';

dotenv.config();

const plans = [
  { name: 'IDENTITY', type: 'CUSTOMER', tier: 'BASIC', price: 0, benefits: ['Standard Silhouette Access', 'Digital Archive Save', '48hr Support'] },
  { name: 'AVANT-GARDE', type: 'CUSTOMER', tier: 'PREMIUM', price: 29, benefits: ['Exclusive Raw Materials', 'High-Res Digital DNA', 'Priority Loom Access', 'Early Drop Access'] },
  { name: 'DIGITAL ATELIER', type: 'BUSINESS', tier: 'STARTER', price: 499, usageLimit: 100000, benefits: ['Full API Access', 'Custom White-labeling', 'Dedicated Manufacturing Pipe', '24/7 Concierge'] }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');
    
    await Subscription.deleteMany({});
    await Subscription.insertMany(plans);
    
    console.log('✅ Database seeded successfully with LUXE_CORE tiers');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seedDB();
