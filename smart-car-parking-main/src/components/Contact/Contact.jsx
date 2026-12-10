import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaClock
} from "react-icons/fa";

import "./Contact.css";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Thank you! Your message has been sent successfully."
    );

    e.target.reset();
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* LEFT */}

        <div className="contact-info">

          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2>
            We're Here
            <span>To Help You.</span>
          </h2>

          <p>
            Have questions about SmartPark? Contact our
            support team and we'll be happy to help you.
          </p>

          <div className="contact-items">

            <div className="contact-item">

              <div className="contact-item-icon green">
                <FaPhoneAlt />
              </div>

              <div>
                <span>Call Us</span>
                <strong>+91 98765 43210</strong>
              </div>

            </div>

            <div className="contact-item">

              <div className="contact-item-icon blue">
                <FaEnvelope />
              </div>

              <div>
                <span>Email Us</span>
                <strong>support@smartpark.com</strong>
              </div>

            </div>

            <div className="contact-item">

              <div className="contact-item-icon purple">
                <FaMapMarkerAlt />
              </div>

              <div>
                <span>Our Location</span>
                <strong>Mumbai, Maharashtra, India</strong>
              </div>

            </div>

            <div className="contact-item">

              <div className="contact-item-icon orange">
                <FaClock />
              </div>

              <div>
                <span>Support Hours</span>
                <strong>Available 24/7</strong>
              </div>

            </div>

          </div>

        </div>

        {/* FORM */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="form-title">
            <h3>Send Us a Message</h3>
            <p>
              We'll get back to you as soon as possible.
            </p>
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Your Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label>Subject</label>

            <input
              type="text"
              placeholder="What is your question?"
              required
            />
          </div>

          <div className="form-group">
            <label>Message</label>

            <textarea
              rows="5"
              placeholder="Write your message here..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="send-button"
          >
            Send Message
            <FaPaperPlane />
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;