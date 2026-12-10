import { useParams, Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaStar,
  FaArrowLeft,
  FaShieldAlt,
  FaCar,
  FaCheckCircle,
  FaClock,
  FaParking,
} from "react-icons/fa";

import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import parkingData from "../../data/parkingData.js";
import "./ParkingDetails.css";

function ParkingDetails() {
  const { id } = useParams();

  const parking = parkingData.find(
    (item) => item.id === Number(id)
  );

  if (!parking) {
    return (
      <>
        <Navbar />
        <main className="parking-not-found">
          <FaParking />
          <h2>Parking Space Not Found</h2>
          <p>The parking space you're looking for doesn't exist.</p>
          <Link to="/find-parking">Back to Find Parking</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="parking-details-page">
        <div className="details-container">

          <Link to="/find-parking" className="back-to-parking">
            <FaArrowLeft /> Back to Parking
          </Link>

          <section className="details-image-section">
            <img src={parking.image} alt={parking.name} />

            {parking.popular && (
              <span className="details-popular-badge">
                Most Popular
              </span>
            )}
          </section>

          <section className="details-main-grid">

            <div className="details-left-content">

              <div className="details-heading">
                <div>
                  <span className="details-category">
                    {parking.type} Parking
                  </span>

                  <h1>{parking.name}</h1>

                  <p className="details-address">
                    <FaMapMarkerAlt />
                    {parking.address}
                  </p>
                </div>

                <div className="details-rating">
                  <FaStar />
                  <strong>{parking.rating}</strong>
                  <span>({parking.reviews} reviews)</span>
                </div>
              </div>

              <div className="details-divider" />

              <div className="details-description">
                <h2>About This Parking Space</h2>
                <p>{parking.description}</p>
              </div>

              <div className="details-divider" />

              <div className="details-features">
                <h2>Parking Facilities</h2>

                <div className="details-feature-grid">
                  {parking.features.map((feature) => (
                    <div className="details-feature-item" key={feature}>
                      {feature === "CCTV" ||
                      feature === "Security" ||
                      feature === "24/7 Security" ? (
                        <FaShieldAlt />
                      ) : (
                        <FaCheckCircle />
                      )}

                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="details-divider" />

              <div className="details-availability">
                <h2>Parking Availability</h2>

                <div className="availability-box">
                  <div>
                    <FaParking />
                    <span>Available Slots</span>
                  </div>

                  <strong>{parking.available}</strong>
                </div>

                <div className="availability-box">
                  <div>
                    <FaCar />
                    <span>Total Parking Slots</span>
                  </div>

                  <strong>{parking.total}</strong>
                </div>
              </div>

            </div>

            <aside className="booking-card">

              <span className="booking-card-label">
                PARKING PRICE
              </span>

              <div className="booking-price">
                ₹{parking.price}
                <span>/ hour</span>
              </div>

              <div className="booking-status">
                <FaCheckCircle />
                {parking.available > 0
                  ? `${parking.available} slots available`
                  : "Currently unavailable"}
              </div>

              <div className="booking-divider" />

              <div className="booking-info-row">
                <span>Parking Type</span>
                <strong>{parking.type}</strong>
              </div>

              <div className="booking-info-row">
                <span>Distance</span>
                <strong>{parking.distance}</strong>
              </div>

              <div className="booking-info-row">
                <span>Rating</span>
                <strong>
                  <FaStar /> {parking.rating}
                </strong>
              </div>

              <Link
                to={`/booking/${parking.id}`}
                className="book-parking-button"
              >
                Book This Parking
              </Link>

              <p className="booking-note">
                <FaShieldAlt />
                Secure parking experience
              </p>

            </aside>

          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default ParkingDetails;