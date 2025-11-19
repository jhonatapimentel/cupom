import React, { useState, useMemo } from 'react';
import './App.css';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import PromoList from './components/PromoList';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import { usePromocoes } from './hooks/usePromocoes';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [autoFetch, setAutoFetch] = useState(true); // Ativa busca automática

  // Busca promoções automaticamente do Mercado Livre
  const { promocoes, loading, error, refreshPromocoes } = usePromocoes(
    autoFetch,
    searchTerm.length > 2 ? searchTerm : '' // Só busca se tiver mais de 2 caracteres
  );

  // Filtra promoções baseado no termo de busca
  const filteredPromocoes = useMemo(() => {
    if (!searchTerm) return promocoes;

    const term = searchTerm.toLowerCase();
    return promocoes.filter(promo =>
      promo.title.toLowerCase().includes(term) ||
      promo.store.toLowerCase().includes(term) ||
      promo.category.toLowerCase().includes(term) ||
      promo.platform.toLowerCase().includes(term)
    );
  }, [promocoes, searchTerm]);

  return (
    <div className="App">
      <Header />
      <div className="main-container">
        <div className="content-card">
          <div className="promo-title">PROMO</div>
          
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <div className="hero-section">
            <h1 className="hero-title">
              Economize Inteligente: Suas Melhores Ofertas Estão Aqui!
            </h1>
            <p className="hero-description">
              Pesquise agora e encontre promoções incríveis, produtos baratos, cupons e ofertas do dia para economizar hoje!
            </p>
          </div>

          <div className="promocoes-section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Últimas Promoções</h2>
                <p className="section-description">
                  Confira abaixo as promoções mais recentes, atualizadas automaticamente para você não perder nenhuma oferta!
                </p>
              </div>
              <button 
                className="refresh-button" 
                onClick={refreshPromocoes}
                disabled={loading}
                title="Atualizar promoções"
              >
                🔄 Atualizar
              </button>
            </div>

            {error && (
              <div className="error-message">
                ⚠️ {error}. Mostrando produtos padrão.
              </div>
            )}

            {loading ? (
              <LoadingSpinner />
            ) : (
              <PromoList promocoes={filteredPromocoes} />
            )}
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;

