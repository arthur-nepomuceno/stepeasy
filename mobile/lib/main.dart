/**
 * Main Entry Point - StepEasy Mobile App
 * Ponto de Entrada Principal - App Mobile StepEasy
 * 
 * This is the main entry point for the Flutter application.
 * Este é o ponto de entrada principal para a aplicação Flutter.
 */

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'core/config/app_config.dart';
import 'core/theme/app_theme.dart';
import 'core/router/app_router.dart';
import 'core/providers/app_providers.dart';
import 'core/services/storage_service.dart';
import 'core/services/api_service.dart';
import 'core/services/notification_service.dart';
import 'screens/splash/splash_screen.dart';

void main() async {
  // Ensure Flutter binding is initialized / Garantir que o binding do Flutter seja inicializado
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize services / Inicializar serviços
  await _initializeServices();
  
  // Set preferred orientations / Definir orientações preferidas
  await SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);
  
  // Set system UI overlay style / Definir estilo de sobreposição da UI do sistema
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.dark,
      systemNavigationBarColor: Colors.white,
      systemNavigationBarIconBrightness: Brightness.dark,
    ),
  );
  
  // Run the app / Executar o app
  runApp(
    const ProviderScope(
      child: StepEasyApp(),
    ),
  );
}

/// Initialize all required services / Inicializar todos os serviços necessários
Future<void> _initializeServices() async {
  try {
    // Initialize Hive for local storage / Inicializar Hive para armazenamento local
    await Hive.initFlutter();
    
    // Initialize SharedPreferences / Inicializar SharedPreferences
    await SharedPreferences.getInstance();
    
    // Initialize storage service / Inicializar serviço de armazenamento
    await StorageService.instance.initialize();
    
    // Initialize API service / Inicializar serviço de API
    await ApiService.instance.initialize();
    
    // Initialize notification service / Inicializar serviço de notificações
    await NotificationService.instance.initialize();
    
    print('✅ All services initialized successfully / Todos os serviços inicializados com sucesso');
  } catch (e) {
    print('❌ Error initializing services / Erro ao inicializar serviços: $e');
  }
}

/// Main App Widget / Widget Principal do App
class StepEasyApp extends ConsumerWidget {
  const StepEasyApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // Watch app configuration / Observar configuração do app
    final appConfig = ref.watch(appConfigProvider);
    
    return MaterialApp.router(
      title: 'StepEasy',
      debugShowCheckedModeBanner: false,
      
      // Theme configuration / Configuração do tema
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: appConfig.themeMode,
      
      // Router configuration / Configuração do roteador
      routerConfig: AppRouter.router,
      
      // Localization / Localização
      supportedLocales: const [
        Locale('pt', 'BR'), // Portuguese (Brazil) / Português (Brasil)
        Locale('en', 'US'), // English (United States) / Inglês (Estados Unidos)
      ],
      
      // Locale resolution / Resolução de localização
      locale: appConfig.locale,
      localeResolutionCallback: (locale, supportedLocales) {
        // Return the first supported locale if current locale is not supported /
        // Retornar a primeira localização suportada se a localização atual não for suportada
        if (locale != null) {
          for (var supportedLocale in supportedLocales) {
            if (supportedLocale.languageCode == locale.languageCode) {
              return supportedLocale;
            }
          }
        }
        return supportedLocales.first;
      },
      
      // Builder for global widgets / Construtor para widgets globais
      builder: (context, child) {
        return MediaQuery(
          // Ensure text scaling doesn't break the layout /
          // Garantir que o dimensionamento de texto não quebre o layout
          data: MediaQuery.of(context).copyWith(
            textScaler: TextScaler.linear(
              MediaQuery.of(context).textScaler.scale(1.0).clamp(0.8, 1.2),
            ),
          ),
          child: child!,
        );
      },
    );
  }
}

/// App Configuration Provider / Provedor de Configuração do App
final appConfigProvider = Provider<AppConfig>((ref) {
  return AppConfig(
    themeMode: ThemeMode.system,
    locale: const Locale('pt', 'BR'),
    apiBaseUrl: 'http://localhost:8000',
    isDebugMode: true,
  );
});

/// App Configuration Class / Classe de Configuração do App
class AppConfig {
  final ThemeMode themeMode;
  final Locale locale;
  final String apiBaseUrl;
  final bool isDebugMode;

  const AppConfig({
    required this.themeMode,
    required this.locale,
    required this.apiBaseUrl,
    required this.isDebugMode,
  });

  AppConfig copyWith({
    ThemeMode? themeMode,
    Locale? locale,
    String? apiBaseUrl,
    bool? isDebugMode,
  }) {
    return AppConfig(
      themeMode: themeMode ?? this.themeMode,
      locale: locale ?? this.locale,
      apiBaseUrl: apiBaseUrl ?? this.apiBaseUrl,
      isDebugMode: isDebugMode ?? this.isDebugMode,
    );
  }
}
