import Booking from '../models/Booking.js';
import User from '../models/User.js';

// Get assigned bookings
export const getAssignedBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ assignedEmployee: req.user._id })
      .sort({ date: 1, time: 1 })
      .populate('customer', 'name email phone');
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update booking status
export const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, assignedEmployee: req.user._id });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    booking.status = req.body.status;
    await booking.save();
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get schedule (upcoming bookings)
export const getSchedule = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const bookings = await Booking.find({
      assignedEmployee: req.user._id,
      date: { $gte: today },
      status: { $in: ['confirmed', 'in-progress'] },
    })
      .sort({ date: 1, time: 1 })
      .populate('customer', 'name phone');
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, specialization } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, specialization },
      { new: true, runValidators: true }
    );
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
