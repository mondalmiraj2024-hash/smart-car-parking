
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import parkingData from "../../data/parkingData.js";

import "./Booking.css";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const parking = parkingData.find(
    (item) => item.id === Number(id)
  );

  const storageKey = `smartpark_booking_${id}`;

  const [vehicle, setVehicle] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("");

  const today = new Date().toLocaleDateString("en-CA");

  // Restore booking details after login
  useEffect(() => {
    const savedBooking = sessionStorage.getItem(storageKey);

    if (savedBooking) {
      try {
        const details = JSON.parse(savedBooking);

        setVehicle(details.vehicle || "");
        setDate(details.date || "");
        setStartTime(details.startTime || "");
        setDuration(details.duration || "");
      } catch (error) {
        console.error("Unable to restore booking details:", error);
        sessionStorage.removeItem(storageKey);
      }
    }
  }, [storageKey]);

  const totalPrice = duration
    ? parking?.price * Number(duration)
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!vehicle || !date || !startTime || !duration) {
      alert("Please complete all booking details.");
      return;
    }

    if (date < today) {
      alert("Please select a valid parking date.");
      return;
    }

    if (!parking || parking.available <= 0) {
      alert("Sorry, no parking slots are currently available.");
      return;
    }

    // Check login
    const token = localStorage.getItem("smartpark_token");

    if (!token) {
      // Save booking form details temporarily
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          vehicle,
          date,
          startTime,
          duration,
        })
      );

      // Redirect to login and remember original page
      navigate("/login", {
        state: {
          from: location.pathname,
        },
      });

      return;
    }

    // Logged-in user: prepare booking
    const bookingDetails = {
      bookingId: `SP${Date.now()}`,
      parkingId: parking.id,
      parkingName: parking.name,
      address: parking.address,
      vehicle,
      date,
      startTime,
      duration: Number(duration),
      pricePerHour: parking.price,
      totalPrice,
    };

    // Clear temporary form data
    sessionStorage.removeItem(storageKey);

    navigate("/booking-confirmation", {
      state: { booking: bookingDetails },
    });
  };

  if (!parking) {
    return (
      <>
        <Navbar />
        <div className="booking-not-found">
          <h2>Parking Not Found</h2>
          <Link to="/find-parking">Back to Parking</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="booking-page">
        <div className="booking-container">

          <Link
            to={`/parking/${parking.id}`}
            className="booking-back"
          >
            <FaArrowLeft /> Back to Details
          </Link>

          <div className="booking-page-heading">
            <span>SMART PARKING</span>
            <h1>Complete Your Booking</h1>
            <p>Enter your vehicle and parking details.</p>
          </div>

          <div className="booking-layout">

            <section className="booking-form-card">
              <h2>Booking Information</h2>

              <form onSubmit={handleSubmit}>

                <label htmlFor="vehicle">Vehicle Type</label>
                <select
                  id="vehicle"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  required
                >
                  <option value="">Select vehicle</option>
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="SUV">SUV</option>
                </select>

                <label htmlFor="date">Parking Date</label>
                <input
                  id="date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />

                <label htmlFor="start-time">Arrival Time</label>
                <input
                  id="start-time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />

                <label htmlFor="duration">Parking Duration</label>
                <select
                  id="duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                >
                  <option value="">Select duration</option>
                  <option value="1">1 Hour</option>
                  <option value="2">2 Hours</option>
                  <option value="3">3 Hours</option>
                  <option value="4">4 Hours</option>
                  <option value="8">8 Hours</option>
                  <option value="12">12 Hours</option>
                  <option value="24">24 Hours</option>
                </select>

                <div className="booking-live-total">
                  <span>Estimated Total</span>
                  <strong>₹{totalPrice}</strong>
                </div>

                <button
                  type="submit"
                  className="confirm-booking-button"
                  disabled={parking.available <= 0}
                >
                  Confirm Booking
                </button>

              </form>

              <p className="booking-demo-note">
                Demo booking only. No payment or database connection yet.
              </p>
            </section>

            <aside className="booking-summary-card">
              <h2>Parking Summary</h2>

              <img src={parking.image} alt={parking.name} />

              <h3>{parking.name}</h3>

              <p className="booking-summary-address">
                <FaMapMarkerAlt /> {parking.address}
              </p>

              <div className="booking-summary-row">
                <span>Parking Type</span>
                <strong>{parking.type}</strong>
              </div>

              <div className="booking-summary-row">
                <span>Price per Hour</span>
                <strong>₹{parking.price}</strong>
              </div>

              <div className="booking-summary-row">
                <span>Available Slots</span>
                <strong>{parking.available}</strong>
              </div>

              <div className="booking-summary-row">
                <span>Distance</span>
                <strong>{parking.distance}</strong>
              </div>

              <div className="booking-summary-row">
                <span>Availability</span>
                <strong className="booking-available">
                  <FaCheckCircle /> Available
                </strong>
              </div>
            </aside>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Booking;
