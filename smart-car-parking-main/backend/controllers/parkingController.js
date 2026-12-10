
const Parking = require("../models/Parking");

// @desc    Get all published parking listings
// @route   GET /api/parking
// @access  Public
const getParkings = async (req, res) => {
  try {
    const parkings = await Parking.find({ published: true }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: parkings.length,
      parkings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch parking listings.",
    });
  }
};

// @desc    Get all parking listings
// @route   GET /api/parking/admin
// @access  Admin
const getAllParkings = async (req, res) => {
  try {
    const parkings = await Parking.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: parkings.length,
      parkings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch parking listings.",
    });
  }
};

// @desc    Add parking
// @route   POST /api/parking
// @access  Admin
const createParking = async (req, res) => {
  try {
    const {
      name,
      address,
      city,
      price,
      available,
      total,
      type,
      image,
      description,
      features,
    } = req.body;

    if (
      !name?.trim() ||
      !address?.trim() ||
      !city?.trim() ||
      !image?.trim() ||
      price === undefined ||
      total === undefined ||
      available === undefined ||
      !type
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required parking details.",
      });
    }

    if (
      !Number.isFinite(Number(price)) ||
      Number(price) < 1 ||
      !Number.isInteger(Number(total)) ||
      Number(total) < 1 ||
      !Number.isInteger(Number(available)) ||
      Number(available) < 0 ||
      Number(available) > Number(total)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid price and slot values.",
      });
    }

    const parking = await Parking.create({
      name,
      address,
      city,
      price: Number(price),
      available: Number(available),
      total: Number(total),
      type,
      image,
      description,
      features: Array.isArray(features) ? features : [type, "Security"],
      published: false,
    });

    res.status(201).json({
      success: true,
      message: "Parking listing created successfully.",
      parking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update parking
// @route   PUT /api/parking/:id
// @access  Admin
const updateParking = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "address",
      "city",
      "price",
      "available",
      "total",
      "type",
      "image",
      "description",
      "features",
      "popular",
      "distance",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (
      updates.total !== undefined &&
      updates.available !== undefined &&
      Number(updates.available) > Number(updates.total)
    ) {
      return res.status(400).json({
        success: false,
        message: "Available slots cannot exceed total slots.",
      });
    }

    const parking = await Parking.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!parking) {
      return res.status(404).json({
        success: false,
        message: "Parking listing not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Parking listing updated successfully.",
      parking,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Publish or unpublish parking
// @route   PATCH /api/parking/:id/publish
// @access  Admin
const togglePublish = async (req, res) => {
  try {
    const parking = await Parking.findById(req.params.id);

    if (!parking) {
      return res.status(404).json({
        success: false,
        message: "Parking listing not found.",
      });
    }

    parking.published = !parking.published;
    await parking.save();

    res.status(200).json({
      success: true,
      message: `Parking ${
        parking.published ? "published" : "unpublished"
      } successfully.`,
      parking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete parking
// @route   DELETE /api/parking/:id
// @access  Admin
const deleteParking = async (req, res) => {
  try {
    const parking = await Parking.findByIdAndDelete(req.params.id);

    if (!parking) {
      return res.status(404).json({
        success: false,
        message: "Parking listing not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Parking listing deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getParkings,
  getAllParkings,
  createParking,
  updateParking,
  togglePublish,
  deleteParking,
};
