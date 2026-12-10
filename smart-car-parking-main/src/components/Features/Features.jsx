import {
  FaSearchLocation,
  FaCalendarCheck,
  FaCreditCard,
  FaShieldAlt
} from "react-icons/fa";

import "./Features.css";

function Features() {

  const features = [
    {
      icon: <FaSearchLocation />,
      number: "01",
      title: "Find Parking",
      text: "Search for nearby parking spaces using your location or destination."
    },
    {
      icon: <FaCalendarCheck />,
      number: "02",
      title: "Book Instantly",
      text: "Reserve your parking spot in just a few clicks before you arrive."
    },
    {
      icon: <FaCreditCard />,
      number: "03",
      title: "Pay Securely",
      text: "Make fast and secure payments using UPI, cards or other methods."
    },
    {
      icon: <FaShieldAlt />,
      number: "04",
      title: "Park Safely",
      text: "Enjoy secure parking with verified locations and reliable support."
    }
  ];

  return (
    <section className="features-section" id="features">

      <div className="features-container">

        <div className="features-heading">

          <span className="section-label">
            SMART FEATURES
          </span>

          <h2>
            Everything You Need
            <span> For Easy Parking</span>
          </h2>

          <p>
            Powerful features designed to make your
            parking experience simple and convenient.
          </p>

        </div>

        <div className="features-grid">

          {features.map((feature, index) => (

            <div
              className={`feature-card feature-${index + 1}`}
              key={feature.number}
            >

              <div className="feature-top">

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <span className="feature-number">
                  {feature.number}
                </span>

              </div>

              <h3>
                {feature.title}
              </h3>

              <p>
                {feature.text}
              </p>

              <div className="feature-line"></div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;