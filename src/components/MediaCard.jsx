import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './MediaCard.css';

export default function MediaCard({ item }) {
  const { addToCart, isInCart, isPurchased } = useCart();
  const [showPreview, setShowPreview] = useState(false);
  const [imageError, setImageError] = useState(false);

  const inCart = isInCart(item.id);
  const purchased = isPurchased(item.id);

  return (
    <div className="media-card">
      <div className="card-thumbnail" onClick={() => item.type === 'video' && setShowPreview(true)}>
        {!imageError ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="thumbnail-fallback">
            {item.type === 'video' ? '🎬' : '📷'}
          </div>
        )}
        <div className="card-type-badge">{item.type === 'video' ? '▶ Video' : '📷 Photo'}</div>
        <div className="card-category">{item.category}</div>
        {item.type === 'video' && (
          <div className="play-overlay">
            <span className="play-icon">▶</span>
          </div>
        )}
        {purchased && <div className="purchased-overlay">✓ Owned</div>}
      </div>

      {showPreview && item.preview && (
        <div className="video-modal" onClick={() => setShowPreview(false)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowPreview(false)}>✕</button>
            <h3>{item.title} — Preview</h3>
            <video controls autoPlay src={item.preview} />
            <p className="preview-notice">🔒 Purchase to unlock the full version</p>
          </div>
        </div>
      )}

      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-desc">{item.description}</p>
        <div className="card-meta">
          {item.duration && <span>⏱ {item.duration}</span>}
          <span>🖼 {item.resolution}</span>
        </div>
        <div className="card-footer">
          <span className="card-price">${item.price.toFixed(2)}</span>
          {purchased ? (
            <button className="btn-purchased" disabled>✓ Purchased</button>
          ) : inCart ? (
            <button className="btn-in-cart" disabled>In Cart</button>
          ) : (
            <button className="btn-add-cart" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
