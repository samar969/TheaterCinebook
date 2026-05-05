import Booking from '../models/Booking.js';
import Show from '../models/Show.js';

export const createBooking = async (req, res) => {
  try {
    const { showId, seats, totalAmount, paymentIntentId } = req.body;

    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    // Check if seats are already booked
    const alreadyBooked = seats.some((seat) => show.bookedSeats.includes(seat));
    if (alreadyBooked) {
      return res.status(400).json({ message: 'One or more seats are already booked' });
    }

    const booking = new Booking({
      user: req.user._id,
      show: showId,
      seats,
      totalAmount,
      stripePaymentIntentId: paymentIntentId,
      paymentStatus: 'completed', // Assuming payment is completed before this point, or handling it properly via webhooks
    });

    const createdBooking = await booking.save();

    // Mark seats as booked
    show.bookedSeats.push(...seats);
    await show.save();

    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate({
      path: 'show',
      populate: [
        { path: 'movie', select: 'title posterUrl' },
        { path: 'theatre', select: 'name location city' }
      ]
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
