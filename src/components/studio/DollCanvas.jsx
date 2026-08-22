import React, { useState } from 'react';
import '../../styles/canvas.css';

export default function DollCanvas({ equippedOutfit, onDropItem }) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    try {
      const dataStr = e.dataTransfer.getData('text/plain');
      if (dataStr) {
        const item = JSON.parse(dataStr);
        if (item && item.categoryId) {
          onDropItem(item);
        }
      }
    } catch (err) {
      console.warn('Invalid drop payload:', err);
    }
  };

  return (
    <main className="doll-canvas-container">
      <div
        className={`doll-stage ${isDragOver ? 'drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Layer 10: Cuerpo / Skin Base */}
        {equippedOutfit.cuerpo && (
          <img
            src={equippedOutfit.cuerpo.imagePath}
            alt={equippedOutfit.cuerpo.name}
            className="doll-layer cuerpo"
          />
        )}

        {/* Layer 20: Shoes / Zapatos */}
        {equippedOutfit.shoes && (
          <img
            src={equippedOutfit.shoes.imagePath}
            alt={equippedOutfit.shoes.name}
            className="doll-layer shoes"
          />
        )}

        {/* Layer 30: Vestidos / Outfits */}
        {equippedOutfit.vestidos && (
          <img
            src={equippedOutfit.vestidos.imagePath}
            alt={equippedOutfit.vestidos.name}
            className="doll-layer vestidos"
          />
        )}

        {/* Layer 40: Pelos / Hairstyles */}
        {equippedOutfit.pelos && (
          <img
            src={equippedOutfit.pelos.imagePath}
            alt={equippedOutfit.pelos.name}
            className="doll-layer pelos"
          />
        )}

        <div className="drop-hint">
          <i className="fa-solid fa-hand-pointer"></i>
          <span>Arrastra o haz clic para vestir</span>
        </div>
      </div>
    </main>
  );
}
