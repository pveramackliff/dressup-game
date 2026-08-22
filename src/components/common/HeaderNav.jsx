import React from 'react';
import './HeaderNav.css';

export default function HeaderNav({ onReturnToMenu, onResetOutfit }) {
  return (
    <header className="header-nav">
      <div className="header-brand" onClick={onReturnToMenu}>
        <i className="fa-solid fa-sparkles"></i>
        <span>Kawaii Doll Studio</span>
      </div>

      <div className="header-actions">
        <button className="header-btn secondary" onClick={onResetOutfit} title="Reiniciar Armario">
          <i className="fa-solid fa-rotate-left"></i>
          <span>Reiniciar</span>
        </button>

        <button className="header-btn primary" onClick={onReturnToMenu} title="Volver al Menú Principal">
          <i className="fa-solid fa-house"></i>
          <span>Menú</span>
        </button>
      </div>
    </header>
  );
}
