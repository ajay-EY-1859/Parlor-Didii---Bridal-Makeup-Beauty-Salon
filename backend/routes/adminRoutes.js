import express from 'express';
import { protect, requireRole } from '../middleware/auth.js';
import {
  getDashboardStats, getSocialLinks, updateSocialLinks,
  getSiteSettings, updateSiteSettings, getAllBookings,
  updateBooking, getAllUsers, createEmployee, deleteUser,
} from '../controllers/adminController.js';

const router = express.Router();
router.use(protect, requireRole('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/social-links', getSocialLinks);
router.put('/social-links', updateSocialLinks);
router.get('/site-settings', getSiteSettings);
router.put('/site-settings', updateSiteSettings);
router.get('/bookings', getAllBookings);
router.put('/bookings/:id', updateBooking);
router.get('/users', getAllUsers);
router.post('/employees', createEmployee);
router.delete('/users/:id', deleteUser);

export default router;
