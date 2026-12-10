
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaStar,
  FaHeart,
  FaCar,
  FaParking,
  FaShieldAlt,
  FaArrowRight,
  FaSlidersH,
  FaCheckCircle,
} from "react-icons/fa";

import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import parkingData from "../../data/parkingData.js";

import "./FindParking.css";

function FindParking() {
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [favorites, setFavorites] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  const filteredParking = useMemo(() => {
    let result = parkingData.filter((parking) => {
      const searchMatch =
        parking.name.toLowerCase().includes(search.toLowerCase()) ||
        parking.address.toLowerCase().includes(search.toLowerCase()) ||
        parking.city.toLowerCase().includes(search.toLowerCase());

      const typeMatch =
        selectedType === "All" || parking.type === selectedType;

      return searchMatch && typeMatch;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => Number(b.popular) - Number(a.popular));
    }

    return result;
  }, [search, selectedType, sortBy]);

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <Navbar />

      <main className="find-parking-page">

        {/* PAGE INTRO */}

        <section className="find-hero">
          <div className="find-container">

            <div className="find-heading">
              <span className="find-eyebrow">
                <FaCheckCircle />
                SMART PARKING EXPERIENCE
              </span>

              <h1>
                Find Your Perfect
                <span> Parking Spot.</span>
              </h1>

              <p>
                Discover convenient parking spaces near your destination.
                Compare prices, explore facilities and choose your spot.
              </p>
            </div>

            {/* SEARCH PANEL */}

            <form className="parking-search-panel" onSubmit={handleSearch}>

              <div className="search-input-group location-input">
                <label>
                  <FaMapMarkerAlt />
                  Location or Destination
                </label>

                <input
                  type="text"
                  placeholder="Enter city, area or parking name"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="search-input-group">
                <label>
                  <FaCalendarAlt />
                  Parking Date
                </label>

                <input
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="search-input-group">
                <label>
                  <FaClock />
                  Arrival Time
                </label>

                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>

              <button type="submit" className="parking-search-button">
                <FaSearch />
                Search
              </button>

            </form>

          </div>
        </section>


        {/* PARKING LIST */}

        <section className="parking-results-section">
          <div className="find-container">

            <div className="results-heading">

              <div>
                <span className="results-eyebrow">
                  EXPLORE PARKING
                </span>

                <h2>Recommended Parking</h2>

                <p>
                  Find a suitable parking space for your journey.
                </p>
              </div>

              <div className="results-count">
                <FaParking />
                {filteredParking.length} Parking Spaces
              </div>

            </div>


            {/* FILTERS */}

            <div className="parking-toolbar">

              <div className="parking-filters">
                <span className="filter-label">
                  <FaSlidersH />
                  Filters
                </span>

                {["All", "Indoor", "Covered", "Outdoor"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={
                      selectedType === type
                        ? "filter-chip active"
                        : "filter-chip"
                    }
                    onClick={() => setSelectedType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="sort-wrapper">
                <label htmlFor="parking-sort">Sort by:</label>

                <select
                  id="parking-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

            </div>


            {/* PARKING CARDS */}

            {filteredParking.length > 0 ? (
              <div className="parking-recommendation-grid">

                {filteredParking.map((parking) => (

                  <article className="recommendation-card" key={parking.id}>

                    <div className="recommendation-image">

                      <img
                        src={parking.image}
                        alt={parking.name}
                        loading="lazy"
                      />

                      {parking.popular && (
                        <span className="popular-badge">
                          Most Popular
                        </span>
                      )}

                      <button
                        type="button"
                        className={
                          favorites.includes(parking.id)
                            ? "favorite-button selected"
                            : "favorite-button"
                        }
                        onClick={() => toggleFavorite(parking.id)}
                        aria-label="Add to favorites"
                      >
                        <FaHeart />
                      </button>

                    </div>


                    <div className="recommendation-content">

                      <div className="recommendation-title-row">
                        <h3>{parking.name}</h3>

                        <div className="card-rating">
                          <FaStar />
                          <strong>{parking.rating}</strong>
                        </div>
                      </div>


                      <div className="card-location">
                        <FaMapMarkerAlt />
                        <span>{parking.address}</span>
                      </div>


                      <div className="card-availability">
                        <FaCheckCircle />
                        <span>
                          {parking.available > 0
                            ? `${parking.available} slots available`
                            : "Currently unavailable"}
                        </span>
                      </div>


                      <div className="card-price-row">

                        <div className="card-price">
                          ₹{parking.price}
                          <span>/hour</span>
                        </div>

                        <div className="card-distance">
                          <FaMapMarkerAlt />
                          {parking.distance}
                        </div>

                      </div>


                      <div className="card-feature-list">
                        {parking.features.slice(0, 2).map((feature) => (
                          <span key={feature}>
                            {feature === "CCTV" ? (
                              <FaShieldAlt />
                            ) : (
                              <FaCar />
                            )}
                            {feature}
                          </span>
                        ))}
                      </div>


                      <Link
                        to={`/parking/${parking.id}`}
                        className="view-parking-button"
                      >
                        View Details
                        <FaArrowRight />
                      </Link>

                    </div>

                  </article>

                ))}

              </div>
            ) : (

              <div className="no-parking-results">
                <FaParking />

                <h3>No parking spaces found</h3>

                <p>
                  Try another location or change your parking type filter.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedType("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>

            )}

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default FindParking;
