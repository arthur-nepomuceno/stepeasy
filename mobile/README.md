# StepEasy Mobile App / App Mobile StepEasy

## Overview / Visão Geral

The StepEasy mobile app is a Flutter application that provides customers with the same functionality as the terminal system on their personal devices. Customers can browse products, select items, and request assistance from store staff using their smartphones.

O app mobile StepEasy é uma aplicação Flutter que fornece aos clientes a mesma funcionalidade do sistema de terminal em seus dispositivos pessoais. Clientes podem navegar pelos produtos, selecionar itens e solicitar assistência dos funcionários da loja usando seus smartphones.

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

- **Flutter 3.0+** - Cross-platform UI framework / Framework de UI multiplataforma
- **Dart 3.0+** - Programming language / Linguagem de programação
- **Riverpod** - State management / Gerenciamento de estado
- **Dio** - HTTP client / Cliente HTTP
- **Hive** - Local database / Banco de dados local
- **SharedPreferences** - Key-value storage / Armazenamento chave-valor
- **Go Router** - Navigation / Navegação
- **Cached Network Image** - Image caching / Cache de imagens
- **Flutter Local Notifications** - Local notifications / Notificações locais

## Installation / Instalação

### Prerequisites / Pré-requisitos

- **Flutter SDK** 3.0 or higher / 3.0 ou superior
- **Dart SDK** 3.0 or higher / 3.0 ou superior
- **Android Studio** or **VS Code** with Flutter extensions
- **Android SDK** (for Android development / para desenvolvimento Android)
- **Xcode** (for iOS development / para desenvolvimento iOS)
- **Git**

### Setup / Configuração

1. **Clone the repository / Clone o repositório**
```bash
git clone https://github.com/your-org/stepeasy.git
cd stepeasy/mobile
```

2. **Install Flutter dependencies / Instalar dependências do Flutter**
```bash
flutter pub get
```

3. **Set up environment variables / Configurar variáveis de ambiente**
```bash
# Copy the example environment file / Copie o arquivo de ambiente de exemplo
cp .env.example .env

# Edit the .env file with your settings / Edite o arquivo .env com suas configurações
nano .env
```

4. **Run the application / Executar a aplicação**
```bash
# For Android / Para Android
flutter run

# For iOS / Para iOS
flutter run -d ios

# For web / Para web
flutter run -d web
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
├── lib/
│   ├── core/                 # Core functionality / Funcionalidade principal
│   │   ├── config/          # App configuration / Configuração do app
│   │   ├── theme/           # App theme / Tema do app
│   │   ├── router/          # Navigation / Navegação
│   │   ├── providers/       # State providers / Provedores de estado
│   │   └── services/        # Core services / Serviços principais
│   ├── models/              # Data models / Modelos de dados
│   │   ├── product.dart
│   │   ├── cart.dart
│   │   └── user.dart
│   ├── screens/             # App screens / Telas do app
│   │   ├── splash/          # Splash screen / Tela de splash
│   │   ├── home/            # Home screen / Tela inicial
│   │   ├── catalog/         # Product catalog / Catálogo de produtos
│   │   ├── product/         # Product details / Detalhes do produto
│   │   ├── cart/            # Shopping cart / Carrinho de compras
│   │   ├── assistance/      # Assistance request / Solicitação de assistência
│   │   └── settings/        # App settings / Configurações do app
│   ├── widgets/             # Reusable widgets / Widgets reutilizáveis
│   │   ├── product_card.dart
│   │   ├── loading_spinner.dart
│   │   └── empty_state.dart
│   └── main.dart            # App entry point / Ponto de entrada do app
├── assets/                  # App assets / Recursos do app
│   ├── images/             # Images / Imagens
│   ├── icons/              # Icons / Ícones
│   ├── animations/         # Lottie animations / Animações Lottie
│   └── fonts/              # Custom fonts / Fontes personalizadas
├── test/                   # Test files / Arquivos de teste
├── pubspec.yaml           # Dependencies / Dependências
└── README.md              # This file / Este arquivo
```

## Development / Desenvolvimento

### Available Commands / Comandos Disponíveis

```bash
# Run the app / Executar o app
flutter run

# Run with specific device / Executar com dispositivo específico
flutter run -d <device_id>

# Build APK / Construir APK
flutter build apk

# Build App Bundle / Construir App Bundle
flutter build appbundle

# Build iOS app / Construir app iOS
flutter build ios

# Run tests / Executar testes
flutter test

# Run integration tests / Executar testes de integração
flutter test integration_test/

# Analyze code / Analisar código
flutter analyze

# Format code / Formatar código
flutter format .
```

### Code Quality / Qualidade do Código

The project uses several tools to maintain code quality:

O projeto usa várias ferramentas para manter a qualidade do código:

- **Flutter Lints** - Code linting / Linting de código
- **Dart Format** - Code formatting / Formatação de código
- **Dart Analyze** - Static analysis / Análise estática

### State Management / Gerenciamento de Estado

The app uses Riverpod for state management:

O app usa Riverpod para gerenciamento de estado:

```dart
// Provider definition / Definição de provedor
final productListProvider = StateNotifierProvider<ProductListNotifier, ProductListState>((ref) {
  return ProductListNotifier(ref);
});

// Usage in widget / Uso em widget
class ProductListWidget extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final productState = ref.watch(productListProvider);
    
    if (productState.isLoading) {
      return LoadingSpinner();
    }
    
    return ProductGrid(products: productState.products);
  }
}
```

### API Integration / Integração com API

The app uses Dio for HTTP requests:

O app usa Dio para requisições HTTP:

```dart
class ApiService {
  late Dio _dio;
  
  Future<List<Product>> getProducts() async {
    try {
      final response = await _dio.get('/products');
      return (response.data['products'] as List)
          .map((json) => Product.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to load products');
    }
  }
}
```

### Local Storage / Armazenamento Local

The app uses Hive for local data storage:

O app usa Hive para armazenamento local de dados:

```dart
class StorageService {
  late Box<String> _stringBox;
  
  Future<void> initialize() async {
    await Hive.initFlutter();
    _stringBox = await Hive.openBox<String>('strings');
  }
  
  Future<void> setString(String key, String value) async {
    await _stringBox.put(key, value);
  }
  
  String? getString(String key) {
    return _stringBox.get(key);
  }
}
```

## Testing / Testes

### Unit Tests / Testes Unitários

```bash
# Run unit tests / Executar testes unitários
flutter test

# Run specific test file / Executar arquivo de teste específico
flutter test test/models/product_test.dart

# Run tests with coverage / Executar testes com cobertura
flutter test --coverage
```

### Widget Tests / Testes de Widget

```dart
// Example widget test / Exemplo de teste de widget
testWidgets('ProductCard displays product information', (WidgetTester tester) async {
  final product = Product(
    id: 1,
    name: 'Test Product',
    brand: 'Test Brand',
    price: 100.0,
    // ... other properties
  );
  
  await tester.pumpWidget(
    MaterialApp(
      home: ProductCard(product: product),
    ),
  );
  
  expect(find.text('Test Product'), findsOneWidget);
  expect(find.text('Test Brand'), findsOneWidget);
  expect(find.text('\$100.00'), findsOneWidget);
});
```

### Integration Tests / Testes de Integração

```dart
// Example integration test / Exemplo de teste de integração
testWidgets('Complete product selection flow', (WidgetTester tester) async {
  await tester.pumpWidget(MyApp());
  
  // Navigate to catalog / Navegar para catálogo
  await tester.tap(find.text('Catalog'));
  await tester.pumpAndSettle();
  
  // Select a product / Selecionar um produto
  await tester.tap(find.byType(ProductCard).first);
  await tester.pumpAndSettle();
  
  // Verify product details / Verificar detalhes do produto
  expect(find.text('Product Details'), findsOneWidget);
});
```

## Building for Production / Construindo para Produção

### Android / Android

#### APK Build / Build de APK

```bash
# Build release APK / Construir APK de release
flutter build apk --release

# Build APK for specific architecture / Construir APK para arquitetura específica
flutter build apk --target-platform android-arm64 --release
```

#### App Bundle Build / Build de App Bundle

```bash
# Build App Bundle for Play Store / Construir App Bundle para Play Store
flutter build appbundle --release
```

### iOS / iOS

#### iOS Build / Build iOS

```bash
# Build iOS app / Construir app iOS
flutter build ios --release

# Build IPA for App Store / Construir IPA para App Store
flutter build ipa --release
```

### Code Signing / Assinatura de Código

#### Android Signing / Assinatura Android

1. Generate a keystore / Gere um keystore:
```bash
keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload
```

2. Create `android/key.properties`:
```properties
storePassword=<password from previous step>
keyPassword=<password from previous step>
keyAlias=upload
storeFile=<location of the key store file>
```

3. Update `android/app/build.gradle`:
```gradle
def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file('key.properties')
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

android {
    signingConfigs {
        release {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile keystoreProperties['storeFile'] ? file(keystoreProperties['storeFile']) : null
            storePassword keystoreProperties['storePassword']
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

#### iOS Signing / Assinatura iOS

1. Open `ios/Runner.xcworkspace` in Xcode
2. Select the Runner project
3. Go to Signing & Capabilities
4. Select your development team
5. Configure provisioning profiles

## Deployment / Implantação

### Google Play Store / Google Play Store

1. **Prepare the app / Prepare o app**:
```bash
flutter build appbundle --release
```

2. **Upload to Play Console / Envie para Play Console**:
   - Go to Google Play Console
   - Create a new release
   - Upload the `.aab` file
   - Fill in release notes
   - Submit for review

### Apple App Store / Apple App Store

1. **Prepare the app / Prepare o app**:
```bash
flutter build ipa --release
```

2. **Upload to App Store Connect / Envie para App Store Connect**:
   - Use Xcode or Application Loader
   - Upload the `.ipa` file
   - Configure app information
   - Submit for review

### Over-the-Air Updates / Atualizações Over-the-Air

For OTA updates, consider using:

Para atualizações OTA, considere usar:

- **Firebase App Distribution** - Beta testing / Testes beta
- **CodePush** - Microsoft's OTA solution / Solução OTA da Microsoft
- **Custom OTA solution** - Build your own / Construa sua própria

## Performance Optimization / Otimização de Performance

### Image Optimization / Otimização de Imagens

```dart
// Use cached network images / Use imagens de rede em cache
CachedNetworkImage(
  imageUrl: product.imageUrl,
  placeholder: (context, url) => LoadingSpinner(),
  errorWidget: (context, url, error) => Icon(Icons.error),
  memCacheWidth: 300,
  memCacheHeight: 300,
)
```

### List Performance / Performance de Lista

```dart
// Use ListView.builder for large lists / Use ListView.builder para listas grandes
ListView.builder(
  itemCount: products.length,
  itemBuilder: (context, index) {
    return ProductCard(product: products[index]);
  },
)
```

### Memory Management / Gerenciamento de Memória

```dart
// Dispose controllers properly / Descarte controladores adequadamente
class _ProductDetailState extends State<ProductDetail> {
  late AnimationController _animationController;
  
  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }
}
```

## Security / Segurança

### API Security / Segurança da API

- **HTTPS only / Apenas HTTPS** for production / para produção
- **API key validation / Validação de chave de API**
- **Request signing / Assinatura de requisições**
- **Rate limiting / Limitação de taxa**

### Data Protection / Proteção de Dados

- **Encrypt sensitive data / Criptografe dados sensíveis**
- **Secure local storage / Armazenamento local seguro**
- **Biometric authentication / Autenticação biométrica**
- **Certificate pinning / Fixação de certificado**

## Accessibility / Acessibilidade

### Screen Reader Support / Suporte a Leitores de Tela

```dart
// Add semantic labels / Adicione labels semânticos
Semantics(
  label: 'Product card for ${product.name}',
  child: ProductCard(product: product),
)
```

### High Contrast Support / Suporte a Alto Contraste

```dart
// Use theme-aware colors / Use cores conscientes do tema
Container(
  color: Theme.of(context).colorScheme.surface,
  child: Text(
    'Product name',
    style: TextStyle(
      color: Theme.of(context).colorScheme.onSurface,
    ),
  ),
)
```

### Large Text Support / Suporte a Texto Grande

```dart
// Respect text scaling / Respeite dimensionamento de texto
Text(
  'Product description',
  style: Theme.of(context).textTheme.bodyLarge,
)
```

## Troubleshooting / Solução de Problemas

### Common Issues / Problemas Comuns

#### Build Errors / Erros de Build

```bash
# Clean and rebuild / Limpar e reconstruir
flutter clean
flutter pub get
flutter build apk
```

#### Dependency Issues / Problemas de Dependências

```bash
# Update dependencies / Atualizar dependências
flutter pub upgrade

# Get specific version / Obter versão específica
flutter pub add package_name:^version
```

#### Performance Issues / Problemas de Performance

1. **Profile the app / Faça perfil do app**:
```bash
flutter run --profile
```

2. **Use Flutter Inspector / Use Flutter Inspector**:
```bash
flutter run --debug
```

3. **Check memory usage / Verifique uso de memória**:
```bash
flutter run --verbose
```

## Contributing / Contribuindo

1. Fork the repository / Faça fork do repositório
2. Create a feature branch / Crie uma branch de feature
3. Make your changes / Faça suas alterações
4. Add tests / Adicione testes
5. Run the test suite / Execute a suíte de testes
6. Submit a pull request / Envie um pull request

### Development Guidelines / Diretrizes de Desenvolvimento

- **Follow Flutter best practices / Siga as melhores práticas do Flutter**
- **Use meaningful variable names / Use nomes de variáveis significativos**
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
