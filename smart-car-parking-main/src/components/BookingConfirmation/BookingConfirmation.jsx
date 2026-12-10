import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaCar,
  FaParking,
  FaArrowLeft,
  FaReceipt,
} from "react-icons/fa";

import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

import "./BookingConfirmation.css";

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state?.booking;

  if (!booking) {
    return (
      <>
        <Navbar />

        <main className="confirmation-error">
          <FaReceipt />
          <h2>Booking Details Not Found</h2>
          <p>Please complete your booking first.</p>

          <Link to="/find-parking">
            Find Parking
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  const formattedDate = new Date(
    `${booking.date}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Navbar />

      <main className="confirmation-page">
        <div className="confirmation-container">

          <div className="confirmation-success-icon">
            <FaCheckCircle />
          </div>

          <div className="confirmation-heading">
            <span>BOOKING CONFIRMATION</span>
            <h1>Booking Successful!</h1>
            <p>
              Your demo booking has been completed successfully.
            </p>
          </div>

          <section className="confirmation-card">

            <div className="confirmation-card-header">
              <div>
                <span>BOOKING ID</span>
                <h3>{booking.bookingId}</h3>
              </div>

              <span className="confirmation-status">
                Confirmed
              </span>
            </div>

            <div className="confirmation-divider" />

            <div className="confirmation-parking-info">
              <div className="confirmation-parking-icon">
                <FaParking />
              </div>

              <div>
                <h2>{booking.parkingName}</h2>
                <p>
                  <FaMapMarkerAlt />
                  {booking.address}
                </p>
              </div>
            </div>

            <div className="confirmation-divider" />

            <div className="confirmation-details-grid">

              <div className="confirmation-detail-item">
                <FaCalendarAlt />
                <div>
                  <span>Parking Date</span>
                  <strong>{formattedDate}</strong>
                </div>
              </div>

              <div className="confirmation-detail-item">
                <FaClock />
                <div>
                  <span>Arrival Time</span>
                  <strong>{booking.startTime}</strong>
                </div>
              </div>

              <div className="confirmation-detail-item">
                <FaCar />
                <div>
                  <span>Vehicle Type</span>
                  <strong>{booking.vehicle}</strong>
                </div>
              </div>

              <div className="confirmation-detail-item">
                <FaClock />
                <div>
                  <span>Duration</span>
                  <strong>{booking.duration} Hours</strong>
                </div>
              </div>

            </div>

            <div className="confirmation-divider" />

            <div className="confirmation-price-section">
              <div>
                <span>Price per Hour</span>
                <strong>₹{booking.pricePerHour}</strong>
              </div>

              <div>
                <span>Parking Duration</span>
                <strong>{booking.duration} Hours</strong>
              </div>

              <div className="confirmation-total">
                <span>Total Amount</span>
                <strong>₹{booking.totalPrice}</strong>
              </div>
            </div>

            <div className="confirmation-demo-notice">
              <FaReceipt />
              This is a frontend demo confirmation. No real parking slot
              has been reserved and no payment has been processed.
            </div>

          </section>

          <div className="confirmation-actions">
            <button
              type="button"
              onClick={() => navigate("/find-parking")}
              className="confirmation-primary-button"
            >
              Find More Parking
            </button>

            <Link
              to="/"
              className="confirmation-secondary-button"
            >
              <FaArrowLeft /> Back to Home
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default BookingConfirmation;