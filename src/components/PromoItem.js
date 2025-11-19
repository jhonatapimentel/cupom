import React from 'react';
import './PromoItem.css';

function PromoItem({ promo }) {
  const handleClick = () => {
    // Abre o link em nova aba
    window.open(promo.affiliateLink, '_blank', 'noopener,noreferrer');
  };

  const discount = Math.round(((promo.originalPrice - promo.currentPrice) / promo.originalPrice) * 100);

  return (
    <div className="promo-item" onClick={handleClick}>
      <div className="promo-image-container">
        <img 
          src={promo.image} 
          alt={promo.title}
          className="promo-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/100x100?text=Produto';
          }}
        />
      </div>
      
      <div className="promo-info">
        <h3 className="promo-title">{promo.title}</h3>
        <p className="promo-store">{promo.store}</p>
        <span className="promo-badge">{promo.platform}</span>
      </div>
      
      <div className="promo-pricing">
        <div className="current-price">R${promo.currentPrice.toLocaleString('pt-BR')}</div>
        <div className="original-price">R${promo.originalPrice.toLocaleString('pt-BR')}</div>
        {discount > 0 && (
          <div className="discount-badge">-{discount}%</div>
        )}
      </div>
    </div>
  );
}

export default PromoItem;

