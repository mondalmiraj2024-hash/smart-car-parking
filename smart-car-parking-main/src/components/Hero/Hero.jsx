import {
  FaCarSide,
  FaSearch,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaClock,
  FaShieldAlt
} from "react-icons/fa";

import "./Hero.css";

function Hero() {

  const goToParking = () => {
    document
      .getElementById("parking")
      ?.scrollIntoView({
        behavior: "smooth"
      });
  };

  return (
    <section className="hero" id="home">

      <div className="hero-background-circle circle-one"></div>
      <div className="hero-background-circle circle-two"></div>

      <div className="hero-container">

        {/* LEFT */}

        <div className="hero-content">

          <div className="hero-badge">
            <span className="pulse"></span>
            SMART PARKING FOR SMART CITIES
          </div>

          <h1>
            Park Smarter.
            <span>Live Better.</span>
          </h1>

          <p>
            Find the nearest parking spot, reserve it
            instantly and enjoy a stress-free parking
            experience with SmartPark.
          </p>

          <div className="hero-buttons">

            <button
              className="hero-primary"
              onClick={goToParking}
            >
              <FaSearch />
              Find Parking
            </button>

            <a
              href="#about"
              className="hero-secondary"
            >
              Explore SmartPark
            </a>

          </div>

          {/* Stats */}

          <div className="hero-stats">

            <div className="stat">
              <strong>500+</strong>
              <span>Parking Spots</span>
            </div>

            <div className="stat">
              <strong>10K+</strong>
              <span>Happy Drivers</span>
            </div>

            <div className="stat">
              <strong>24/7</strong>
              <span>Availability</span>
            </div>

          </div>

        </div>

        {/* RIGHT CARD */}

        <div className="hero-visual">

          <div className="parking-dashboard">

            <div className="dashboard-header">

              <div>
                <span>WELCOME TO</span>
                <h3>Smart Parking</h3>
              </div>

              <div className="dashboard-car">
                <FaCarSide />
              </div>

            </div>

            <div className="map-area">

              <div className="road road-one"></div>
              <div className="road road-two"></div>

              <div className="parking-marker marker-one">
                P
              </div>

              <div className="parking-marker marker-two">
                P
              </div>

              <div className="parking-marker marker-three">
                P
              </div>

              <div className="car-marker">
                <FaCarSide />
              </div>

            </div>

            <div className="dashboard-search">

              <div className="location-input">

                <FaMapMarkerAlt />

                <div>
                  <small>YOUR LOCATION</small>
                  <strong>Mumbai, Maharashtra</strong>
                </div>

              </div>

              <button onClick={goToParking}>
                <FaSearch />
              </button>

            </div>

            <div className="dashboard-footer">

              <div>
                <FaCheckCircle />
                <span>12 Spots Available</span>
              </div>

              <div>
                <FaClock />
                <span>Open 24/7</span>
              </div>

            </div>

          </div>

          <div className="floating-card floating-top">

            <div className="float-icon">
              <FaShieldAlt />
            </div>

            <div>
              <strong>100% Secure</strong>
              <span>Safe Parking</span>
            </div>

          </div>

          <div className="floating-card floating-bottom">

            <div className="mini-avatar">
              👨‍💼
            </div>

            <div>
              <strong>10,000+</strong>
              <span>Drivers Trust Us</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;