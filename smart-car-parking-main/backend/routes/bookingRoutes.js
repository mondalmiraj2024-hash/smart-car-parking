const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getAllBookings,
} = require("../controllers/bookingController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Customer: Create booking
router.post("/", protect, createBooking);

// Customer: Get own bookings
router.get("/my", protect, getMyBookings);

// Admin: Get all bookings
router.get("/", protect, adminOnly, getAllBookings);

module.exports = router;