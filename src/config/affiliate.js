// Configuração dos IDs de Afiliado
// IMPORTANTE: Preencha com seus IDs reais de afiliado

export const affiliateConfig = {
  // Amazon Associates Tag
  // Obtenha em: https://associates.amazon.com.br/
  amazon: {
    tag: process.env.REACT_APP_AMAZON_TAG || 'seu-tag-aqui',
    enabled: true
  },
  
  // Mercado Livre Affiliate ID
  // Obtenha em: https://www.mercadolivre.com.br/afiliados
  mercadoLivre: {
    affiliateId: process.env.REACT_APP_ML_AFFILIATE_ID || 'seu-id-aqui',
    enabled: true
  }
};

// Função para gerar link de afiliado da Amazon
export const generateAmazonLink = (productId, tag = null) => {
  const affiliateTag = tag || affiliateConfig.amazon.tag;
  return `https://www.amazon.com.br/dp/${productId}?tag=${affiliateTag}`;
};

// Função para gerar link de afiliado do Mercado Livre
export const generateMercadoLivreLink = (productUrl, affiliateId = null) => {
  const affiliate = affiliateId || affiliateConfig.mercadoLivre.affiliateId;
  
  // Se já tiver parâmetros na URL, adiciona com &
  const separator = productUrl.includes('?') ? '&' : '?';
  return `${productUrl}${separator}matt_tool=${affiliate}`;
};

// Função para extrair ID do produto do Mercado Livre da URL
export const extractMLProductId = (url) => {
  const match = url.match(/MLB-\d+/);
  return match ? match[0] : null;
};

