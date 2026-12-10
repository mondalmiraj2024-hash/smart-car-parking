import { useState } from "react";

import {
  FaMapMarkerAlt,
  FaCarSide,
  FaClock,
  FaStar,
  FaSearch,
  FaBolt
} from "react-icons/fa";

import "./Parking.css";

const parkingData = [
  {
    id: 1,
    name: "City Center Parking",
    location: "MG Road, Mumbai",
    distance: "0.5 km",
    price: 40,
    spots: 28,
    rating: 4.8,
    color: "green"
  },
  {
    id: 2,
    name: "Metro Mall Parking",
    location: "Linking Road, Mumbai",
    distance: "1.2 km",
    price: 50,
    spots: 16,
    rating: 4.6,
    color: "blue"
  },
  {
    id: 3,
    name: "Central Station Parking",
    location: "Central Station",
    distance: "1.8 km",
    price: 30,
    spots: 42,
    rating: 4.7,
    color: "purple"
  },
  {
    id: 4,
    name: "Business Hub Parking",
    location: "Bandra East",
    distance: "2.4 km",
    price: 60,
    spots: 21,
    rating: 4.9,
    color: "orange"
  }
];

function Parking() {

  const [search, setSearch] = useState("");

  const filteredParking = parkingData.filter((parking) =>
    `${parking.name} ${parking.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const bookParking = (parking) => {
    alert(
      `You selected ${parking.name}.\nAvailable spots: ${parking.spots}`
    );
  };

  return (
    <section className="parking-section" id="parking">

      <div className="parking-container">

        <div className="parking-heading">

          <div>

            <span className="section-label">
              PARKING LOCATIONS
            </span>

            <h2>
              Find Your <span>Parking Spot</span>
            </h2>

            <p>
              Discover convenient parking spaces near
              your destination and book in seconds.
            </p>

          </div>

          <div className="parking-search">

            <FaSearch />

            <input
              type="text"
              placeholder="Search parking..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        <div className="parking-grid">

          {filteredParking.map((parking) => (

            <div
              className="parking-card"
              key={parking.id}
            >

              <div
                className={`parking-picture ${parking.color}`}
              >

                <div className="parking-pattern">
                  P
                </div>

                <div className="available-label">
                  <span></span>
                  {parking.spots} Spots Available
                </div>

                <FaCarSide className="big-car" />

              </div>

              <div className="parking-card-content">

                <div className="parking-name-row">

                  <div>

                    <h3>
                      {parking.name}
                    </h3>

                    <p>
                      <FaMapMarkerAlt />
                      {parking.location}
                    </p>

                  </div>

                  <div className="parking-rating">
                    <FaStar />
                    {parking.rating}
                  </div>

                </div>

                <div className="parking-details">

                  <span>
                    <FaMapMarkerAlt />
                    {parking.distance}
                  </span>

                  <span>
                    <FaClock />
                    Open 24/7
                  </span>

                </div>

                <div className="parking-price-row">

                  <div className="price">
                    <strong>
                      ₹{parking.price}
                    </strong>
                    <span>/ hour</span>
                  </div>

                  <button
                    onClick={() =>
                      bookParking(parking)
                    }
                  >
                    Book Now
                    <FaBolt />
                  </button>

                </div>

              </div>

            </div>

          ))}

          {filteredParking.length === 0 && (
            <div className="empty-parking">
              <FaSearch />
              <h3>No parking found</h3>
              <p>
                Try searching for another location.
              </p>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}

export default Parking;