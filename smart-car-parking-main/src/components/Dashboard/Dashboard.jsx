
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaBell,
  FaSearch,
  FaCalendarCheck,
  FaClock,
  FaHeart,
  FaWallet,
  FaArrowRight,
  FaMapMarkerAlt,
  FaStar,
  FaUserCircle,
  FaCheckCircle,
  FaTimesCircle,
  FaParking,
  FaThLarge,
  FaCreditCard,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import parkingData from "../../data/parkingData.js";

import "./Dashboard.css";
import "./DashboardSidebar.css";

// ================= SIDEBAR MENU =================

const menuItems = [
  { id: "overview", label: "Overview", icon: FaThLarge },
  { id: "bookings", label: "My Bookings", icon: FaCalendarCheck },
  { id: "favorites", label: "My Favorites", icon: FaHeart },
  { id: "payments", label: "Payment History", icon: FaCreditCard },
  { id: "profile", label: "My Profile", icon: FaUser },
  { id: "settings", label: "Settings", icon: FaCog },
];

// ================= DEMO DATA =================
// Backend integration will replace this data later.

const demoBookings = [
  {
    id: "SP10001",
    parkingId: 1,
    date: "2026-11-08",
    time: "10:30 AM",
    duration: 3,
    vehicle: "Car",
    amount: 90,
    status: "Upcoming",
  },
  {
    id: "SP10002",
    parkingId: 2,
    date: "2026-10-25",
    time: "02:00 PM",
    duration: 2,
    vehicle: "Bike",
    amount: 40,
    status: "Completed",
  },
  {
    id: "SP10003",
    parkingId: 3,
    date: "2026-10-18",
    time: "09:00 AM",
    duration: 2,
    vehicle: "Car",
    amount: 100,
    status: "Cancelled",
  },
];

const demoFavorites = [1, 4, 7];

// ================= MAIN DASHBOARD =================

function Dashboard() {
  const [activePage, setActivePage] = useState("overview");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // Get actual logged-in user's details
  const storedUser = localStorage.getItem("smartpark_user");

  let user = {
    name: "Customer",
    email: "",
    phone: "Not provided",
  };

  try {
    if (storedUser) {
      user = {
        ...user,
        ...JSON.parse(storedUser),
      };
    }
  } catch (error) {
    console.error("Unable to read user details:", error);
  }

  const upcomingBookings = demoBookings.filter(
    (booking) => booking.status === "Upcoming"
  );

  const totalSpent = demoBookings
    .filter((booking) => booking.status === "Completed")
    .reduce((total, booking) => total + booking.amount, 0);

  const favorites = parkingData.filter((parking) =>
    demoFavorites.includes(parking.id)
  );

  const getParking = (id) =>
    parkingData.find((parking) => parking.id === id);

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  // ================= LOGOUT =================

  const handleLogout = () => {
    localStorage.removeItem("smartpark_token");
    localStorage.removeItem("smartpark_user");

    navigate("/", { replace: true });
  };

  // ================= SEARCH =================

  const filteredBookings = demoBookings.filter((booking) => {
    const parking = getParking(booking.parkingId);
    const query = search.toLowerCase();

    return (
      booking.id.toLowerCase().includes(query) ||
      parking?.name.toLowerCase().includes(query) ||
      booking.status.toLowerCase().includes(query)
    );
  });

  // ================= PAGE TITLES =================

  const pageTitles = {
    overview: "Dashboard Overview",
    bookings: "My Bookings",
    favorites: "My Favorites",
    payments: "Payment History",
    profile: "My Profile",
    settings: "Settings",
  };

  // ================= OVERVIEW PAGE =================

  const renderOverview = () => (
    <>
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            YOUR SMARTPARK ACCOUNT
          </span>

          <h1>
            Welcome back, {user.name?.split(" ")[0] || "Customer"}! 👋
          </h1>

          <p>
            Here's what's happening with your parking activity.
          </p>
        </div>

        <button
          className="dashboard-find-button"
          onClick={() => navigate("/find-parking")}
        >
          <FaSearch /> Find Parking
        </button>
      </div>

      <div className="dashboard-stats-grid">
        <StatCard
          icon={<FaCalendarCheck />}
          label="Total Bookings"
          value={demoBookings.length}
          note="All booking records"
          color="blue"
        />

        <StatCard
          icon={<FaClock />}
          label="Upcoming Bookings"
          value={upcomingBookings.length}
          note="Your next parking visits"
          color="green"
        />

        <StatCard
          icon={<FaHeart />}
          label="Saved Favorites"
          value={favorites.length}
          note="Your saved parking spaces"
          color="pink"
        />

        <StatCard
          icon={<FaWallet />}
          label="Total Spent"
          value={`₹${totalSpent}`}
          note="Completed bookings only"
          color="orange"
        />
      </div>

      <section className="dashboard-content-card">
        <div className="dashboard-card-heading">
          <div>
            <h2>Upcoming Booking</h2>
            <p>Your next scheduled parking visit.</p>
          </div>

          <button
            className="dashboard-text-button"
            onClick={() => setActivePage("bookings")}
          >
            View All <FaArrowRight />
          </button>
        </div>

        {upcomingBookings.length > 0 ? (
          upcomingBookings.map((booking) => {
            const parking = getParking(booking.parkingId);

            return (
              <div className="upcoming-booking" key={booking.id}>
                <img src={parking?.image} alt={parking?.name} />

                <div className="upcoming-booking-info">
                  <span className="upcoming-label">UPCOMING</span>

                  <h3>{parking?.name}</h3>

                  <p>
                    <FaMapMarkerAlt /> {parking?.address}
                  </p>

                  <div className="upcoming-meta">
                    <span>
                      <FaCalendarCheck /> {formatDate(booking.date)}
                    </span>

                    <span>
                      <FaClock /> {booking.time}
                    </span>
                  </div>
                </div>

                <div className="upcoming-booking-price">
                  <strong>₹{booking.amount}</strong>
                  <span>{booking.duration} hours</span>
                </div>
              </div>
            );
          })
        ) : (
          <EmptyState message="You don't have any upcoming bookings." />
        )}
      </section>

      <BookingTable
        bookings={demoBookings.slice(0, 3)}
        getParking={getParking}
        formatDate={formatDate}
        onViewAll={() => setActivePage("bookings")}
      />
    </>
  );

  // ================= BOOKINGS PAGE =================

  const renderBookings = () => (
    <section className="dashboard-content-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>All Bookings</h2>
          <p>Track your parking booking history.</p>
        </div>

        <button
          className="dashboard-find-button"
          onClick={() => navigate("/find-parking")}
        >
          <FaSearch /> Find Parking
        </button>
      </div>

      <div className="dashboard-table-search">
        <FaSearch />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by booking ID, parking or status..."
        />
      </div>

      <BookingTable
        bookings={filteredBookings}
        getParking={getParking}
        formatDate={formatDate}
      />
    </section>
  );

  // ================= FAVORITES PAGE =================

  const renderFavorites = () => (
    <section className="dashboard-content-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Saved Parking Spaces</h2>
          <p>Your favorite parking locations.</p>
        </div>
      </div>

      <div className="dashboard-favorites-grid">
        {favorites.map((parking) => (
          <article className="dashboard-favorite-card" key={parking.id}>
            <img src={parking.image} alt={parking.name} />

            <div className="favorite-card-content">
              <div className="favorite-title-row">
                <h3>{parking.name}</h3>
                <span>
                  <FaStar /> {parking.rating}
                </span>
              </div>

              <p>
                <FaMapMarkerAlt /> {parking.address}
              </p>

              <div className="favorite-bottom-row">
                <strong>
                  ₹{parking.price}
                  <span>/hour</span>
                </strong>

                <button
                  onClick={() => navigate(`/parking/${parking.id}`)}
                >
                  View Details <FaArrowRight />
                </button>
              </div>
            </div>
          </article>
        ))}

        {favorites.length === 0 && (
          <EmptyState message="You haven't saved any favorites yet." />
        )}
      </div>
    </section>
  );

  // ================= PAYMENTS PAGE =================

  const renderPayments = () => (
    <section className="dashboard-content-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Payment History</h2>
          <p>Review payments from your completed bookings.</p>
        </div>
      </div>

      <div className="dashboard-table-wrap">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Parking Location</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment Status</th>
            </tr>
          </thead>

          <tbody>
            {demoBookings
              .filter((booking) => booking.status === "Completed")
              .map((booking) => {
                const parking = getParking(booking.parkingId);

                return (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{parking?.name}</td>
                    <td>{formatDate(booking.date)}</td>
                    <td>₹{booking.amount}</td>

                    <td>
                      <span className="dashboard-status completed">
                        <FaCheckCircle /> Paid (Demo)
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>

        {demoBookings.filter(
          (booking) => booking.status === "Completed"
        ).length === 0 && (
          <EmptyState message="No payment records found." />
        )}
      </div>
    </section>
  );

  // ================= PROFILE PAGE =================

  const renderProfile = () => (
    <section className="dashboard-content-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Personal Information</h2>
          <p>Manage your account information.</p>
        </div>
      </div>

      <div className="profile-avatar">
        <FaUserCircle />

        <div>
          <h3>{user.name}</h3>
          <p>SmartPark User</p>
        </div>
      </div>

      <div className="profile-information-grid">
        <div>
          <label>Full Name</label>
          <p>{user.name}</p>
        </div>

        <div>
          <label>Email Address</label>
          <p>{user.email}</p>
        </div>

        <div>
          <label>Phone Number</label>
          <p>{user.phone || "Not provided"}</p>
        </div>

        <div>
          <label>Account Type</label>
          <p>Customer</p>
        </div>
      </div>

      <p className="dashboard-demo-note">
        Profile editing will be connected to the database later.
      </p>
    </section>
  );

  // ================= SETTINGS PAGE =================

  const renderSettings = () => (
    <section className="dashboard-content-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Account Settings</h2>
          <p>Manage your account preferences.</p>
        </div>
      </div>

      <div className="settings-option">
        <div>
          <strong>Email Notifications</strong>
          <p>Receive booking updates and account notifications.</p>
        </div>

        <span className="settings-coming-soon">Coming soon</span>
      </div>

      <div className="settings-option">
        <div>
          <strong>Password & Security</strong>
          <p>Manage your password and account security.</p>
        </div>

        <span className="settings-coming-soon">Coming soon</span>
      </div>

      <div className="settings-option">
        <div>
          <strong>Account Preferences</strong>
          <p>Manage your SmartPark preferences.</p>
        </div>

        <span className="settings-coming-soon">Coming soon</span>
      </div>
    </section>
  );

  // ================= PAGE CONTENT =================

  const pageContent = {
    overview: renderOverview,
    bookings: renderBookings,
    favorites: renderFavorites,
    payments: renderPayments,
    profile: renderProfile,
    settings: renderSettings,
  };

  // ================= MAIN RETURN =================

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <div className="dashboard-brand-icon">
            <FaParking />
          </div>

          <span>
            Smart<span>Park</span>
          </span>
        </div>

        <div className="sidebar-section-label">MENU</div>

        <nav className="dashboard-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                className={`dashboard-nav-item ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => setActivePage(item.id)}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-card">
            <div className="help-icon">?</div>
            <strong>Need help?</strong>
            <p>Contact our support team for assistance.</p>

            <a href="mailto:support@smartpark.example">
              Contact Support
            </a>
          </div>

          <button
            type="button"
            className="dashboard-logout"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Back to Home</span>
          </button>
        </div>
      </aside>

      {/* MAIN DASHBOARD */}
      <main className="dashboard-main">

        <header className="dashboard-topbar">
          <div>
            <span>SMARTPARK /</span>
            <strong>{pageTitles[activePage]}</strong>
          </div>

          <div className="dashboard-topbar-right">
            <button
              className="dashboard-notification"
              aria-label="Notifications"
              title="Notifications"
              type="button"
            >
              <FaBell />
              <i />
            </button>

            <div className="dashboard-user-mini">
              <div className="dashboard-user-avatar">
                {user.name
                  ?.split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase() || "U"}
              </div>

              <div>
                <strong>{user.name}</strong>
                <span>Customer</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-page-content">
          {pageContent[activePage]()}
        </div>

        <footer className="dashboard-footer">
          © 2026 SmartPark. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

// ================= STAT CARD =================

function StatCard({ icon, label, value, note, color }) {
  return (
    <article className="dashboard-stat-card">
      <div className={`dashboard-stat-icon ${color}`}>
        {icon}
      </div>

      <div className="dashboard-stat-value">
        {value}
      </div>

      <h3>{label}</h3>
      <p>{note}</p>
    </article>
  );
}

// ================= BOOKING TABLE =================

function BookingTable({
  bookings,
  getParking,
  formatDate,
  onViewAll,
}) {
  return (
    <section className="dashboard-content-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Recent Bookings</h2>
          <p>Your latest parking activity.</p>
        </div>

        {onViewAll && (
          <button
            className="dashboard-text-button"
            onClick={onViewAll}
          >
            View All <FaArrowRight />
          </button>
        )}
      </div>

      <div className="dashboard-table-wrap">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Parking Location</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => {
              const parking = getParking(booking.parkingId);

              return (
                <tr key={booking.id}>
                  <td className="booking-id-cell">
                    {booking.id}
                  </td>

                  <td>
                    {parking?.name || "Unknown Parking"}
                  </td>

                  <td>{formatDate(booking.date)}</td>
                  <td>₹{booking.amount}</td>

                  <td>
                    <span
                      className={`dashboard-status ${booking.status.toLowerCase()}`}
                    >
                      {booking.status === "Upcoming" && <FaClock />}
                      {booking.status === "Completed" && <FaCheckCircle />}
                      {booking.status === "Cancelled" && <FaTimesCircle />}
                      {booking.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {bookings.length === 0 && (
          <EmptyState message="No matching bookings found." />
        )}
      </div>
    </section>
  );
}

// ================= EMPTY STATE =================

function EmptyState({ message }) {
  return (
    <div className="dashboard-empty-state">
      <FaParking />
      <p>{message}</p>
    </div>
  );
}

export default Dashboard;
