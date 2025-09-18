import React, { useState } from "react";
import { photos } from "../assets/assets";
import "./Portfolio.css";

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Get all unique categories
  const categories = ["All", ...new Set(photos.map((photo) => photo.category))];

  // Filter photos based on selected category
  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="container">
        <h2 className="section-title">My Portfolio</h2>
        <p className="section-subtitle">
          A collection of my finest work across different categories
        </p>

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="photo-grid">
          {filteredPhotos.map((photo) => (
            <div key={photo.id} className="photo-item">
              <div className="photo-card">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="photo-image"
                />
                <div className="photo-overlay">
                  <div className="photo-info">
                    <h3 className="photo-title">{photo.title}</h3>
                    <p className="photo-category">{photo.category}</p>
                    <p className="photo-description">{photo.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredPhotos.length === 0 && (
          <div className="empty-state">
            <h3>No photos found in this category</h3>
            <p>Try selecting a different category</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
