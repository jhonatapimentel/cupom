# 🏷️ Promo: promoções da Amazon e do Mercado Livre

Site em React que reúne **promoções da Amazon e do Mercado Livre** e já direciona cada oferta com o **link de afiliado**. Os produtos do Mercado Livre são buscados automaticamente pela API pública.

**🔗 Ver online: [cupom-lemon.vercel.app](https://cupom-lemon.vercel.app)**

![React](https://img.shields.io/badge/React-18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

## 🚀 Como executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm start
```

3. Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📝 Configuração de Links de Afiliados

### Método 1: Variáveis de Ambiente (Recomendado)

1. Copie o arquivo de exemplo:
```bash
cp .env.example .env
```

2. Edite o arquivo `.env` com seus IDs:
```env
REACT_APP_AMAZON_TAG=seu-tag-aqui
REACT_APP_ML_AFFILIATE_ID=seu-id-aqui
```

### Método 2: Arquivo de Configuração

Edite `src/config/affiliate.js` diretamente.

### Como Obter os IDs

**Amazon:**
1. Cadastre-se no [Amazon Associates](https://associates.amazon.com.br/)
2. Obtenha seu Tag de afiliado
3. Formato do link: `https://www.amazon.com.br/dp/PRODUTO?tag=SEU_TAG`

**Mercado Livre:**
1. Cadastre-se no [Mercado Livre Affiliates](https://www.mercadolivre.com.br/afiliados)
2. Obtenha seu ID de afiliado
3. Formato do link: `https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=SEU_ID`

## 🤖 Busca Automática de Produtos

O app agora busca produtos automaticamente do Mercado Livre e adiciona seus links de afiliado!

### Como Funciona

- **Mercado Livre**: Usa a API pública para buscar produtos em tempo real
- **Amazon**: Estrutura pronta, mas requer backend (veja `GUIDE_AUTOMATION.md`)

### Configuração Rápida

1. Configure seus IDs de afiliado (veja acima)
2. O app já busca produtos automaticamente ao carregar
3. Use o botão "Atualizar" para buscar novas promoções
4. Digite na busca para filtrar produtos

### Documentação Completa

Veja o arquivo **[GUIDE_AUTOMATION.md](GUIDE_AUTOMATION.md)** para:
- Detalhes sobre a API do Mercado Livre
- Como integrar com Amazon
- Scripts de atualização automática
- Exemplos de código

## 🎨 Estrutura do Projeto

```
cupom-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── SearchBar.js
│   │   ├── SearchBar.css
│   │   ├── PromoList.js
│   │   ├── PromoList.css
│   │   ├── PromoItem.js
│   │   ├── PromoItem.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── data/
│   │   └── promocoes.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🔧 Funcionalidades

- ✅ Exibição de promoções da Amazon e Mercado Livre
- ✅ **Busca automática de produtos do Mercado Livre**
- ✅ **Links de afiliado adicionados automaticamente**
- ✅ Busca por nome, loja ou categoria
- ✅ Atualização em tempo real
- ✅ Layout responsivo
- ✅ Cálculo automático de desconto
- ✅ Design moderno e limpo

## 📦 Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

Os arquivos estarão na pasta `build/`.

## 🔄 Adicionar Novas Promoções

Edite o arquivo `src/data/promocoes.js` e adicione novos objetos ao array `promocoes`:

```javascript
{
  id: 7,
  title: 'Nome do Produto',
  store: 'Nome da Loja',
  category: 'Categoria',
  platform: 'Amazon' ou 'Mercado Livre',
  image: 'URL da imagem',
  currentPrice: 999,
  originalPrice: 1299,
  affiliateLink: 'https://seu-link-de-afiliado'
}
```

## 📱 Responsividade

O site é totalmente responsivo e funciona bem em:
- Desktop
- Tablet
- Mobile

## ⚠️ Importante

- Certifique-se de ter os IDs/Tags de afiliados válidos antes de publicar
- As imagens usam URLs do Unsplash como exemplo - substitua por imagens reais dos produtos
- Mantenha os links de afiliados atualizados

## 📄 Licença

Este projeto é de uso livre para fins comerciais e pessoais.

