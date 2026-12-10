
const express = require("express");
const router = express.Router();

const {
  getParkings,
  getAllParkings,
  createParking,
  updateParking,
  togglePublish,
  deleteParking,
} = require("../controllers/parkingController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public route
router.get("/", getParkings);

// Admin-only routes
router.get("/admin", protect, adminOnly, getAllParkings);
router.post("/", protect, adminOnly, createParking);
router.put("/:id", protect, adminOnly, updateParking);
router.patch("/:id/publish", protect, adminOnly, togglePublish);
router.delete("/:id", protect, adminOnly, deleteParking);

module.exports = router;
