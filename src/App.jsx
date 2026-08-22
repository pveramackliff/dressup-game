import React, { useState } from 'react';
import MainMenu from './components/menu/MainMenu.jsx';
import GameStudio from './components/studio/GameStudio.jsx';

export default function App() {
  const [screenState, setScreenState] = useState('MENU');

  const handleStartGame = () => {
    setScreenState('GAME');
  };

  const handleReturnToMenu = () => {
    setScreenState('MENU');
  };

  let pantallaActual;

  if (screenState === 'MENU') {
    pantallaActual = <MainMenu onStartGame={handleStartGame} />;
  } else {
    pantallaActual = <GameStudio onReturnToMenu={handleReturnToMenu} />;
  }

  return (
    <div className="app-root">
      {pantallaActual}
    </div>
  );
}

