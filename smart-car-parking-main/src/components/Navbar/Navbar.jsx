
import { useState, useEffect } from "react";

import {
  FaMapMarkerAlt,
  FaChevronDown,
  FaUser,
  FaArrowRight,
  FaHeadset,
  FaBars,
  FaTimes,
  FaSearch,
  FaThLarge,
  FaFileAlt,
  FaPhoneAlt,
  FaHome,
  FaLeaf,
} from "react-icons/fa";

import { Link, NavLink, useLocation } from "react-router-dom";

import parkNowLogo from "../../assets/park-now-logo.png";

import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [locationText, setLocationText] = useState("Detect Location");
  const [locationLoading, setLocationLoading] = useState(false);

  const currentLocation = useLocation();

  // Close mobile menu
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Close menu whenever route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [currentLocation.pathname]);

  // Scroll to homepage sections
  useEffect(() => {
    if (currentLocation.pathname === "/" && currentLocation.hash) {
      const sectionId = currentLocation.hash.substring(1);

      const timer = setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [currentLocation.pathname, currentLocation.hash]);

  // Restore saved location
  useEffect(() => {
    try {
      const savedLocation = localStorage.getItem(
        "smartpark_user_location"
      );

      if (savedLocation) {
        const parsed = JSON.parse(savedLocation);

        if (parsed.city && parsed.state) {
          setLocationText(`${parsed.city}, ${parsed.state}`);
        }
      }
    } catch (error) {
      console.error("Location storage error:", error);
    }
  }, []);

  // Detect current location and city
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Your browser does not support location detection.");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          // Get city and state using reverse geocoding
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );

          if (!response.ok) {
            throw new Error("Unable to fetch location details.");
          }

          const data = await response.json();

          const city =
            data.city ||
            data.locality ||
            data.localityInfo?.administrative?.[0]?.name ||
            "Unknown City";

          const state =
            data.principalSubdivision || "Unknown State";

          const userLocation = {
            latitude,
            longitude,
            city,
            state,
          };

          // Save location
          localStorage.setItem(
            "smartpark_user_location",
            JSON.stringify(userLocation)
          );

          // Update Navbar
          setLocationText(`${city}, ${state}`);

          // Notify other components
          window.dispatchEvent(
            new CustomEvent("smartpark-location-updated", {
              detail: userLocation,
            })
          );

        } catch (error) {
          console.error("Reverse geocoding error:", error);
          alert(
            "GPS detected, but city name could not be retrieved. Please try again."
          );
        } finally {
          setLocationLoading(false);
        }
      },

      (error) => {
        setLocationLoading(false);

        if (error.code === error.PERMISSION_DENIED) {
          alert("Please allow location access in your browser.");
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          alert("Your current location is unavailable.");
        } else if (error.code === error.TIMEOUT) {
          alert("Location request timed out. Please try again.");
        } else {
          alert("Unable to detect your location.");
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  };

  return (
    <header className="smart-navbar">

      {/* =========================================
          MOBILE TOP INFORMATION BAR
      ========================================= */}

      {/* =========================================
          MAIN NAVBAR
      ========================================= */}

      <div className="navbar-wrapper">

        <div className="navbar-container">

          {/* ================= LOGO ================= */}

          <Link
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <img
              src={parkNowLogo}
              alt="ParkNow"
            />
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <div className="logo-divider"></div>

          <nav className="navbar-links">

            {/* Home - Active only on homepage */}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>

            {/* Find Parking */}
            <NavLink
              to="/find-parking"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Find Parking
            </NavLink>

            {/* Features */}
            <Link
              to="/#features"
              className="nav-link"
            >
              Features
            </Link>

            {/* About */}
            <Link
              to="/#about"
              className="nav-link"
            >
              About
            </Link>

            {/* Contact */}
            <Link
              to="/#contact"
              className="nav-link"
            >
              Contact
            </Link>

          </nav>

          <div className="nav-divider"></div>

          {/* ================= DESKTOP LOCATION ================= */}

          <button
            type="button"
            className="location-selector"
            onClick={detectLocation}
            disabled={locationLoading}
          >
            <FaMapMarkerAlt />

            <span>
              {locationLoading ? "Detecting..." : locationText}
            </span>

            <FaChevronDown className="location-arrow" />
          </button>

          {/* ================= DESKTOP LOGIN ================= */}

          <Link
            to="/login"
            className="login-button"
          >
            <FaUser />

            <span>Login</span>
          </Link>

          {/* ================= DESKTOP GET STARTED ================= */}

          <Link
            to="/register"
            className="get-started-button"
          >
            <span>Get Started</span>

            <FaArrowRight />
          </Link>

          {/* =========================================
              MOBILE RIGHT CONTROLS
          ========================================= */}

          <div className="mobile-nav-actions">

            {/* Mobile Location */}

            <button
              type="button"
              className="mobile-location"
              onClick={detectLocation}
              disabled={locationLoading}
            >
              <FaMapMarkerAlt />

              <span>
                {locationLoading ? "Detecting..." : locationText}
              </span>

              <FaChevronDown />
            </button>

            {/* Hamburger */}

            <button
              type="button"
              className={`mobile-menu-button ${
                menuOpen ? "active" : ""
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <FaTimes />
              ) : (
                <FaBars />
              )}
            </button>

          </div>

        </div>

      </div>

      {/* =========================================
          MOBILE MENU OVERLAY
      ========================================= */}

      <div
        className={`mobile-menu-overlay ${
          menuOpen ? "show" : ""
        }`}
        onClick={closeMenu}
      ></div>

      {/* =========================================
          MOBILE SIDE MENU
      ========================================= */}

      <aside
        className={`mobile-menu-panel ${
          menuOpen ? "open" : ""
        }`}
      >

        {/* Menu Header */}

        <div className="mobile-menu-header">

          <Link
            to="/"
            className="mobile-menu-logo"
            onClick={closeMenu}
          >
            <img
              src={parkNowLogo}
              alt="ParkNow"
            />
          </Link>

          <button
            type="button"
            className="mobile-close-button"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>

        </div>

        <div className="mobile-menu-line"></div>

        {/* ================= MENU LINKS ================= */}

        <nav className="mobile-menu-links">

          {/* Home */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "mobile-menu-link active"
                : "mobile-menu-link"
            }
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaHome />
            </span>

            <span>Home</span>
          </NavLink>

          {/* Find Parking */}
          <NavLink
            to="/find-parking"
            className={({ isActive }) =>
              isActive
                ? "mobile-menu-link active"
                : "mobile-menu-link"
            }
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaSearch />
            </span>

            <span>Find Parking</span>
          </NavLink>

          {/* Features */}
          <Link
            to="/#features"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaThLarge />
            </span>

            <span>Features</span>
          </Link>

          {/* About */}
          <Link
            to="/#about"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaFileAlt />
            </span>

            <span>About</span>
          </Link>

          {/* Contact */}
          <Link
            to="/#contact"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaPhoneAlt />
            </span>

            <span>Contact</span>
          </Link>

        </nav>

        <div className="mobile-menu-line"></div>

        {/* ================= MOBILE INFO ================= */}

        <div className="mobile-menu-info">

          <div className="mobile-info-row">

            <FaMapMarkerAlt />

            <span>{locationText}</span>

            <FaChevronDown className="info-arrow" />

          </div>

          <div className="mobile-info-row">

            <FaHeadset />

            <span>24/7 Support</span>

          </div>

          <div className="mobile-info-row">

            <FaLeaf />

            <span>Park Smarter. Live Better.</span>

          </div>

        </div>

        {/* ================= MOBILE ACTIONS ================= */}

        <div className="mobile-menu-actions">

          <Link
            to="/login"
            className="mobile-login-button"
            onClick={closeMenu}
          >
            <FaUser />

            <span>Login</span>
          </Link>

          <Link
            to="/register"
            className="mobile-get-started"
            onClick={closeMenu}
          >
            <span>Get Started</span>

            <FaArrowRight />
          </Link>

        </div>

      </aside>

    </header>
  );
}

export default Navbar;
