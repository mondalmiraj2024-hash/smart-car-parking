import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaParking,
  FaCalendarCheck,
  FaUsers,
  FaWallet,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaEyeSlash,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaChartLine,
  FaThLarge,
  FaCreditCard,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import "./AdminDashboard.css";
import "./AdminSidebar.css";

// ================= ADMIN SIDEBAR MENU =================

const menuItems = [
  { id: "overview", label: "Overview", icon: FaThLarge },
  { id: "parking", label: "Manage Parking", icon: FaParking },
  { id: "bookings", label: "Manage Bookings", icon: FaCalendarCheck },
  { id: "users", label: "Manage Users", icon: FaUsers },
  { id: "payments", label: "Payments & Revenue", icon: FaCreditCard },
  { id: "reports", label: "Reports & Analytics", icon: FaChartLine },
  { id: "settings", label: "Settings", icon: FaCog },
];

const initialBookings = [
  {
    id: "SP10001",
    customer: "Rahul Sharma",
    parkingId: 1,
    date: "2026-11-08",
    amount: 90,
    status: "Upcoming",
  },
  {
    id: "SP10002",
    customer: "Priya Das",
    parkingId: 2,
    date: "2026-10-25",
    amount: 40,
    status: "Completed",
  },
  {
    id: "SP10003",
    customer: "Amit Kumar",
    parkingId: 3,
    date: "2026-10-18",
    amount: 100,
    status: "Cancelled",
  },
];

const demoUsers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@example.com", status: "Active" },
  { id: 2, name: "Priya Das", email: "priya@example.com", status: "Active" },
  { id: 3, name: "Amit Kumar", email: "amit@example.com", status: "Active" },
  { id: 4, name: "Sneha Roy", email: "sneha@example.com", status: "Active" },
];

const emptyForm = {
  name: "",
  address: "",
  city: "",
  price: "",
  type: "Indoor",
  total: "",
  available: "",
  image: "",
  description: "",
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("overview");
  const [listings, setListings] = useState([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [listingsError, setListingsError] = useState("");
  const [savingParking, setSavingParking] = useState(false);
  const [bookings] = useState(initialBookings);
  const [users] = useState(demoUsers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [filterStatus, setFilterStatus] = useState("All");

  const API_URL = "http://localhost:5000/api/parking";

  // MongoDB records use _id; the existing dashboard uses id.
  const normalizeParking = (parking) => ({ ...parking, id: parking._id });

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("smartpark_token") || ""}`,
  });

  const fetchAdminParkings = async () => {
    setListingsLoading(true);
    setListingsError("");
    try {
      if (!localStorage.getItem("smartpark_token")) {
        throw new Error("Admin login session not found. Please log in again.");
      }
      const response = await fetch(`${API_URL}/admin`, {
        headers: getAuthHeaders(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to load parking listings.");
      setListings((data.parkings || []).map(normalizeParking));
    } catch (error) {
      setListingsError(error.message);
    } finally {
      setListingsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminParkings();
  }, []);

  const publishedListings = listings.filter((item) => item.published);
  const completedBookings = bookings.filter(
    (item) => item.status === "Completed"
  );

  const revenue = completedBookings.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const getParkingName = (id) =>
    listings.find((item) => item.id === id)?.name || "Unknown Parking";

  const filteredListings = useMemo(() => {
    const query = search.toLowerCase();

    return listings.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.address.toLowerCase().includes(query) ||
        item.city.toLowerCase().includes(query);

      const matchesStatus =
        filterStatus === "All" ||
        (filterStatus === "Published" && item.published) ||
        (filterStatus === "Unpublished" && !item.published);

      return matchesSearch && matchesStatus;
    });
  }, [listings, search, filterStatus]);

  const pageTitles = {
    overview: "Admin Overview",
    parking: "Manage Parking",
    bookings: "Manage Bookings",
    users: "Manage Users",
    payments: "Payments & Revenue",
    reports: "Reports & Analytics",
    settings: "Admin Settings",
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setActivePage("parking");
  };

  const openEditForm = (parking) => {
    setEditingId(parking.id);
    setForm({
      name: parking.name,
      address: parking.address,
      city: parking.city,
      price: parking.price,
      type: parking.type,
      total: parking.total,
      available: parking.available,
      image: parking.image,
      description: parking.description,
    });
    setShowForm(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSaveParking = async (e) => {
    e.preventDefault();
    const total = Number(form.total);
    const available = Number(form.available);
    const price = Number(form.price);

    if (
      !form.name.trim() || !form.address.trim() || !form.city.trim() ||
      !form.image.trim() || !Number.isFinite(price) || price < 1 ||
      !Number.isInteger(total) || total < 1 ||
      !Number.isInteger(available) || available < 0 || available > total
    ) {
      alert("Please enter valid parking details.");
      return;
    }

    const payload = {
      ...form,
      price,
      total,
      available,
      features: [form.type, "Security"],
    };

    setSavingParking(true);
    setListingsError("");
    try {
      const isEditing = editingId !== null;
      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify(payload),
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to save parking listing.");

      await fetchAdminParkings();
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      alert(data.message || "Parking listing saved successfully.");
    } catch (error) {
      setListingsError(error.message);
      alert(error.message);
    } finally {
      setSavingParking(false);
    }
  };

  const togglePublish = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}/publish`, {
        method: "PATCH",
        headers: getAuthHeaders(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to update listing visibility.");
      await fetchAdminParkings();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteParking = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this parking listing?");
    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to delete parking listing.");
      await fetchAdminParkings();
      alert(data.message || "Parking listing deleted successfully.");
    } catch (error) {
      alert(error.message);
    }
  };

  const renderOverview = () => (
    <>
      <div className="admin-welcome">
        <div>
          <span className="admin-eyebrow">SMARTPARK MANAGEMENT</span>
          <h1>Welcome back, Admin! 👋</h1>
          <p>Here's an overview of your parking platform.</p>
        </div>

        <button className="admin-primary-button" onClick={openAddForm}>
          <FaPlus /> Add Parking
        </button>
      </div>

      <div className="admin-stats-grid">
        <StatCard
          icon={<FaParking />}
          value={listings.length}
          label="Total Listings"
          note={`${publishedListings.length} currently published`}
          color="blue"
        />
        <StatCard
          icon={<FaCalendarCheck />}
          value={bookings.length}
          label="Total Bookings"
          note="All booking records"
          color="green"
        />
        <StatCard
          icon={<FaUsers />}
          value={users.length}
          label="Registered Users"
          note="Demo customer accounts"
          color="purple"
        />
        <StatCard
          icon={<FaWallet />}
          value={`₹${revenue}`}
          label="Total Revenue"
          note="Completed demo bookings"
          color="orange"
        />
      </div>

      <div className="admin-overview-grid">
        <section className="admin-content-card">
          <div className="admin-card-heading">
            <div>
              <h2>Recent Bookings</h2>
              <p>Latest customer booking activity.</p>
            </div>
            <button
              className="admin-link-button"
              onClick={() => setActivePage("bookings")}
            >
              View All
            </button>
          </div>

          <div className="admin-simple-list">
            {bookings.slice(0, 4).map((booking) => (
              <div className="admin-booking-item" key={booking.id}>
                <div className="admin-booking-icon">
                  <FaCalendarCheck />
                </div>
                <div className="admin-booking-info">
                  <strong>{booking.customer}</strong>
                  <span>{getParkingName(booking.parkingId)}</span>
                </div>
                <div className="admin-booking-amount">
                  <strong>₹{booking.amount}</strong>
                  <StatusBadge status={booking.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-content-card">
          <div className="admin-card-heading">
            <div>
              <h2>Listing Overview</h2>
              <p>Current parking listing status.</p>
            </div>
          </div>

          <div className="admin-listing-overview">
            <div>
              <span>Published</span>
              <strong>{publishedListings.length}</strong>
            </div>
            <div className="admin-progress-track">
              <span
                style={{
                  width: `${
                    listings.length
                      ? (publishedListings.length / listings.length) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
            <div>
              <span>Unpublished</span>
              <strong>{listings.length - publishedListings.length}</strong>
            </div>
          </div>

          <button
            className="admin-outline-button"
            onClick={() => setActivePage("parking")}
          >
            Manage Listings
          </button>
        </section>
      </div>

      <section className="admin-content-card">
        <div className="admin-card-heading">
          <div>
            <h2>Parking Listings</h2>
            <p>Recently added parking spaces.</p>
          </div>
          <button
            className="admin-link-button"
            onClick={() => setActivePage("parking")}
          >
            View All
          </button>
        </div>

        {listingsError && <p className="admin-demo-note" role="alert">{listingsError}</p>}
        {listingsLoading && <p className="admin-demo-note">Loading parking listings...</p>}

        <ParkingTable
          listings={listings.slice(0, 5)}
          onEdit={openEditForm}
          onDelete={deleteParking}
          onTogglePublish={togglePublish}
        />
      </section>
    </>
  );

  const renderParking = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading admin-parking-heading">
        <div>
          <h2>All Parking Listings</h2>
          <p>Add, edit, publish or remove parking spaces.</p>
        </div>
        <button className="admin-primary-button" onClick={openAddForm}>
          <FaPlus /> Add New Parking
        </button>
      </div>

      {showForm && (
        <form className="admin-parking-form" onSubmit={handleSaveParking}>
          <div className="admin-form-heading">
            <h3>{editingId !== null ? "Edit Parking" : "Add New Parking"}</h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="admin-close-form"
            >
              ✕
            </button>
          </div>

          <div className="admin-form-grid">
            <div>
              <label>Parking Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="e.g. City Mall Parking"
                required
              />
            </div>

            <div>
              <label>Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleFormChange}
                placeholder="Full parking address"
                required
              />
            </div>

            <div>
              <label>City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleFormChange}
                placeholder="City"
                required
              />
            </div>

            <div>
              <label>Price Per Hour (₹)</label>
              <input
                type="number"
                min="1"
                name="price"
                value={form.price}
                onChange={handleFormChange}
                placeholder="30"
                required
              />
            </div>

            <div>
              <label>Parking Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleFormChange}
              >
                <option>Indoor</option>
                <option>Covered</option>
                <option>Outdoor</option>
              </select>
            </div>

            <div>
              <label>Total Slots</label>
              <input
                type="number"
                min="1"
                name="total"
                value={form.total}
                onChange={handleFormChange}
                placeholder="100"
                required
              />
            </div>

            <div>
              <label>Available Slots</label>
              <input
                type="number"
                min="0"
                name="available"
                value={form.available}
                onChange={handleFormChange}
                placeholder="80"
                required
              />
            </div>

            <div>
              <label>Image URL</label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleFormChange}
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            <div className="admin-form-full">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleFormChange}
                placeholder="Describe this parking facility..."
                rows="3"
              />
            </div>
          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-cancel-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className="admin-primary-button" disabled={savingParking}>
              {savingParking ? "Saving..." : editingId !== null ? "Save Changes" : "Add Parking"}
            </button>
          </div>
        </form>
      )}

      {listingsError && <p className="admin-demo-note" role="alert">{listingsError}</p>}
      {listingsLoading && <p className="admin-demo-note">Loading parking listings...</p>}

      <div className="admin-table-toolbar">
        <div className="admin-search-box">
          <FaSearch />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search parking name, address or city..."
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="admin-filter-select"
        >
          <option>All</option>
          <option>Published</option>
          <option>Unpublished</option>
        </select>
      </div>

      <ParkingTable
        listings={filteredListings}
        onEdit={openEditForm}
        onDelete={deleteParking}
        onTogglePublish={togglePublish}
      />
    </section>
  );

  const renderBookings = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>All Bookings</h2>
          <p>Review customer parking reservations.</p>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Parking Location</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="admin-id-cell">{booking.id}</td>
                <td>{booking.customer}</td>
                <td>{getParkingName(booking.parkingId)}</td>
                <td>{formatDate(booking.date)}</td>
                <td>₹{booking.amount}</td>
                <td><StatusBadge status={booking.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderUsers = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Registered Users</h2>
          <p>Customer accounts registered on SmartPark.</p>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Account Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>USR{String(user.id).padStart(3, "0")}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><StatusBadge status={user.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderPayments = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Payments & Revenue</h2>
          <p>Revenue calculated from completed demo bookings.</p>
        </div>
      </div>

      <div className="admin-revenue-highlight">
        <div className="admin-revenue-icon"><FaWallet /></div>
        <span>Total Demo Revenue</span>
        <strong>₹{revenue}</strong>
        <small>{completedBookings.length} completed demo transactions</small>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Payment Status</th>
            </tr>
          </thead>
          <tbody>
            {completedBookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.customer}</td>
                <td>₹{booking.amount}</td>
                <td><StatusBadge status="Completed" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderReports = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Reports & Analytics</h2>
          <p>Summary of the current demo platform data.</p>
        </div>
      </div>

      <div className="admin-report-grid">
        <div><FaParking /><span>Total Listings</span><strong>{listings.length}</strong></div>
        <div><FaCheckCircle /><span>Published Listings</span><strong>{publishedListings.length}</strong></div>
        <div><FaCalendarCheck /><span>Bookings</span><strong>{bookings.length}</strong></div>
        <div><FaChartLine /><span>Completed Revenue</span><strong>₹{revenue}</strong></div>
      </div>
      <p className="admin-demo-note">
        Charts and date-based reports will be connected to real booking records later.
      </p>
    </section>
  );

  const renderSettings = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Admin Settings</h2>
          <p>Manage platform administration preferences.</p>
        </div>
      </div>

      {["Admin Profile", "Password & Security", "Platform Preferences"].map((item) => (
        <div className="admin-setting-row" key={item}>
          <div>
            <strong>{item}</strong>
            <p>Configuration will be available after backend integration.</p>
          </div>
          <span>Coming soon</span>
        </div>
      ))}
    </section>
  );

  const pageContent = {
    overview: renderOverview,
    parking: renderParking,
    bookings: renderBookings,
    users: renderUsers,
    payments: renderPayments,
    reports: renderReports,
    settings: renderSettings,
  };

  return (
    <div className="admin-layout">
      {/* ADMIN SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <FaParking />
          </div>

          <span>
            Smart<span>Park</span>
          </span>
        </div>

        <div className="admin-panel-label">ADMIN PANEL</div>

        <nav className="admin-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-item ${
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

        <div className="admin-sidebar-bottom">
          <div className="admin-help-card">
            <strong>Admin Support</strong>
            <p>Need help managing SmartPark?</p>
            <a href="mailto:support@smartpark.example">
              Contact Support
            </a>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={() => {
              localStorage.removeItem("smartpark_token");
              localStorage.removeItem("smartpark_user");
              navigate("/", { replace: true });
            }}
          >
            <FaSignOutAlt />
            <span>Back to Home</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span>SMARTPARK /</span>
            <strong>{pageTitles[activePage]}</strong>
          </div>

          <div className="admin-topbar-right">
            <button className="admin-notification-button" title="Notifications">
              <FaBell />
              <i />
            </button>
            <div className="admin-user-mini">
              <div className="admin-user-avatar">AD</div>
              <div>
                <strong>Administrator</strong>
                <span>Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        <div className="admin-page-content">
          {pageContent[activePage]()}
        </div>

        <footer className="admin-footer">
          © 2026 SmartPark Admin Panel. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

function StatCard({ icon, value, label, note, color }) {
  return (
    <article className="admin-stat-card">
      <div className={`admin-stat-icon ${color}`}>{icon}</div>
      <strong className="admin-stat-value">{value}</strong>
      <h3>{label}</h3>
      <p>{note}</p>
    </article>
  );
}

function StatusBadge({ status }) {
  const className = status.toLowerCase();

  return (
    <span className={`admin-status-badge ${className}`}>
      {status === "Upcoming" && <FaClock />}
      {status === "Completed" && <FaCheckCircle />}
      {status === "Cancelled" && <FaTimesCircle />}
      {status === "Active" && <FaCheckCircle />}
      {status}
    </span>
  );
}

function ParkingTable({ listings, onEdit, onDelete, onTogglePublish }) {
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Parking Space</th>
            <th>Location</th>
            <th>Price / Hour</th>
            <th>Slots</th>
            <th>Visibility</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {listings.map((parking) => (
            <tr key={parking.id}>
              <td>
                <div className="admin-parking-cell">
                  <img src={parking.image} alt={parking.name} />
                  <div>
                    <strong>{parking.name}</strong>
                    <span>{parking.type}</span>
                  </div>
                </div>
              </td>
              <td>{parking.address}</td>
              <td>₹{parking.price}</td>
              <td>{parking.available}/{parking.total}</td>
              <td>
                <span className={`admin-status-badge ${
                  parking.published ? "published" : "unpublished"
                }`}>
                  {parking.published ? "Published" : "Unpublished"}
                </span>
              </td>
              <td>
                <div className="admin-row-actions">
                  <button
                    title="Edit"
                    onClick={() => onEdit(parking)}
                    className="edit"
                  >
                    <FaEdit />
                  </button>
                  <button
                    title={parking.published ? "Unpublish" : "Publish"}
                    onClick={() => onTogglePublish(parking.id)}
                    className="visibility"
                  >
                    {parking.published ? <FaEyeSlash /> : <FaEye />}
                  </button>
                  <button
                    title="Delete"
                    onClick={() => onDelete(parking.id)}
                    className="delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {listings.length === 0 && (
        <div className="admin-empty-state">
          <FaParking />
          <p>No parking listings found.</p>
        </div>
      )}
    </div>
  );
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default AdminDashboard;