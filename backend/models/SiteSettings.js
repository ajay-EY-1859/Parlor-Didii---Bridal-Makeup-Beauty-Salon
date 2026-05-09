import mongoose from 'mongoose';

const socialLinkSchema = new mongoose.Schema({
  platform: { type: String, required: true },
  url: { type: String, required: true },
  icon: { type: String, default: 'Globe' }, // Lucide icon name
}, { _id: true });

const siteSettingsSchema = new mongoose.Schema({
  socialLinks: [socialLinkSchema],
  contactInfo: {
    phone: { type: String, default: '+91 99999 99999' },
    whatsapp: { type: String, default: '919999999999' },
    address: { type: String, default: 'Mumbai, Maharashtra, India' },
    hours: { type: String, default: 'Mon-Sat: 10 AM - 8 PM' },
  },
  aboutText: { type: String, default: '' },
  heroTagline: { type: String, default: 'Elegant Beauty, Timeless Grace' },
  heroSubtitle: { type: String, default: 'Your Dream Bridal Look Starts Here' },
}, { timestamps: true });

export default mongoose.model('SiteSettings', siteSettingsSchema);
