import React from 'react';

export default function ItemGallery({ activeCategory, items, equippedOutfit, onEquipItem }) {
  const equippedItemForCategory = equippedOutfit[activeCategory.id];

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(item));
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <section className="item-gallery">
      <div className="gallery-header">
        <h2 className="gallery-title">
          <i className={activeCategory.iconClass}></i> {activeCategory.name}
        </h2>
        <span className="gallery-count">{items.length} prendas</span>
      </div>

      <div className="gallery-grid">
        {items.map((item) => {
          const isEquipped = equippedItemForCategory?.id === item.id;
          return (
            <div
              key={item.id}
              className={`gallery-card ${isEquipped ? 'equipped' : ''}`}
              draggable
              onDragStart={(e) => handleDragStart(e, item)}
              onClick={() => onEquipItem(item)}
            >
              <div className="card-thumb-wrapper">
                <img src={item.thumbnailPath} alt={item.name} className="card-thumb" />
              </div>
              <span className="card-name">{item.name}</span>
              {isEquipped && (
                <div className="equipped-badge">
                  <i className="fa-solid fa-check"></i>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
