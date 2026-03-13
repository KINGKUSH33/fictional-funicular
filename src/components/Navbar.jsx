import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { cartItems } = useCart();
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">🎬</span>
        <span className="brand-name">PixVid</span>
      </Link>
      <div className="navbar-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/gallery" className={`nav-link ${isActive('/gallery')}`}>Gallery</Link>
        <Link to="/chat" className={`nav-link ${isActive('/chat')}`}>Chat Rooms</Link>
        <Link to="/videochat" className={`nav-link ${isActive('/videochat')}`}>Video Chat</Link>
        <Link to="/cart" className={`nav-link cart-link ${isActive('/cart')}`}>
          🛒 Cart
          {cartItems.length > 0 && (
            <span className="cart-badge">{cartItems.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}
