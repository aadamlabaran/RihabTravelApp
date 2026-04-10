import Booking from '../models/Booking.js';
import User from '../models/User.js';

const rows = ['A', 'B', 'C', 'D', 'E'];
const numbers = [1, 2, 3, 4, 5, 6];

const generateSeat = async () => {
  const allSeats = [];

  rows.forEach((row) => {
    numbers.forEach((num) => {
      allSeats.push(`${row}${num}`);
    });
  });

  const existingBookings = await Booking.find({}, 'seatNumber');
  const takenSeats = existingBookings.map((b) => b.seatNumber).filter(Boolean);

  const availableSeats = allSeats.filter((seat) => !takenSeats.includes(seat));

  if (availableSeats.length === 0) {
    throw new Error('No seats available');
  }

  const randomIndex = Math.floor(Math.random() * availableSeats.length);
  return availableSeats[randomIndex];
};

const createBooking = async (req, res) => {
  const {
    packageId,
    fullName,
    email,
    phone,
    travelDate,
    specialRequests,
    seatNumber,
  } = req.body;

  if (!packageId || !fullName || !email || !phone || !travelDate) {
    res.status(400);
    throw new Error('Please provide all required booking fields');
  }

  let finalSeat = seatNumber;

  if (!finalSeat) {
    finalSeat = await generateSeat();
  } else {
    const seatExists = await Booking.findOne({ seatNumber: finalSeat });
    if (seatExists) {
      res.status(400);
      throw new Error('Selected seat is already taken');
    }
  }

  const booking = await Booking.create({
    user: req.user._id,
    packageId,
    fullName,
    email,
    phone,
    travelDate,
    specialRequests,
    seatNumber: finalSeat,
  });

  const user = await User.findById(req.user._id);

  if (user) {
    user.bookingsCount += 1;

    if (user.bookingsCount >= 20 && user.role !== 'agent' && user.role !== 'admin') {
      user.role = 'agent';
      user.commissionBalance += 5000;
    } else if (user.role === 'agent') {
      user.commissionBalance += 1000;
    }

    if (user.email.toLowerCase() === 'rabiaelyakub@gmail.com') {
      user.role = 'admin';
    }

    await user.save();
  }

  res.status(201).json({
    message: 'Booking created successfully',
    booking,
    updatedUser: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      bookingsCount: user.bookingsCount,
      commissionBalance: user.commissionBalance,
    },
  });
};

const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(bookings);
};

const getAllBookings = async (req, res) => {
  const bookings = await Booking.find({})
    .populate('user', 'name email role')
    .sort({ createdAt: -1 });

  res.json(bookings);
};

export { createBooking, getMyBookings, getAllBookings };