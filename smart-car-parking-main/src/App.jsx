import { BrowserRouter, Routes, Route } from "react-router-dom";

// Home Components
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Parking from "./components/Parking/Parking";
import Features from "./components/Features/Features";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

// Pages
import FindParking from "./components/FindParking/FindParking";
import ParkingDetails from "./components/ParkingDetails/ParkingDetails";
import Booking from "./components/Booking/Booking";
import BookingConfirmation from "./components/BookingConfirmation/BookingConfirmation";

// Authentication
import Login from "./components/Authentication/Login/Login";
import Register from "./components/Authentication/Register/Register";
import Dashboard from "./components/Dashboard/Dashboard";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";

/* =========================================
   HOME PAGE
========================================= */

function Home() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <Parking />
        <Features />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

/* =========================================
   APP
========================================= */

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Parking Pages */}
        <Route path="/find-parking" element={<FindParking />} />
        <Route path="/parking/:id" element={<ParkingDetails />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />}/>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;