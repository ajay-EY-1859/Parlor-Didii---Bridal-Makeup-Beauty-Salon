import express from 'express';
import { protect, requireRole } from '../middleware/auth.js';
import { createBooking, getMyBookings, cancelBooking, updateProfile } from '../controllers/customerController.js';

const router = express.Router();
router.use(protect, requireRole('customer'));

router.post('/bookings', createBooking);
router.get('/bookings', getMyBookings);
router.put('/bookings/:id/cancel', cancelBooking);
router.put('/profile', updateProfile);

export default router;
