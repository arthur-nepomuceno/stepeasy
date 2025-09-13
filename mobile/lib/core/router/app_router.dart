/**
 * App Router - StepEasy Mobile App
 * Roteador do App - App Mobile StepEasy
 * 
 * This file contains the app's routing configuration.
 * Este arquivo contém a configuração de roteamento do app.
 */

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../screens/splash/splash_screen.dart';
import '../../screens/home/home_screen.dart';
import '../../screens/catalog/catalog_screen.dart';
import '../../screens/product/product_detail_screen.dart';
import '../../screens/cart/cart_screen.dart';
import '../../screens/assistance/assistance_screen.dart';
import '../../screens/settings/settings_screen.dart';
import '../../screens/error/error_screen.dart';

/// App Router Configuration / Configuração do Roteador do App
class AppRouter {
  // Private constructor / Construtor privado
  AppRouter._();

  // Router instance / Instância do roteador
  static final GoRouter router = GoRouter(
    initialLocation: '/splash',
    debugLogDiagnostics: true,
    
    // Error handling / Tratamento de erros
    errorBuilder: (context, state) => ErrorScreen(
      error: state.error?.toString() ?? 'Unknown error / Erro desconhecido',
    ),
    
    // Routes configuration / Configuração de rotas
    routes: [
      // Splash route / Rota de splash
      GoRoute(
        path: '/splash',
        name: 'splash',
        builder: (context, state) => const SplashScreen(),
      ),
      
      // Home route / Rota inicial
      GoRoute(
        path: '/home',
        name: 'home',
        builder: (context, state) => const HomeScreen(),
      ),
      
      // Catalog route / Rota do catálogo
      GoRoute(
        path: '/catalog',
        name: 'catalog',
        builder: (context, state) => const CatalogScreen(),
        routes: [
          // Product detail route / Rota de detalhes do produto
          GoRoute(
            path: '/product/:id',
            name: 'product-detail',
            builder: (context, state) {
              final productId = state.pathParameters['id']!;
              return ProductDetailScreen(productId: productId);
            },
          ),
        ],
      ),
      
      // Cart route / Rota do carrinho
      GoRoute(
        path: '/cart',
        name: 'cart',
        builder: (context, state) => const CartScreen(),
      ),
      
      // Assistance route / Rota de assistência
      GoRoute(
        path: '/assistance',
        name: 'assistance',
        builder: (context, state) => const AssistanceScreen(),
      ),
      
      // Settings route / Rota de configurações
      GoRoute(
        path: '/settings',
        name: 'settings',
        builder: (context, state) => const SettingsScreen(),
      ),
    ],
    
    // Redirect logic / Lógica de redirecionamento
    redirect: (context, state) {
      // Add any global redirect logic here / Adicionar qualquer lógica de redirecionamento global aqui
      return null;
    },
  );
}

/// Route names / Nomes das rotas
class RouteNames {
  static const String splash = 'splash';
  static const String home = 'home';
  static const String catalog = 'catalog';
  static const String productDetail = 'product-detail';
  static const String cart = 'cart';
  static const String assistance = 'assistance';
  static const String settings = 'settings';
}

/// Route paths / Caminhos das rotas
class RoutePaths {
  static const String splash = '/splash';
  static const String home = '/home';
  static const String catalog = '/catalog';
  static const String cart = '/cart';
  static const String assistance = '/assistance';
  static const String settings = '/settings';
  
  // Dynamic paths / Caminhos dinâmicos
  static String productDetail(String productId) => '/catalog/product/$productId';
}

/// Navigation helper class / Classe auxiliar de navegação
class AppNavigation {
  // Navigate to splash / Navegar para splash
  static void toSplash(BuildContext context) {
    context.go(RoutePaths.splash);
  }
  
  // Navigate to home / Navegar para inicial
  static void toHome(BuildContext context) {
    context.go(RoutePaths.home);
  }
  
  // Navigate to catalog / Navegar para catálogo
  static void toCatalog(BuildContext context) {
    context.go(RoutePaths.catalog);
  }
  
  // Navigate to product detail / Navegar para detalhes do produto
  static void toProductDetail(BuildContext context, String productId) {
    context.go(RoutePaths.productDetail(productId));
  }
  
  // Navigate to cart / Navegar para carrinho
  static void toCart(BuildContext context) {
    context.go(RoutePaths.cart);
  }
  
  // Navigate to assistance / Navegar para assistência
  static void toAssistance(BuildContext context) {
    context.go(RoutePaths.assistance);
  }
  
  // Navigate to settings / Navegar para configurações
  static void toSettings(BuildContext context) {
    context.go(RoutePaths.settings);
  }
  
  // Push to product detail / Empurrar para detalhes do produto
  static void pushProductDetail(BuildContext context, String productId) {
    context.push(RoutePaths.productDetail(productId));
  }
  
  // Push to cart / Empurrar para carrinho
  static void pushCart(BuildContext context) {
    context.push(RoutePaths.cart);
  }
  
  // Push to assistance / Empurrar para assistência
  static void pushAssistance(BuildContext context) {
    context.push(RoutePaths.assistance);
  }
  
  // Push to settings / Empurrar para configurações
  static void pushSettings(BuildContext context) {
    context.push(RoutePaths.settings);
  }
  
  // Go back / Voltar
  static void goBack(BuildContext context) {
    if (context.canPop()) {
      context.pop();
    }
  }
  
  // Go back with result / Voltar com resultado
  static void goBackWithResult<T>(BuildContext context, T result) {
    if (context.canPop()) {
      context.pop(result);
    }
  }
}
