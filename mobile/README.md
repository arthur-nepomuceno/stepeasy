# StepEasy Mobile App / App Mobile StepEasy

## Overview / Visão Geral

The StepEasy mobile app is a React Native application that provides customers with the same functionality as the terminal system on their personal devices. Customers can browse products, select items, and request assistance from store staff using their smartphones.

O app mobile StepEasy é uma aplicação React Native que fornece aos clientes a mesma funcionalidade do sistema de terminal em seus dispositivos pessoais. Clientes podem navegar pelos produtos, selecionar itens e solicitar assistência dos funcionários da loja usando seus smartphones.

## Features / Recursos

- **Product Browsing / Navegação de Produtos**: Browse shoes with high-quality images / Navegue por calçados com imagens de alta qualidade
- **Advanced Search & Filtering / Busca e Filtragem Avançada**: Find products by category, brand, size, price / Encontre produtos por categoria, marca, tamanho, preço
- **Product Selection / Seleção de Produtos**: Select items to try on / Selecione itens para experimentar
- **Assistance Request / Solicitação de Assistência**: Request help from store staff / Solicite ajuda dos funcionários da loja
- **QR Code Scanning / Escaneamento de QR Code**: Quick access to products / Acesso rápido aos produtos
- **Push Notifications / Notificações Push**: Real-time updates / Atualizações em tempo real
- **Offline Support / Suporte Offline**: Browse previously loaded products / Navegue pelos produtos carregados anteriormente
- **Bilingual Support / Suporte Bilíngue**: Portuguese and English interface / Interface em português e inglês
- **Personal Preferences / Preferências Pessoais**: Save size and brand preferences / Salve preferências de tamanho e marca

## Technology Stack / Stack Tecnológico

- **React Native 0.75+** - Cross-platform mobile framework / Framework mobile multiplataforma
- **TypeScript** - Type-safe JavaScript / JavaScript com tipagem
- **React Navigation** - Navigation library / Biblioteca de navegação
- **React Native Paper** - Material Design components / Componentes Material Design
- **Zustand** - State management / Gerenciamento de estado
- **React Query** - Data fetching and caching / Busca e cache de dados
- **Axios** - HTTP client / Cliente HTTP
- **React Native Reanimated** - Animations / Animações
- **React Native Vector Icons** - Icon library / Biblioteca de ícones

## Installation / Instalação

### Prerequisites / Pré-requisitos

- **Node.js** 18.0 or higher / 18.0 ou superior
- **npm** 8.0 or higher / 8.0 ou superior
- **React Native CLI** - `npm install -g react-native-cli`
- **Android Studio** (for Android development / para desenvolvimento Android)
- **Xcode** (for iOS development / para desenvolvimento iOS)
- **Git**

### Setup / Configuração

1. **Clone the repository / Clone o repositório**
```bash
git clone https://github.com/your-org/stepeasy.git
cd stepeasy/mobile
```

2. **Install dependencies / Instalar dependências**
```bash
npm install
```

3. **iOS Setup (macOS only) / Configuração iOS (apenas macOS)**
```bash
cd ios && pod install && cd ..
```

4. **Set up environment variables / Configurar variáveis de ambiente**
```bash
# Copy the example environment file / Copie o arquivo de ambiente de exemplo
cp .env.example .env

# Edit the .env file with your settings / Edite o arquivo .env com suas configurações
nano .env
```

5. **Run the application / Executar a aplicação**
```bash
# For Android / Para Android
npm run android

# For iOS / Para iOS
npm run ios

# Start Metro bundler / Iniciar Metro bundler
npm start
```

## Configuration / Configuração

### Environment Variables / Variáveis de Ambiente

Create a `.env` file in the mobile directory with the following variables:

Crie um arquivo `.env` no diretório mobile com as seguintes variáveis:

```env
# API Configuration / Configuração da API
API_BASE_URL=http://localhost:8000
API_VERSION=v1

# App Configuration / Configuração do App
APP_NAME=StepEasy
APP_VERSION=1.0.0

# Store Configuration / Configuração da Loja
STORE_NAME=StepEasy Store
STORE_ID=default

# Notification Configuration / Configuração de Notificações
NOTIFICATIONS_ENABLED=true
PUSH_NOTIFICATIONS_ENABLED=true
```

### API Integration / Integração com API

The mobile app communicates with the StepEasy backend API. Make sure the backend is running and accessible at the configured URL.

O app mobile se comunica com a API backend do StepEasy. Certifique-se de que o backend esteja rodando e acessível na URL configurada.

## Project Structure / Estrutura do Projeto

```
mobile/
├── src/
│   ├── components/            # Reusable components / Componentes reutilizáveis
│   ├── screens/              # App screens / Telas do app
│   │   ├── HomeScreen.tsx
│   │   ├── CatalogScreen.tsx
│   │   ├── ProductDetailScreen.tsx
│   │   ├── CartScreen.tsx
│   │   ├── AssistanceScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   └── SplashScreen.tsx
│   ├── navigation/           # Navigation configuration / Configuração de navegação
│   │   └── AppNavigator.tsx
│   ├── store/               # State management / Gerenciamento de estado
│   │   └── AppStore.ts
│   ├── theme/               # App theme / Tema do app
│   │   └── AppTheme.ts
│   ├── services/            # API services / Serviços de API
│   ├── utils/               # Utility functions / Funções utilitárias
│   ├── types/               # TypeScript types / Tipos TypeScript
│   └── App.tsx              # Main app component / Componente principal do app
├── android/                 # Android-specific files / Arquivos específicos do Android
├── ios/                     # iOS-specific files / Arquivos específicos do iOS
├── package.json             # Dependencies / Dependências
├── app.json                 # App configuration / Configuração do app
├── index.js                 # Entry point / Ponto de entrada
└── README.md                # This file / Este arquivo
```

## Development / Desenvolvimento

### Available Scripts / Scripts Disponíveis

```bash
# Start Metro bundler / Iniciar Metro bundler
npm start

# Run on Android / Executar no Android
npm run android

# Run on iOS / Executar no iOS
npm run ios

# Run tests / Executar testes
npm test

# Lint code / Verificar código
npm run lint

# Type checking / Verificação de tipos
npm run type-check

# Format code / Formatar código
npm run format

# Clean build / Limpar build
npm run clean
```

### Code Quality / Qualidade do Código

The project uses several tools to maintain code quality:

O projeto usa várias ferramentas para manter a qualidade do código:

- **ESLint** - Code linting / Linting de código
- **Prettier** - Code formatting / Formatação de código
- **TypeScript** - Type checking / Verificação de tipos

### State Management / Gerenciamento de Estado

The app uses Zustand for state management:

O app usa Zustand para gerenciamento de estado:

```typescript
// Store usage / Uso do store
const {products, selectedProducts, addSelectedProduct} = useAppStore();

// Add product to selection / Adicionar produto à seleção
addSelectedProduct(product, size, quantity);
```

### API Integration / Integração com API

The app uses React Query for data fetching:

O app usa React Query para busca de dados:

```typescript
// API query example / Exemplo de consulta da API
const {data, isLoading, error} = useQuery(
  ['products', filters],
  () => api.products.getProducts(filters),
  {
    staleTime: 5 * 60 * 1000, // 5 minutes / 5 minutos
  }
);
```

## Building for Production / Construindo para Produção

### Android / Android

```bash
# Build APK / Construir APK
npm run build:android

# Or use React Native CLI / Ou use React Native CLI
npx react-native build-android --mode=release
```

### iOS / iOS

```bash
# Build iOS app / Construir app iOS
npm run build:ios

# Or use React Native CLI / Ou use React Native CLI
npx react-native build-ios --mode=Release
```

## Deployment / Implantação

### Google Play Store / Google Play Store

1. **Build release APK / Construir APK de release**
2. **Sign the APK / Assinar o APK**
3. **Upload to Play Console / Enviar para Play Console**

### Apple App Store / Apple App Store

1. **Build release IPA / Construir IPA de release**
2. **Upload to App Store Connect / Enviar para App Store Connect**
3. **Submit for review / Enviar para revisão**

## Performance Optimization / Otimização de Performance

### Image Optimization / Otimização de Imagens

```typescript
// Use optimized images / Use imagens otimizadas
<Image
  source={{uri: product.imageUrl}}
  style={styles.productImage}
  resizeMode="cover"
/>
```

### List Performance / Performance de Lista

```typescript
// Use FlatList for large lists / Use FlatList para listas grandes
<FlatList
  data={products}
  renderItem={({item}) => <ProductCard product={item} />}
  keyExtractor={(item) => item.id.toString()}
  getItemLayout={(data, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
/>
```

## Troubleshooting / Solução de Problemas

### Common Issues / Problemas Comuns

#### Metro bundler issues / Problemas do Metro bundler

```bash
# Clear Metro cache / Limpar cache do Metro
npx react-native start --reset-cache
```

#### Android build issues / Problemas de build Android

```bash
# Clean Android build / Limpar build Android
cd android && ./gradlew clean && cd ..
```

#### iOS build issues / Problemas de build iOS

```bash
# Clean iOS build / Limpar build iOS
cd ios && xcodebuild clean && cd ..
```

## Contributing / Contribuindo

1. Fork the repository / Faça fork do repositório
2. Create a feature branch / Crie uma branch de feature
3. Make your changes / Faça suas alterações
4. Add tests / Adicione testes
5. Run the test suite / Execute a suíte de testes
6. Submit a pull request / Envie um pull request

### Development Guidelines / Diretrizes de Desenvolvimento

- **Use TypeScript** for all new code / Use TypeScript para todo código novo
- **Follow React Native best practices / Siga as melhores práticas do React Native**
- **Add bilingual comments / Adicione comentários bilíngues**
- **Write tests for new features / Escreva testes para novas features**
- **Ensure accessibility / Garanta acessibilidade**

## Support / Suporte

For mobile app-specific support:

Para suporte específico do app mobile:

- **Email**: mobile-support@stepeasy.com
- **Documentation**: [User Manual](../docs/USER_MANUAL.md)
- **Issues**: [GitHub Issues](https://github.com/your-org/stepeasy/issues)

## License / Licença

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](../LICENSE) para detalhes.