import { useState } from "react";

import {
  FaCarSide,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaArrowUp,
  FaChevronDown,
  FaGooglePlay,
  FaApple,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const toggleSection = (section) => {
    setOpenSection(
      openSection === section ? null : section
    );
  };

  return (
    <footer className="footer">

      {/* Decorative circles */}

      <div className="footer-decoration footer-decoration-one"></div>
      <div className="footer-decoration footer-decoration-two"></div>


      <div className="footer-container">

        {/* =========================================
            BRAND
        ========================================= */}

        <div className="footer-brand">

          <a
            href="#home"
            className="footer-logo"
          >

            <div className="footer-logo-icon">
              <FaCarSide />
            </div>

            <span>
              Smart<strong>Park</strong>
            </span>

          </a>


          <p className="footer-description">
            Making parking smarter, faster and
            more convenient for everyone.
          </p>


          {/* Social */}

          <div className="footer-social">

            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>

          </div>

        </div>


        {/* =========================================
            QUICK LINKS
        ========================================= */}

        <div
          className={`footer-column ${
            openSection === "quick" ? "open" : ""
          }`}
        >

          <button
            className="footer-column-header"
            onClick={() => toggleSection("quick")}
          >

            <h3>
              Quick Links
            </h3>

            <FaChevronDown />

          </button>


          <div className="footer-column-links">

            <a href="#home">
              Home
            </a>

            <a href="#about">
              About Us
            </a>

            <a href="#parking">
              Search Parking
            </a>

            <a href="#features">
              Features
            </a>

            <a href="#contact">
              Contact Us
            </a>

          </div>

        </div>


        {/* =========================================
            SERVICES
        ========================================= */}

        <div
          className={`footer-column ${
            openSection === "services" ? "open" : ""
          }`}
        >

          <button
            className="footer-column-header"
            onClick={() => toggleSection("services")}
          >

            <h3>
              Services
            </h3>

            <FaChevronDown />

          </button>


          <div className="footer-column-links">

            <a href="#parking">
              Find Parking
            </a>

            <a href="#parking">
              Reserve Parking
            </a>

            <a href="#parking">
              Online Payment
            </a>

            <a href="#contact">
              Support
            </a>

          </div>

        </div>


        {/* =========================================
            INFORMATION
        ========================================= */}

        <div
          className={`footer-column ${
            openSection === "information" ? "open" : ""
          }`}
        >

          <button
            className="footer-column-header"
            onClick={() => toggleSection("information")}
          >

            <h3>
              Information
            </h3>

            <FaChevronDown />

          </button>


          <div className="footer-column-links">

            <a href="#">
              Privacy Policy
            </a>

            <a href="#">
              Terms & Conditions
            </a>

            <a href="#">
              Help Center
            </a>

            <a href="#">
              FAQs
            </a>

          </div>

        </div>

      </div>


      {/* =========================================
          MOBILE / BOTTOM AREA
      ========================================= */}

      <div className="footer-lower">

        <div className="footer-lower-inner">


          {/* Tagline */}

          <div className="footer-tagline">

            <span>
              Drive
            </span>

            <span>
              Park
            </span>

            <span>
              Live Better
            </span>

          </div>


          {/* App Buttons */}

          <div className="footer-apps">

            <a
              href="#"
              className="app-store-button"
            >

              <FaGooglePlay />

              <span>
                <small>
                  GET IT ON
                </small>

                Google Play
              </span>

            </a>


            <a
              href="#"
              className="app-store-button"
            >

              <FaApple />

              <span>
                <small>
                  Download on the
                </small>

                App Store
              </span>

            </a>

          </div>


          {/* Back Top */}

          <button
            className="back-top"
            onClick={scrollTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>

        </div>


        {/* =========================================
            COPYRIGHT
        ========================================= */}

        <div className="footer-bottom">

          <div>

            <p>
              © 2026 SmartPark. All Rights Reserved.
            </p>

            <p>
              Smart Parking
              <span> • </span>
              Smart City
              <span> • </span>
              Smart Life
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;