import { useNavigate } from "react-router-dom";

function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Welcome to</p>
          <h1 className="hero-title">Paradise Nursery</h1>
          <p className="hero-subtitle">Curated house plants for every space — from air-purifying greens to fragrant aromatics.</p>
          <button className="btn btn-primary" onClick={() => navigate("/products")}>
            Shop Plants
          </button>
        </div>
        <div className="hero-visual">
          <div className="hero-plant-grid">
            <span className="big-plant">🌿</span>
            <span className="big-plant">🌱</span>
            <span className="big-plant">🍃</span>
            <span className="big-plant">🌾</span>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">🌍</span>
          <h3>Ethically Sourced</h3>
          <p>Every plant is responsibly grown and harvested from trusted nurseries worldwide.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">📦</span>
          <h3>Safe Delivery</h3>
          <p>Plants are carefully packaged to arrive healthy and ready to thrive in your space.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">💬</span>
          <h3>Expert Advice</h3>
          <p>Our team of botanists is always ready to help you pick the perfect plant.</p>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
