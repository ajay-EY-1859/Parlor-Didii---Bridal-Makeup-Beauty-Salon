import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';
import SiteSettings from './models/SiteSettings.js';

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Create admin user if not exists
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@parlordidii.com',
        password: 'admin123',
        phone: '+91 99999 99999',
        role: 'admin',
      });
      console.log('✅ Admin created: admin@parlordidii.com / admin123');
    } else {
      console.log('ℹ️  Admin already exists');
    }

    // Create default site settings if not exists
    const settingsExist = await SiteSettings.findOne();
    if (!settingsExist) {
      await SiteSettings.create({
        socialLinks: [
          { platform: 'Instagram', url: 'https://instagram.com/', icon: 'Instagram' },
          { platform: 'Facebook', url: 'https://facebook.com/', icon: 'Facebook' },
        ],
        contactInfo: {
          phone: '+91 99999 99999',
          whatsapp: '919999999999',
          address: 'Mumbai, Maharashtra, India',
          hours: 'Mon-Sat: 10 AM - 8 PM',
        },
      });
      console.log('✅ Default site settings created');
    } else {
      console.log('ℹ️  Site settings already exist');
    }

    console.log('\n🎉 Seed complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seed();
