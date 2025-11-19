import { useState, useEffect } from 'react';
import { searchMercadoLivreProducts, getMercadoLivrePromotions, getPopularCategories } from '../services/mercadoLivreService';
import { generateMercadoLivreLink } from '../config/affiliate';
import { promocoes as defaultPromocoes } from '../data/promocoes';

/**
 * Hook para gerenciar promoções dinâmicas
 * Busca produtos automaticamente do Mercado Livre e combina com produtos estáticos
 */
export const usePromocoes = (autoFetch = false, searchQuery = '') => {
  const [promocoes, setPromocoes] = useState(defaultPromocoes);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Busca produtos do Mercado Livre automaticamente
  useEffect(() => {
    if (autoFetch) {
      fetchPromocoes();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFetch, searchQuery]);

  const fetchPromocoes = async () => {
    setLoading(true);
    setError(null);

    try {
      let mlProducts = [];

      if (searchQuery) {
        // Busca produtos baseado na query
        mlProducts = await searchMercadoLivreProducts(searchQuery, 20);
      } else {
        // Busca produtos em promoção das categorias populares
        const categories = getPopularCategories();
        mlProducts = await getMercadoLivrePromotions(categories, 3);
      }

      // Adiciona links de afiliado aos produtos do Mercado Livre
      const mlProductsWithAffiliate = mlProducts.map(product => ({
        ...product,
        affiliateLink: generateMercadoLivreLink(product.permalink)
      }));

      // Combina produtos estáticos com produtos dinâmicos
      // Prioriza produtos com desconto
      const allPromocoes = [
        ...mlProductsWithAffiliate.filter(p => p.hasDiscount),
        ...defaultPromocoes,
        ...mlProductsWithAffiliate.filter(p => !p.hasDiscount)
      ];

      // Remove duplicados baseado no ID
      const uniquePromocoes = Array.from(
        new Map(allPromocoes.map(p => [p.id, p])).values()
      );

      setPromocoes(uniquePromocoes);
    } catch (err) {
      setError(err.message);
      console.error('Erro ao buscar promoções:', err);
      // Em caso de erro, mantém os produtos padrão
      setPromocoes(defaultPromocoes);
    } finally {
      setLoading(false);
    }
  };

  const refreshPromocoes = () => {
    fetchPromocoes();
  };

  return {
    promocoes,
    loading,
    error,
    refreshPromocoes
  };
};

