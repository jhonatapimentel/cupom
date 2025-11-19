// Serviço para buscar produtos do Mercado Livre
// API pública do Mercado Livre: https://developers.mercadolivre.com.br/

const ML_API_BASE = 'https://api.mercadolivre.com/sites/MLB';

/**
 * Busca produtos em promoção no Mercado Livre
 * @param {string} query - Termo de busca
 * @param {number} limit - Número máximo de resultados (padrão: 20)
 * @param {string} category - ID da categoria (opcional)
 * @returns {Promise<Array>} Lista de produtos formatados
 */
export const searchMercadoLivreProducts = async (query = '', limit = 20, category = null) => {
  try {
    // Monta a URL de busca
    let url = `${ML_API_BASE}/search?q=${encodeURIComponent(query)}&limit=${limit}`;
    
    // Adiciona filtro de categoria se fornecido
    if (category) {
      url += `&category=${category}`;
    }
    
    // Adiciona filtro para produtos com desconto (sort by price_desc)
    url += '&sort=price_asc';

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Erro na API do Mercado Livre: ${response.status}`);
    }

    const data = await response.json();
    
    // Formata os produtos para o formato do nosso app
    const produtos = data.results.map((item, index) => {
      // Calcula desconto se houver preço original
      const currentPrice = item.price;
      const originalPrice = item.original_price || item.price;
      const hasDiscount = item.original_price && item.original_price > item.price;

      return {
        id: `ml-${item.id}`,
        title: item.title,
        store: item.seller?.nickname || 'Mercado Livre',
        category: item.category_id || 'Geral',
        platform: 'Mercado Livre',
        image: item.thumbnail || item.pictures?.[0]?.url || '',
        currentPrice: currentPrice,
        originalPrice: originalPrice,
        affiliateLink: item.permalink, // Será processado depois com o ID de afiliado
        productId: item.id,
        permalink: item.permalink,
        condition: item.condition,
        shipping: item.shipping?.free_shipping || false,
        hasDiscount: hasDiscount,
        discount: hasDiscount 
          ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
          : 0
      };
    });

    return produtos;
  } catch (error) {
    console.error('Erro ao buscar produtos do Mercado Livre:', error);
    return [];
  }
};

/**
 * Busca produtos em destaque/promoções do Mercado Livre
 * @param {Array<string>} categories - IDs de categorias para buscar
 * @param {number} limitPerCategory - Limite por categoria
 * @returns {Promise<Array>} Lista de produtos em promoção
 */
export const getMercadoLivrePromotions = async (categories = [], limitPerCategory = 5) => {
  try {
    const allProducts = [];

    // Busca produtos em cada categoria
    for (const category of categories) {
      const products = await searchMercadoLivreProducts('', limitPerCategory, category);
      // Filtra apenas produtos com desconto
      const discountedProducts = products.filter(p => p.hasDiscount);
      allProducts.push(...discountedProducts);
    }

    // Se não especificou categorias, busca produtos gerais com desconto
    if (categories.length === 0) {
      const products = await searchMercadoLivreProducts('ofertas', 20);
      const discountedProducts = products.filter(p => p.hasDiscount);
      allProducts.push(...discountedProducts);
    }

    // Remove duplicados e ordena por maior desconto
    const uniqueProducts = Array.from(
      new Map(allProducts.map(p => [p.productId, p])).values()
    ).sort((a, b) => b.discount - a.discount);

    return uniqueProducts.slice(0, 20); // Retorna até 20 produtos
  } catch (error) {
    console.error('Erro ao buscar promoções do Mercado Livre:', error);
    return [];
  }
};

/**
 * Busca produtos por categoria popular
 */
export const getPopularCategories = () => {
  return [
    'MLB1144', // Eletrônicos, Áudio e Vídeo
    'MLB1574', // Telefones e Acessórios
    'MLB1430', // Informática
    'MLB1276', // Esportes e Fitness
    'MLB1575', // Casa, Móveis e Decoração
    'MLB1403', // Moda
  ];
};

