import express from 'express';
import SiteSettings from '../models/SiteSettings.js';

const router = express.Router();

// Public endpoint — no auth required — used by footer to fetch social links
router.get('/site-settings', async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) settings = await SiteSettings.create({});
    res.json({ success: true, settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
