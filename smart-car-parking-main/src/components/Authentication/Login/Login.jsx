
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sun,
  Moon,
  ShieldCheck,
  Zap,
  MapPin,
  Car,
} from "lucide-react";

import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Login Handler
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("Invalid server response.");
      }

      // Save token and user details
      localStorage.setItem("smartpark_token", data.token);

      localStorage.setItem(
        "smartpark_user",
        JSON.stringify(data.user)
      );

      // Redirect according to role
      if (data.user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        const redirectPath = location.state?.from;

        navigate(redirectPath || "/dashboard", {
          replace: true,
        });
      }
    } catch (err) {
      setError(
        err.message || "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-page ${darkMode ? "dark-mode" : ""}`}>

      {/* ================= LEFT SECTION ================= */}
      <section className="login-left">

        {/* Brand */}
        <Link to="/" className="login-brand">
          <div className="login-brand-icon">
            <Car size={29} strokeWidth={2.4} />
          </div>

          <div className="login-brand-text">
            <h2>
              Smart<span>Park</span>
            </h2>
            <p>Search. Park. Drive.</p>
          </div>
        </Link>

        {/* Main Content */}
        <div className="login-left-content">

          <span className="login-eyebrow">
            WELCOME BACK
          </span>

          <h1>
            Your Parking,
            <br />
            <span>One Login</span>
            <br />
            Away.
          </h1>

          <p className="login-left-description">
            Login to your SmartPark account and manage your
            parking bookings, payments and parking activity
            from one simple place.
          </p>

          {/* Features */}
          <div className="login-features">

            <div className="login-feature">
              <div className="login-feature-icon green">
                <Zap size={21} fill="currentColor" />
              </div>

              <div>
                <h4>Quick Booking</h4>
                <p>Find and reserve parking faster</p>
              </div>
            </div>

            <div className="login-feature">
              <div className="login-feature-icon blue">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h4>Secure Account</h4>
                <p>Your information stays protected</p>
              </div>
            </div>

            <div className="login-feature">
              <div className="login-feature-icon purple">
                <MapPin size={22} />
              </div>

              <div>
                <h4>Easy Parking</h4>
                <p>Discover available parking spaces</p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Stats */}
        <div className="login-stats">

          <div className="login-stat">
            <strong>500+</strong>
            <span>Parking Spots</span>
          </div>

          <div className="login-stat">
            <strong>10K+</strong>
            <span>Happy Drivers</span>
          </div>

          <div className="login-stat">
            <strong>24/7</strong>
            <span>Support</span>
          </div>

        </div>

      </section>

      {/* ================= RIGHT SECTION ================= */}
      <section className="login-right">

        {/* Top Bar */}
        <div className="login-top-bar">

          <Link to="/" className="login-back-home">
            <ArrowLeft size={19} />
            <span>Back to Home</span>
          </Link>

          {/* Theme */}
          <div className="login-theme-switch">

            <button
              type="button"
              className={!darkMode ? "active" : ""}
              onClick={() => setDarkMode(false)}
            >
              <Sun size={18} />
              <span>Light</span>
            </button>

            <button
              type="button"
              className={darkMode ? "active" : ""}
              onClick={() => setDarkMode(true)}
            >
              <Moon size={18} />
              <span>Dark</span>
            </button>

          </div>

        </div>

        {/* Login Card */}
        <div className="login-card">

          {/* Heading */}
          <div className="login-form-heading">

            <h2>
              Welcome <span>Back!</span>
            </h2>

            <p>
              Login to continue your smarter parking journey.
            </p>

          </div>

          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="login-form-group">

              <label htmlFor="login-email">
                Email Address
              </label>

              <div className="login-input-wrapper">

                <Mail size={20} />

                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />

              </div>

            </div>

            {/* Password */}
            <div className="login-form-group">

              <label htmlFor="login-password">
                Password
              </label>

              <div className="login-input-wrapper">

                <Lock size={20} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </div>

            {/* Remember + Forgot */}
            <div className="login-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                <span className="login-custom-checkbox">
                  {rememberMe && "✓"}
                </span>

                <span>Remember me</span>

              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            {/* Error Message */}
            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              <span>
                {loading ? "Logging in..." : "Login to Account"}
              </span>

              <ArrowRight size={21} />
            </button>

            {/* Divider */}
            <div className="login-divider">

              <span></span>

              <p>OR CONTINUE WITH</p>

              <span></span>

            </div>

            {/* Social Login */}
            <div className="login-social-buttons">

              <button
                type="button"
                className="login-social-btn"
                disabled
              >
                <span className="login-google-icon">
                  G
                </span>

                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                className="login-social-btn"
                disabled
              >
                <span className="login-apple-icon">
                  
                </span>

                <span>Continue with Apple</span>
              </button>

            </div>

            {/* Register */}
            <p className="login-register-text">
              Don't have an account?{" "}

              <Link to="/register">
                Create Account
              </Link>
            </p>

            {/* Security */}
            <div className="login-security-box">

              <div className="login-security-icon">
                <ShieldCheck size={26} />
              </div>

              <div>
                <strong>
                  Your account is protected.
                </strong>

                <p>
                  We use secure authentication to protect your data.
                </p>
              </div>

            </div>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Login;
