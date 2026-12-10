
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Get admin details from .env
    const name = process.env.ADMIN_NAME?.trim();
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    // Validate environment variables
    if (!name || !email || !password) {
      throw new Error(
        "Please set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env"
      );
    }

    if (password.length < 12) {
      throw new Error(
        "Admin password must be at least 12 characters long."
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Find existing account
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      // Never promote a normal user automatically
      if (existingUser.role !== "admin") {
        throw new Error(
          "This email belongs to a normal user. Choose a different admin email."
        );
      }

      // Update existing admin details and password
      existingUser.name = name;
      existingUser.password = hashedPassword;

      await existingUser.save();

      console.log("Admin account updated successfully!");
      console.log("Admin Email:", email);
    } else {
      // Create new admin account
      await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin account created successfully!");
      console.log("Admin Email:", email);
    }
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
