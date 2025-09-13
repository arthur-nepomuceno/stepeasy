# StepEasy Frontend / Frontend StepEasy

## Overview / Visão Geral

The StepEasy frontend is a Next.js web application designed for touchscreen terminals in shoe stores. It provides an intuitive interface for customers to browse products, select items, and request assistance from store staff.

O frontend StepEasy é uma aplicação web Next.js projetada para terminais de tela touch em lojas de calçados. Ele fornece uma interface intuitiva para clientes navegarem pelos produtos, selecionarem itens e solicitarem assistência dos funcionários da loja.

## Features / Recursos

- **Touch-Optimized Interface / Interface Otimizada para Touch**: Designed for large touchscreens / Projetada para telas touch grandes
- **Product Browsing / Navegação de Produtos**: Browse shoes with high-quality images / Navegue por calçados com imagens de alta qualidade
- **Advanced Filtering / Filtragem Avançada**: Filter by category, brand, size, price, and more / Filtre por categoria, marca, tamanho, preço e mais
- **Product Selection / Seleção de Produtos**: Select items to try on / Selecione itens para experimentar
- **Assistance Request / Solicitação de Assistência**: Request help from store staff / Solicite ajuda dos funcionários da loja
- **Bilingual Support / Suporte Bilíngue**: Portuguese and English interface / Interface em português e inglês
- **Responsive Design / Design Responsivo**: Works on various screen sizes / Funciona em vários tamanhos de tela
- **Real-time Updates / Atualizações em Tempo Real**: Live product availability / Disponibilidade de produtos em tempo real

## Technology Stack / Stack Tecnológico

- **Next.js 14** - React framework with App Router / Framework React com App Router
- **React 18** - UI library / Biblioteca de UI
- **TypeScript** - Type-safe JavaScript / JavaScript com tipagem
- **Tailwind CSS** - Utility-first CSS framework / Framework CSS utility-first
- **Framer Motion** - Animation library / Biblioteca de animações
- **React Query** - Data fetching and caching / Busca e cache de dados
- **Axios** - HTTP client / Cliente HTTP
- **React Hook Form** - Form handling / Manipulação de formulários
- **React Hot Toast** - Toast notifications / Notificações toast

## Installation / Instalação

### Prerequisites / Pré-requisitos

- Node.js 18.0 or higher / Node.js 18.0 ou superior
- npm 8.0 or higher / npm 8.0 ou superior
- Git

### Setup / Configuração

1. **Clone the repository / Clone o repositório**
```bash
git clone https://github.com/your-org/stepeasy.git
cd stepeasy/frontend
```

2. **Install dependencies / Instalar dependências**
```bash
npm install
```

3. **Set up environment variables / Configurar variáveis de ambiente**
```bash
# Copy the example environment file / Copie o arquivo de ambiente de exemplo
cp .env.example .env.local

# Edit the .env.local file with your settings / Edite o arquivo .env.local com suas configurações
nano .env.local
```

4. **Start the development server / Iniciar o servidor de desenvolvimento**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

A aplicação estará disponível em `http://localhost:3000`

## Configuration / Configuração

### Environment Variables / Variáveis de Ambiente

Create a `.env.local` file in the frontend directory with the following variables:

Crie um arquivo `.env.local` no diretório frontend com as seguintes variáveis:

```env
# API Configuration / Configuração da API
NEXT_PUBLIC_API_URL=http://localhost:8000

# App Configuration / Configuração do App
NEXT_PUBLIC_APP_NAME=StepEasy
NEXT_PUBLIC_APP_VERSION=1.0.0

# Store Configuration / Configuração da Loja
NEXT_PUBLIC_STORE_NAME=StepEasy Store
NEXT_PUBLIC_STORE_ID=default
```

### API Integration / Integração com API

The frontend communicates with the StepEasy backend API. Make sure the backend is running and accessible at the configured URL.

O frontend se comunica com a API backend do StepEasy. Certifique-se de que o backend esteja rodando e acessível na URL configurada.

## Project Structure / Estrutura do Projeto

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router / App Router do Next.js
│   │   ├── catalog/           # Product catalog pages / Páginas do catálogo de produtos
│   │   ├── globals.css        # Global styles / Estilos globais
│   │   ├── layout.tsx         # Root layout / Layout principal
│   │   └── page.tsx           # Home page / Página inicial
│   ├── components/            # React components / Componentes React
│   │   ├── Header.tsx         # Main header component / Componente de cabeçalho principal
│   │   ├── ProductCard.tsx    # Product card component / Componente de card de produto
│   │   ├── ProductGrid.tsx    # Product grid component / Componente de grid de produtos
│   │   ├── Sidebar.tsx        # Filter sidebar / Barra lateral de filtros
│   │   ├── LoadingSpinner.tsx # Loading indicator / Indicador de carregamento
│   │   └── EmptyState.tsx     # Empty state component / Componente de estado vazio
│   ├── lib/                   # Utility libraries / Bibliotecas utilitárias
│   │   └── api.ts            # API client / Cliente da API
│   └── types/                 # TypeScript type definitions / Definições de tipos TypeScript
│       └── product.ts        # Product-related types / Tipos relacionados a produtos
├── public/                    # Static assets / Recursos estáticos
├── tailwind.config.js        # Tailwind CSS configuration / Configuração do Tailwind CSS
├── next.config.js            # Next.js configuration / Configuração do Next.js
├── package.json              # Dependencies and scripts / Dependências e scripts
└── README.md                 # This file / Este arquivo
```

## Development / Desenvolvimento

### Available Scripts / Scripts Disponíveis

```bash
# Development server / Servidor de desenvolvimento
npm run dev

# Build for production / Construir para produção
npm run build

# Start production server / Iniciar servidor de produção
npm run start

# Run linting / Executar linting
npm run lint

# Type checking / Verificação de tipos
npm run type-check

# Format code / Formatar código
npm run format

# Check formatting / Verificar formatação
npm run format:check
```

### Code Quality / Qualidade do Código

The project uses several tools to maintain code quality:

O projeto usa várias ferramentas para manter a qualidade do código:

- **ESLint** - Code linting / Linting de código
- **Prettier** - Code formatting / Formatação de código
- **TypeScript** - Type checking / Verificação de tipos

### Component Development / Desenvolvimento de Componentes

#### Creating a New Component / Criando um Novo Componente

1. Create the component file in `src/components/` / Crie o arquivo do componente em `src/components/`
2. Export the component as default / Exporte o componente como padrão
3. Add TypeScript types for props / Adicione tipos TypeScript para props
4. Include bilingual comments / Inclua comentários bilíngues

Example / Exemplo:

```typescript
/**
 * MyComponent - StepEasy Frontend
 * MeuComponente - Frontend StepEasy
 * 
 * This component does something useful.
 * Este componente faz algo útil.
 */

'use client';

import { useState } from 'react';

interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="my-component">
      <h2>{title}</h2>
      <button onClick={onAction}>
        Action / Ação
      </button>
    </div>
  );
}
```

### Styling / Estilização

The project uses Tailwind CSS for styling. Key principles:

O projeto usa Tailwind CSS para estilização. Princípios principais:

- **Utility-first approach / Abordagem utility-first**
- **Responsive design / Design responsivo**
- **Touch-friendly sizing / Dimensionamento amigável ao toque**
- **Consistent spacing / Espaçamento consistente**

#### Custom CSS Classes / Classes CSS Personalizadas

Custom classes are defined in `src/app/globals.css`:

Classes personalizadas são definidas em `src/app/globals.css`:

```css
/* Button components / Componentes de botão */
.btn {
  @apply inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200;
}

.btn-primary {
  @apply btn bg-primary-600 text-white hover:bg-primary-700;
}

/* Touch-friendly elements / Elementos amigáveis ao toque */
.touch-target {
  @apply min-h-[44px] min-w-[44px];
}
```

## API Integration / Integração com API

### API Client / Cliente da API

The API client is located in `src/lib/api.ts` and provides methods for communicating with the backend:

O cliente da API está localizado em `src/lib/api.ts` e fornece métodos para comunicação com o backend:

```typescript
import { api } from '@/lib/api';

// Get products / Obter produtos
const products = await api.products.getProducts({
  page: 1,
  per_page: 20,
  category: 'sneakers'
});

// Search products / Buscar produtos
const searchResults = await api.products.searchProducts('running shoes');

// Select product / Selecionar produto
await api.products.selectProduct({
  product_id: 1,
  customer_session_id: 'session_123',
  selected_size: '42',
  quantity: 1
});
```

### Error Handling / Tratamento de Erros

The API client includes comprehensive error handling:

O cliente da API inclui tratamento abrangente de erros:

```typescript
try {
  const products = await api.products.getProducts();
} catch (error) {
  const errorMessage = apiUtils.formatErrorMessage(error);
  toast.error(errorMessage);
}
```

## Testing / Testes

### Running Tests / Executando Testes

```bash
# Run all tests / Executar todos os testes
npm test

# Run tests in watch mode / Executar testes em modo watch
npm run test:watch

# Run tests with coverage / Executar testes com cobertura
npm run test:coverage
```

### Test Structure / Estrutura de Testes

Tests are located in the `__tests__` directory and follow this structure:

Testes estão localizados no diretório `__tests__` e seguem esta estrutura:

```
__tests__/
├── components/           # Component tests / Testes de componentes
├── pages/               # Page tests / Testes de páginas
├── lib/                 # Utility tests / Testes de utilitários
└── setup.ts            # Test setup / Configuração de testes
```

## Deployment / Implantação

### Production Build / Build de Produção

```bash
# Build the application / Construir a aplicação
npm run build

# Start production server / Iniciar servidor de produção
npm run start
```

### Environment Configuration / Configuração de Ambiente

For production deployment, configure the following environment variables:

Para implantação em produção, configure as seguintes variáveis de ambiente:

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_APP_NAME=StepEasy
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_STORE_NAME=Your Store Name
NEXT_PUBLIC_STORE_ID=store_001
```

### Docker Deployment / Implantação com Docker

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```bash
# Build Docker image / Construir imagem Docker
docker build -t stepeasy-frontend .

# Run container / Executar container
docker run -p 3000:3000 stepeasy-frontend
```

### Static Export / Exportação Estática

For static hosting (e.g., Vercel, Netlify):

Para hospedagem estática (ex: Vercel, Netlify):

```bash
# Build static export / Construir exportação estática
npm run build
npm run export
```

## Performance Optimization / Otimização de Performance

### Image Optimization / Otimização de Imagens

The project uses Next.js Image component for optimized images:

O projeto usa o componente Image do Next.js para imagens otimizadas:

```typescript
import Image from 'next/image';

<Image
  src={product.image_url}
  alt={product.name}
  width={300}
  height={300}
  className="object-cover rounded-lg"
  priority={isFeatured}
/>
```

### Code Splitting / Divisão de Código

Next.js automatically handles code splitting. For manual optimization:

O Next.js gerencia automaticamente a divisão de código. Para otimização manual:

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <LoadingSpinner />,
  ssr: false
});
```

### Caching / Cache

The project uses React Query for data caching:

O projeto usa React Query para cache de dados:

```typescript
const { data, isLoading } = useQuery(
  ['products', filters],
  () => api.products.getProducts(filters),
  {
    staleTime: 5 * 60 * 1000, // 5 minutes / 5 minutos
    cacheTime: 10 * 60 * 1000, // 10 minutes / 10 minutos
  }
);
```

## Accessibility / Acessibilidade

### Touch Accessibility / Acessibilidade Touch

- **Minimum touch target size / Tamanho mínimo do alvo de toque**: 44px x 44px
- **High contrast colors / Cores de alto contraste**
- **Large, readable fonts / Fontes grandes e legíveis**
- **Clear visual feedback / Feedback visual claro**

### Keyboard Navigation / Navegação por Teclado

- **Tab navigation / Navegação por Tab**
- **Focus indicators / Indicadores de foco**
- **Keyboard shortcuts / Atalhos de teclado**

### Screen Reader Support / Suporte a Leitores de Tela

- **Semantic HTML / HTML semântico**
- **ARIA labels / Labels ARIA**
- **Alt text for images / Texto alternativo para imagens**

## Browser Support / Suporte a Navegadores

### Supported Browsers / Navegadores Suportados

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

### Touch Device Support / Suporte a Dispositivos Touch

- **iOS Safari** 14+
- **Chrome Mobile** 90+
- **Samsung Internet** 13+

## Troubleshooting / Solução de Problemas

### Common Issues / Problemas Comuns

#### Build Errors / Erros de Build

```bash
# Clear Next.js cache / Limpar cache do Next.js
rm -rf .next

# Reinstall dependencies / Reinstalar dependências
rm -rf node_modules package-lock.json
npm install
```

#### API Connection Issues / Problemas de Conexão com API

1. Check if backend is running / Verifique se o backend está rodando
2. Verify API URL in environment variables / Verifique URL da API nas variáveis de ambiente
3. Check CORS configuration / Verifique configuração CORS

#### Touch Issues / Problemas de Touch

1. Ensure touch events are properly handled / Certifique-se de que eventos de touch são tratados adequadamente
2. Check touch target sizes / Verifique tamanhos dos alvos de touch
3. Test on actual touch devices / Teste em dispositivos touch reais

## Contributing / Contribuindo

1. Fork the repository / Faça fork do repositório
2. Create a feature branch / Crie uma branch de feature
3. Make your changes / Faça suas alterações
4. Add tests / Adicione testes
5. Run the test suite / Execute a suíte de testes
6. Submit a pull request / Envie um pull request

### Development Guidelines / Diretrizes de Desenvolvimento

- **Use TypeScript** for all new code / Use TypeScript para todo código novo
- **Follow the existing code style / Siga o estilo de código existente**
- **Add bilingual comments / Adicione comentários bilíngues**
- **Write tests for new features / Escreva testes para novas features**
- **Ensure touch accessibility / Garanta acessibilidade touch**

## Support / Suporte

For frontend-specific support:

Para suporte específico do frontend:

- **Email**: frontend-support@stepeasy.com
- **Documentation**: [User Manual](../docs/USER_MANUAL.md)
- **Issues**: [GitHub Issues](https://github.com/your-org/stepeasy/issues)

## License / Licença

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](../LICENSE) para detalhes.
