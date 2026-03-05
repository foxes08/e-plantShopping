import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import { useNavigate } from "react-router-dom";

function CartItem() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);

  const totalCost = items.reduce((sum, i) => sum + i.cost * i.quantity, 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrease = (item) => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.name));
    } else {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <span className="cart-empty-icon">🛒</span>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any plants yet.</p>
        <button className="btn btn-primary" onClick={() => navigate("/products")}>
          Browse Plants
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <span className="cart-item-count">
          {totalItems} item{totalItems !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {items.map((item) => (
            <div key={item.name} className="cart-card">
              <div className="cart-card-img-wrap">
                <img src={item.image} alt={item.name} className="cart-thumb" />
              </div>
              <div className="cart-card-info">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-unit-cost">
                  Unit price: <strong>${item.cost}</strong>
                </p>
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => handleDecrease(item)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => handleIncrease(item)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
              </div>
              <div className="cart-card-right">
                <p className="cart-subtotal">${(item.cost * item.quantity).toFixed(2)}</p>
                <button className="btn-delete" onClick={() => dispatch(removeItem(item.name))} aria-label={`Remove ${item.name}`}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal ({totalItems} items)</span>
            <span>${totalCost.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="free-label">Free</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${totalCost.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-block" onClick={() => alert("Thank you for your order! 🌿")}>
            Checkout
          </button>
          <button className="btn btn-outline btn-block" onClick={() => navigate("/products")}>
            Continue Shopping
          </button>
        </aside>
      </div>
    </div>
  );
}

export default CartItem;
