import React from 'react';
import './PromoList.css';
import PromoItem from './PromoItem';

function PromoList({ promocoes }) {
  if (promocoes.length === 0) {
    return (
      <div className="no-results">
        <p>Nenhuma promoção encontrada. Tente buscar com outros termos.</p>
      </div>
    );
  }

  return (
    <div className="promo-list">
      {promocoes.map((promo) => (
        <PromoItem key={promo.id} promo={promo} />
      ))}
    </div>
  );
}

export default PromoList;

