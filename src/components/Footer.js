import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-title">PROMO</div>
      <p className="footer-description">
        Encontrando as melhores ofertas para você economizar em suas compras online.
      </p>
      
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-section-title">Links Úteis</h3>
          <ul className="footer-links">
            <li><a href="#sobre">Sobre Nós</a></li>
            <li><a href="#privacidade">Política de Privacidade</a></li>
            <li><a href="#termos">Termos de Uso</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-section-title">Siga-nos</h3>
          <div className="social-icons">
            <a href="#facebook" aria-label="Facebook" className="social-icon facebook">f</a>
            <a href="#twitter" aria-label="Twitter" className="social-icon twitter">🐦</a>
            <a href="#instagram" aria-label="Instagram" className="social-icon instagram">📷</a>
          </div>
        </div>
      </div>
      
      <div className="footer-copyright">
        ©2024 PROMO. Todos os direitos reservados.
      </div>
    </footer>
  );
}

export default Footer;

