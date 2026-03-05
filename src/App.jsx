import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./App.css";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const cartCount = useSelector((state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0));

  return (
    <div className="app-wrapper">
      {/* ── Navbar ── */}
      <header className="navbar">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🌿</span>
          <span className="brand-name">Paradise Nursery</span>
        </Link>
        <nav className="navbar-links">
          <Link to="/" className={`nav-link ${isHome ? "active" : ""}`}>
            Home
          </Link>
          <Link to="/products" className={`nav-link ${location.pathname === "/products" ? "active" : ""}`}>
            Plants
          </Link>
          <Link to="/cart" className={`nav-link cart-link ${location.pathname === "/cart" ? "active" : ""}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>
      </header>

      {/* ── Landing Page — rendered directly in App.jsx ── */}
      {isHome && (
        <div className="landing-page">
          <section className="hero">
            <div className="hero-overlay" />
            <div className="hero-content">
              <p className="hero-eyebrow">Welcome to</p>
              <h1 className="hero-title">Paradise Nursery</h1>
              <p className="hero-subtitle">Curated house plants for every space — from air-purifying greens to fragrant aromatics. Bring nature indoors.</p>
              <button className="btn btn-hero" onClick={() => navigate("/products")}>
                Get Started
              </button>
            </div>
          </section>

          <section className="about-section">
            <div className="about-intro">
              <h2>About Us</h2>
              <p>Paradise Nursery is your trusted destination for premium indoor plants. Founded by passionate botanists, we curate every plant for quality, health, and beauty — delivered safely to your door.</p>
            </div>
            <div className="features">
              <div className="feature-card">
                <span className="feature-icon">🌍</span>
                <h3>Ethically Sourced</h3>
                <p>Every plant is responsibly grown from trusted nurseries worldwide.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">📦</span>
                <h3>Safe Delivery</h3>
                <p>Plants are carefully packaged to arrive healthy and ready to thrive.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">💬</span>
                <h3>Expert Advice</h3>
                <p>Our botanist team helps you pick the perfect plant for your space.</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ── Other Pages ── */}
      {!isHome && (
        <main className="main-content">
          <Outlet />
        </main>
      )}

      <footer className="footer">
        <p>© 2026 Paradise Nursery. Bringing nature indoors.</p>
      </footer>
    </div>
  );
}

export default App;
