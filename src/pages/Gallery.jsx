import { useState, useMemo } from 'react';
import { mediaItems } from '../data/mediaData';
import MediaCard from '../components/MediaCard';
import './Gallery.css';

const CATEGORIES = ['All', ...Array.from(new Set(mediaItems.map((i) => i.category)))];
const TYPES = ['All', 'Video', 'Photo'];

export default function Gallery() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    let items = [...mediaItems];

    if (type !== 'All') items = items.filter((i) => i.type === type.toLowerCase());
    if (category !== 'All') items = items.filter((i) => i.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);

    return items;
  }, [search, category, type, sort]);

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <h1>Media Gallery</h1>
        <p>Browse and purchase premium videos &amp; photos</p>
      </div>

      <div className="gallery-controls">
        <input
          className="search-input"
          type="text"
          placeholder="🔍  Search media..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-row">
          <div className="filter-group">
            <label>Type</label>
            <div className="pill-group">
              {TYPES.map((t) => (
                <button
                  key={t}
                  className={`pill ${type === t ? 'active' : ''}`}
                  onClick={() => setType(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label>Category</label>
            <div className="pill-group">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={`pill ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group sort-group">
            <label>Sort by</label>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
              <option value="default">Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>🔍</span>
          <p>No media found for your filters.</p>
          <button onClick={() => { setSearch(''); setCategory('All'); setType('All'); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <p className="results-count">{filtered.length} item{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="gallery-grid">
            {filtered.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
