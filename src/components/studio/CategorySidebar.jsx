import React from 'react';

export default function CategorySidebar({ categories, activeCategoryId, onSelectCategory }) {
  return (
    <aside className="category-sidebar">
      <h2 className="sidebar-title">Categorías</h2>
      <nav className="category-nav">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              className={`category-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <i className={cat.iconClass}></i>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
