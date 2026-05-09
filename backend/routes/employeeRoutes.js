import express from 'express';
import { protect, requireRole } from '../middleware/auth.js';
import { getAssignedBookings, updateBookingStatus, getSchedule, updateProfile } from '../controllers/employeeController.js';

const router = express.Router();
router.use(protect, requireRole('employee'));

router.get('/bookings', getAssignedBookings);
router.put('/bookings/:id', updateBookingStatus);
router.get('/schedule', getSchedule);
router.put('/profile', updateProfile);

export default router;
