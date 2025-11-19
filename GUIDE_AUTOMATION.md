# 🚀 Guia de Automação de Promoções

Este guia explica como configurar a busca automática de produtos e vinculação de links de afiliado.

## 📋 Índice

1. [Configuração Inicial](#configuração-inicial)
2. [Mercado Livre (API Pública)](#mercado-livre-api-pública)
3. [Amazon (Estrutura)](#amazon-estrutura)
4. [Uso no App](#uso-no-app)
5. [Atualização Automática](#atualização-automática)

## ⚙️ Configuração Inicial

### 1. Configure seus IDs de Afiliado

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite o `.env` com seus dados:

```env
REACT_APP_AMAZON_TAG=seu-tag-amazon-aqui
REACT_APP_ML_AFFILIATE_ID=seu-id-mercado-livre-aqui
```

**OU** edite diretamente `src/config/affiliate.js`:

```javascript
export const affiliateConfig = {
  amazon: {
    tag: 'seu-tag-aqui',
    enabled: true
  },
  mercadoLivre: {
    affiliateId: 'seu-id-aqui',
    enabled: true
  }
};
```

## 🛒 Mercado Livre (API Pública)

### Como Funciona

O Mercado Livre oferece uma API pública gratuita que não requer autenticação para buscas básicas.

### Exemplo de Uso

```javascript
import { searchMercadoLivreProducts } from './services/mercadoLivreService';
import { generateMercadoLivreLink } from './config/affiliate';

// Buscar produtos
const produtos = await searchMercadoLivreProducts('smartphone', 20);

// Adicionar link de afiliado
const produtosComAfiliado = produtos.map(produto => ({
  ...produto,
  affiliateLink: generateMercadoLivreLink(produto.permalink)
}));
```

### Buscar Promoções por Categoria

```javascript
import { getMercadoLivrePromotions, getPopularCategories } from './services/mercadoLivreService';

const categorias = getPopularCategories(); // ['MLB1144', 'MLB1574', ...]
const promocoes = await getMercadoLivrePromotions(categorias, 5);
```

### IDs de Categorias Populares

- `MLB1144` - Eletrônicos, Áudio e Vídeo
- `MLB1574` - Telefones e Acessórios
- `MLB1430` - Informática
- `MLB1276` - Esportes e Fitness
- `MLB1575` - Casa, Móveis e Decoração
- `MLB1403` - Moda

Encontre mais em: https://api.mercadolivre.com/sites/MLB/categories

## 📦 Amazon (Estrutura)

### Limitações

A Amazon **não oferece** uma API pública simples como o Mercado Livre. As opções são:

#### Opção 1: Amazon Product Advertising API (PA-API 5.0)

**Requisitos:**
- Conta no Amazon Associates aprovada
- Aprovação para usar a API
- Implementação em backend (não pode rodar no frontend)

**Documentação:** https://webservices.amazon.com/paapi5/documentation/

#### Opção 2: Lista Manual (Recomendado para começar)

Mantenha uma lista de produtos Amazon que você quer promover:

```javascript
// src/data/amazonProducts.js
export const amazonProducts = [
  {
    asin: 'B08XXXXX',
    title: 'Nome do Produto',
    image: 'https://...',
    currentPrice: 999,
    originalPrice: 1299,
    category: 'Eletrônicos'
  }
];

// Adicionar links de afiliado
import { createAmazonProductList } from './services/amazonService';
import { affiliateConfig } from './config/affiliate';

const produtos = createAmazonProductList(amazonProducts, affiliateConfig.amazon.tag);
```

#### Opção 3: Backend com Scraping (NÃO RECOMENDADO)

⚠️ **Aviso:** Web scraping viola os termos de serviço da Amazon e pode resultar em bloqueio.

## 💻 Uso no App

### Modo Automático (Recomendado)

O app já está configurado para buscar produtos automaticamente:

```javascript
// src/App.js já usa o hook usePromocoes
const { promocoes, loading, error, refreshPromocoes } = usePromocoes(true);
```

### Modo Manual

```javascript
import { usePromocoes } from './hooks/usePromocoes';

function MeuComponente() {
  const { promocoes, loading, refreshPromocoes } = usePromocoes(false);
  
  // Buscar quando necessário
  const handleBuscar = () => {
    refreshPromocoes();
  };
}
```

### Busca com Query

```javascript
const { promocoes } = usePromocoes(true, 'smartphone');
// Busca produtos relacionados a "smartphone"
```

## 🔄 Atualização Automática

### Opção 1: Atualização no Frontend

O app atualiza automaticamente quando:
- A página é carregada
- O usuário clica em "Atualizar"
- O termo de busca muda (após 2+ caracteres)

### Opção 2: Cron Job (Backend)

Crie um servidor Node.js que rode periodicamente:

```javascript
// server/updatePromocoes.js
const cron = require('node-cron');
const { updatePromocoes } = require('./scripts/updatePromocoes');

// Atualiza a cada 6 horas
cron.schedule('0 */6 * * *', () => {
  updatePromocoes();
});
```

### Opção 3: Webhook/API

Crie uma API que atualiza os produtos e chame via webhook ou endpoint.

## 📊 Estrutura de Dados

Cada produto segue este formato:

```javascript
{
  id: 'ml-123456789', // ou 'amz-B08XXXXX'
  title: 'Nome do Produto',
  store: 'Nome da Loja',
  category: 'Categoria',
  platform: 'Mercado Livre' ou 'Amazon',
  image: 'https://...',
  currentPrice: 999,
  originalPrice: 1299,
  affiliateLink: 'https://...?matt_tool=SEU_ID',
  productId: '123456789',
  hasDiscount: true,
  discount: 23 // percentual
}
```

## 🎯 Dicas e Boas Práticas

1. **Rate Limiting**: A API do Mercado Livre tem limites. Não faça muitas requisições muito rápido.

2. **Cache**: Considere cachear resultados por alguns minutos para evitar requisições desnecessárias.

3. **Filtros**: Filtre produtos com desconto real (originalPrice > currentPrice).

4. **Validação**: Sempre valide os dados antes de exibir.

5. **Fallback**: Mantenha produtos estáticos como fallback caso a API falhe.

## 🔗 Links Úteis

- [Mercado Livre Developers](https://developers.mercadolivre.com.br/)
- [Amazon Associates](https://associates.amazon.com.br/)
- [Mercado Livre Affiliates](https://www.mercadolivre.com.br/afiliados)
- [PA-API 5.0 Documentation](https://webservices.amazon.com/paapi5/documentation/)

## ❓ Problemas Comuns

### CORS Error no Mercado Livre

A API do Mercado Livre permite CORS, mas se tiver problemas, use um proxy ou backend.

### Produtos sem desconto aparecendo

Ajuste o filtro em `getMercadoLivrePromotions`:

```javascript
const discountedProducts = products.filter(p => p.hasDiscount && p.discount > 10);
```

### Links de afiliado não funcionam

Verifique se:
- O ID/tag está correto
- A conta de afiliado está ativa
- O formato do link está correto

## 📝 Exemplo Completo

```javascript
import { usePromocoes } from './hooks/usePromocoes';
import { searchMercadoLivreProducts } from './services/mercadoLivreService';
import { generateMercadoLivreLink } from './config/affiliate';

// No componente
const { promocoes, loading } = usePromocoes(true);

// Ou busca customizada
const buscarProdutos = async () => {
  const produtos = await searchMercadoLivreProducts('notebook', 10);
  const comAfiliado = produtos.map(p => ({
    ...p,
    affiliateLink: generateMercadoLivreLink(p.permalink)
  }));
  setPromocoes(comAfiliado);
};
```

---

**Pronto!** Agora você tem um sistema completo para buscar produtos automaticamente e vincular seus links de afiliado! 🎉

