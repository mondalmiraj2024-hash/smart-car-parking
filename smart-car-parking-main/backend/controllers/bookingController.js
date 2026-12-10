const crypto = require("crypto");
const mongoose = require("mongoose");

const Booking = require("../models/Booking");
const Parking = require("../models/Parking");

// Allowed parking durations
const allowedDurations = [1, 2, 3, 4, 8, 12, 24];

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Logged-in User
const createBooking = async (req, res) => {
  try {
    const { parkingId, vehicleType, date, startTime, duration } = req.body;

    if (!parkingId || !vehicleType || !date || !startTime || !duration) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking details.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(parkingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid parking ID.",
      });
    }

    if (!["Car", "Bike", "SUV"].includes(vehicleType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid vehicle type.",
      });
    }

    const hours = Number(duration);

    if (!allowedDurations.includes(hours)) {
      return res.status(400).json({
        success: false,
        message: "Invalid parking duration.",
      });
    }

    // Validate date
    const bookingDate = new Date(`${date}T00:00:00.000Z`);

    if (
      Number.isNaN(bookingDate.getTime()) ||
      bookingDate.toISOString().slice(0, 10) !== date
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date.",
      });
    }

    const today = new Date();
    const todayDate = new Date(
      Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
    );

    if (bookingDate < todayDate) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid future date.",
      });
    }

    // Validate arrival time
    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(startTime)) {
      return res.status(400).json({
        success: false,
        message: "Invalid arrival time.",
      });
    }

    const parking = await Parking.findOne({
      _id: parkingId,
      published: true,
    });

    if (!parking) {
      return res.status(404).json({
        success: false,
        message: "Parking location not found or unavailable.",
      });
    }

    // Calculate booking amount on the server
    const amount = parking.price * hours;

    // Generate a unique booking ID
    const bookingId = `SP${crypto.randomBytes(5).toString("hex").toUpperCase()}`;

    // Save booking and check capacity in a transaction
    const session = await mongoose.startSession();

    let createdBooking;

    try {
      await session.withTransaction(async () => {
        const overlappingBookings = await Booking.find({
          parking: parkingId,
          bookingDate,
          status: { $in: ["Upcoming", "Active"] },
        }).session(session);

        const requestedStart = Number(startTime.slice(0, 2)) * 60 +
          Number(startTime.slice(3, 5));
        const requestedEnd = requestedStart + hours * 60;

        const overlappingCount = overlappingBookings.filter((booking) => {
          const existingStart =
            Number(booking.startTime.slice(0, 2)) * 60 +
            Number(booking.startTime.slice(3, 5));

          const existingEnd = existingStart + booking.duration * 60;

          return requestedStart < existingEnd && requestedEnd > existingStart;
        }).length;

        if (overlappingCount >= parking.total) {
          throw new Error("NO_SLOTS_AVAILABLE");
        }

        const bookings = await Booking.create(
          [
            {
              bookingId,
              user: req.user._id,
              parking: parkingId,
              vehicleType,
              bookingDate,
              startTime,
              duration: hours,
              amount,
              status: "Upcoming",
              paymentStatus: "Pending",
            },
          ],
          { session }
        );

        createdBooking = bookings[0];
      });
    } finally {
      await session.endSession();
    }

    return res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking: createdBooking,
    });
  } catch (error) {
    if (error.message === "NO_SLOTS_AVAILABLE") {
      return res.status(409).json({
        success: false,
        message: "Sorry, no parking slots are available for this time.",
      });
    }

    console.error("Create Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create booking.",
    });
  }
};

// @desc    Get logged-in customer's bookings
// @route   GET /api/bookings/my
// @access  Logged-in User
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("parking", "name address city image price")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get My Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your bookings.",
    });
  }
};

// @desc    Get all customer bookings
// @route   GET /api/bookings
// @access  Admin
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("parking", "name address city")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get All Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings.",
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
};