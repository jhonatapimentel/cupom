import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Buscando as melhores ofertas...</p>
    </div>
  );
}

export default LoadingSpinner;

