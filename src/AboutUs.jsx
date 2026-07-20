import { Link } from 'react-router-dom';

function AboutUs() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="landing-title">
          Welcome to <span className="highlight">Paradise Nursery</span>
        </h1>
        <p className="landing-subtitle">
          Where Green Meets Serenity
        </p>
        <div className="landing-description">
          <p>
            At Paradise Nursery, we are passionate about bringing nature closer
            to you. Our collection of beautiful house plants is carefully curated
            to enhance your living spaces, purify your air, and bring joy to
            your everyday life.
          </p>
          <p>
            Whether you're looking for aromatic herbs for your kitchen,
            medicinal plants for wellness, or decorative greenery to liven up
            your home — we have the perfect plant waiting for you.
          </p>
        </div>
        <Link to="/products" className="get-started-btn">
          Get Started
        </Link>
      </div>
    </div>
  );
}

export default AboutUs;
