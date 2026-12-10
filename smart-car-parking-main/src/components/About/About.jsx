import {
  FaCarSide,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaClock,
  FaUsers
} from "react-icons/fa";

import "./About.css";

function About() {

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* LEFT VISUAL */}

        <div className="about-visual">

          <div className="about-main-card">

            <div className="about-icon-circle">
              <FaCarSide />
            </div>

            <h3>
              Smart Parking
            </h3>

            <p>
              Making every parking experience
              simple, fast and stress-free.
            </p>

            <div className="about-mini-stats">

              <div>
                <strong>98%</strong>
                <span>Success</span>
              </div>

              <div>
                <strong>4.9</strong>
                <span>Rating</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Support</span>
              </div>

            </div>

          </div>

          <div className="about-floating location-float">

            <div className="about-float-icon green">
              <FaMapMarkerAlt />
            </div>

            <div>
              <strong>500+</strong>
              <span>Locations</span>
            </div>

          </div>

          <div className="about-floating users-float">

            <div className="about-float-icon purple">
              <FaUsers />
            </div>

            <div>
              <strong>10K+</strong>
              <span>Happy Drivers</span>
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="about-content">

          <span className="section-label">
            ABOUT SMARTPARK
          </span>

          <h2>
            Your Parking.
            <span>Our Priority.</span>
          </h2>

          <p>
            SmartPark is a next-generation parking platform
            created to solve one of the most common problems
            faced by modern drivers — finding a safe and
            convenient parking space.
          </p>

          <p>
            With SmartPark, you can discover nearby parking,
            check availability and reserve your spot without
            wasting valuable time.
          </p>

          <div className="about-features">

            <div>
              <FaCheckCircle />
              <span>Real-time parking availability</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Verified parking locations</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Fast and secure booking</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>24/7 customer assistance</span>
            </div>

          </div>

          <a
            href="#parking"
            className="about-button"
          >
            Start Parking Smarter
            <FaCarSide />
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;