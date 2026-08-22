import React, { useState } from 'react';
import HeaderNav from '../common/HeaderNav.jsx';
import CategorySidebar from './CategorySidebar.jsx';
import DollCanvas from './DollCanvas.jsx';
import ItemGallery from './ItemGallery.jsx';
import { CATEGORIES, getItemsByCategory, getCategoryById } from '../../services/assetCatalog.js';
import { outfitStorage } from '../../services/outfitStorage.js';
import '../../styles/studio.css';

export default function GameStudio({ onReturnToMenu }) {
  const [activeCategoryId, setActiveCategoryId] = useState('vestidos');
  const [equippedOutfit, setEquippedOutfit] = useState(() => outfitStorage.loadOutfit());

  const activeCategory = getCategoryById(activeCategoryId);
  const currentCategoryItems = getItemsByCategory(activeCategoryId);

  const handleEquipItem = (item) => {
    const updatedOutfit = {
      ...equippedOutfit,
      [item.categoryId]: item
    };
    setEquippedOutfit(updatedOutfit);
    outfitStorage.saveOutfit(updatedOutfit);
  };

  const handleResetOutfit = () => {
    const defaultState = outfitStorage.clearOutfit();
    setEquippedOutfit(defaultState);
  };

  return (
    <div className="studio-root">
      <HeaderNav onReturnToMenu={onReturnToMenu} onResetOutfit={handleResetOutfit} />
      
      <div className="studio-main-grid">
        <CategorySidebar
          categories={CATEGORIES}
          activeCategoryId={activeCategoryId}
          onSelectCategory={setActiveCategoryId}
        />

        <DollCanvas
          equippedOutfit={equippedOutfit}
          onDropItem={handleEquipItem}
        />

        <ItemGallery
          activeCategory={activeCategory}
          items={currentCategoryItems}
          equippedOutfit={equippedOutfit}
          onEquipItem={handleEquipItem}
        />
      </div>
    </div>
  );
}
