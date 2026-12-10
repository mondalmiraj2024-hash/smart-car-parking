
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");


const authRoutes = require("./routes/authRoutes");
const parkingRoutes = require("./routes/parkingRoutes");
const userRoutes = require("./routes/userRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SmartPark Backend API is running!",
  });
});


app.use("/api/auth", authRoutes);


app.use("/api/parking", parkingRoutes);


app.use("/api/users", userRoutes);


app.use("/api/bookings", bookingRoutes);


const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`SmartPark server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
