// Dados de exemplo de promoções
// IMPORTANTE: Substitua os affiliateLink pelos seus links de afiliados reais
// Para Amazon: use o formato https://www.amazon.com.br/dp/PRODUTO?tag=SEU_TAG
// Para Mercado Livre: use o formato https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=SEU_ID

export const promocoes = [
  {
    id: 1,
    title: 'Smartphone Modemo X1',
    store: 'Loja tech',
    category: 'Eletrônicos',
    platform: 'Amazon',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop',
    currentPrice: 1999,
    originalPrice: 2499,
    affiliateLink: 'https://www.amazon.com.br/dp/B08XXXXX?tag=seu-tag-aqui'
  },
  {
    id: 2,
    title: 'Tênis de Corrida Ultra',
    store: 'Esporte Certo',
    category: 'Esportes',
    platform: 'Mercado Livre',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
    currentPrice: 349,
    originalPrice: 499,
    affiliateLink: 'https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=seu-id-aqui'
  },
  {
    id: 3,
    title: 'Fone de Ouvido Sem Fio Pro',
    store: 'Som Perfeito',
    category: 'Áudio',
    platform: 'Amazon',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
    currentPrice: 764,
    originalPrice: 899,
    affiliateLink: 'https://www.amazon.com.br/dp/B08XXXXX?tag=seu-tag-aqui'
  },
  {
    id: 4,
    title: 'Cafeteira Expressa Automática',
    store: 'Casa & Cia',
    category: 'Casa',
    platform: 'Mercado Livre',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=200&h=200&fit=crop',
    currentPrice: 412,
    originalPrice: 550,
    affiliateLink: 'https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=seu-id-aqui'
  },
  {
    id: 5,
    title: 'Smart TV 4K 50"',
    store: 'Eletrônicos lá',
    category: 'Eletrônicos',
    platform: 'Amazon',
    image: 'https://images.unsplash.com/photo-1593359677879-a4b92a0a07d4?w=200&h=200&fit=crop',
    currentPrice: 2180,
    originalPrice: 2800,
    affiliateLink: 'https://www.amazon.com.br/dp/B08XXXXX?tag=seu-tag-aqui'
  },
  {
    id: 6,
    title: 'Notebook Gamer Fire',
    store: 'Mega PC',
    category: 'Informática',
    platform: 'Mercado Livre',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop',
    currentPrice: 4500,
    originalPrice: 5200,
    affiliateLink: 'https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=seu-id-aqui'
  }
];

// Função auxiliar para adicionar novos produtos
export const addPromocao = (promocao) => {
  promocoes.push({
    ...promocao,
    id: promocoes.length + 1
  });
};

// Função para buscar promoções por plataforma
export const getPromocoesByPlatform = (platform) => {
  return promocoes.filter(promo => promo.platform === platform);
};

