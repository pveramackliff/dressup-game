import React from 'react';
import './MainMenu.css';

export default function MainMenu({ onStartGame }) {
  return (
    <div className="main-menu-container">
      <div className="main-menu-card">
        <div className="main-menu-badge">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
          <span>Kawaii Dream Studio</span>
        </div>

        <h1 className="main-menu-title">Estudio de Moda & Vestir</h1>
        
        <p className="main-menu-subtitle">
          Crea tus combinaciones favoritas con prendas dulces, peinados y accesorios encantadores.
        </p>

        <div className="main-menu-actions">
          <button className="start-btn" onClick={onStartGame}>
            <i className="fa-solid fa-play"></i>
            <span>¡Jugar Ahora!</span>
          </button>
        </div>
      </div>
    </div>
  );
}
