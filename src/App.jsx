import { Outlet, Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import "./App.css";

function App() {
  const location = useLocation();
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0));

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🌿</span>
          <span className="brand-name">Paradise Nursery</span>
        </Link>
        <nav className="navbar-links">
          <Link to="/" className={`nav-link ${location.pathname === "/" ? "active" : ""}`}>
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

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 Paradise Nursery. Bringing nature indoors.</p>
      </footer>
    </div>
  );
}

export default App;
