import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { cartItems, removeFromCart, checkout, total, checkoutDone, purchased } = useCart();

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>🛒 Your Cart</h1>
        <p>Review and purchase your selected media</p>
      </div>

      {checkoutDone && (
        <div className="checkout-success">
          🎉 Purchase successful! Your media is now available in your library.
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <span>🛒</span>
          <h2>Your cart is empty</h2>
          <p>Browse the gallery to find amazing media to purchase.</p>
          <Link to="/gallery" className="btn-browse">Browse Gallery</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-thumb">
                  <img src={item.thumbnail} alt={item.title} onError={(e) => { e.target.style.display = 'none'; }} />
                  <span className="cart-item-type">{item.type === 'video' ? '▶' : '📷'}</span>
                </div>
                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <div className="cart-item-meta">
                    <span className="type-badge">{item.type}</span>
                    <span className="category-badge">{item.category}</span>
                    {item.resolution && <span className="res-badge">{item.resolution}</span>}
                  </div>
                  <p>{item.description}</p>
                </div>
                <div className="cart-item-right">
                  <span className="cart-item-price">${item.price.toFixed(2)}</span>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove from cart"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-lines">
              {cartItems.map((item) => (
                <div key={item.id} className="summary-line">
                  <span>{item.title}</span>
                  <span>${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider" />
            <div className="summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={checkout}>
              Purchase Now — ${total.toFixed(2)}
            </button>
            <p className="secure-note">🔒 Secure simulated checkout</p>
          </div>
        </div>
      )}

      {purchased.length > 0 && (
        <div className="purchased-section">
          <h2>✅ Your Library ({purchased.length} items)</h2>
          <div className="purchased-grid">
            {purchased.map((item) => (
              <div key={item.id} className="purchased-item">
                <img src={item.thumbnail} alt={item.title} onError={(e) => { e.target.style.display = 'none'; }} />
                <div className="purchased-item-info">
                  <span className="purchased-type">{item.type === 'video' ? '▶' : '📷'}</span>
                  <span>{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
