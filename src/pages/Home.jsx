import { Link } from 'react-router-dom';
import { mediaItems } from '../data/mediaData';
import MediaCard from '../components/MediaCard';
import './Home.css';

const featured = mediaItems.slice(0, 4);

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">🎬 Videos & Photos Marketplace</div>
          <h1 className="hero-title">
            Discover &amp; Buy<br />
            <span className="gradient-text">Stunning Media</span>
          </h1>
          <p className="hero-subtitle">
            Browse a curated collection of premium videos and photos.
            Purchase, download, and enjoy — or jump into a live chat.
          </p>
          <div className="hero-actions">
            <Link to="/gallery" className="btn-primary">Browse Gallery →</Link>
            <Link to="/chat" className="btn-secondary">Join Chat Rooms</Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><span>{mediaItems.filter(i => i.type === 'video').length}</span> Videos</div>
            <div className="stat"><span>{mediaItems.filter(i => i.type === 'photo').length}</span> Photos</div>
            <div className="stat"><span>5</span> Chat Rooms</div>
            <div className="stat"><span>HD</span> Quality</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="section-title">Everything You Need</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🖼️</span>
            <h3>Photo Gallery</h3>
            <p>High-resolution photos from professional photographers, available for instant purchase.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎥</span>
            <h3>Video Library</h3>
            <p>4K and 1080p video clips with preview. Buy the full version anytime.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">💬</span>
            <h3>Chat Rooms</h3>
            <p>Connect with creators and fellow enthusiasts in topic-based chat rooms.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📹</span>
            <h3>Video Chat</h3>
            <p>Start a live face-to-face video call directly in your browser — no plugins needed.</p>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Media</h2>
          <Link to="/gallery" className="view-all-link">View all →</Link>
        </div>
        <div className="featured-grid">
          {featured.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to explore?</h2>
        <p>Join thousands of creators and buyers on PixVid.</p>
        <div className="cta-actions">
          <Link to="/gallery" className="btn-primary">Shop Now</Link>
          <Link to="/videochat" className="btn-secondary">Try Video Chat</Link>
        </div>
      </section>
    </div>
  );
}
