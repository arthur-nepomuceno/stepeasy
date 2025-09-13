/**
 * App Providers - StepEasy Mobile App
 * Provedores do App - App Mobile StepEasy
 * 
 * This file contains all the Riverpod providers for the app.
 * Este arquivo contém todos os provedores Riverpod para o app.
 */

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../services/storage_service.dart';
import '../services/api_service.dart';
import '../services/notification_service.dart';
import '../models/product.dart';
import '../models/cart.dart';
import '../models/user.dart';

// Storage service provider / Provedor do serviço de armazenamento
final storageServiceProvider = Provider<StorageService>((ref) {
  return StorageService.instance;
});

// API service provider / Provedor do serviço de API
final apiServiceProvider = Provider<ApiService>((ref) {
  return ApiService.instance;
});

// Notification service provider / Provedor do serviço de notificações
final notificationServiceProvider = Provider<NotificationService>((ref) {
  return NotificationService.instance;
});

// Shared preferences provider / Provedor do SharedPreferences
final sharedPreferencesProvider = Provider<SharedPreferences>((ref) {
  throw UnimplementedError('SharedPreferences must be initialized / SharedPreferences deve ser inicializado');
});

// App state provider / Provedor do estado do app
final appStateProvider = StateNotifierProvider<AppStateNotifier, AppState>((ref) {
  return AppStateNotifier(ref);
});

// Product list provider / Provedor da lista de produtos
final productListProvider = StateNotifierProvider<ProductListNotifier, ProductListState>((ref) {
  return ProductListNotifier(ref);
});

// Cart provider / Provedor do carrinho
final cartProvider = StateNotifierProvider<CartNotifier, CartState>((ref) {
  return CartNotifier(ref);
});

// User provider / Provedor do usuário
final userProvider = StateNotifierProvider<UserNotifier, UserState>((ref) {
  return UserNotifier(ref);
});

// App State / Estado do App
class AppState {
  final bool isFirstLaunch;
  final bool isLoading;
  final String? error;
  final String currentLanguage;
  final bool isDarkMode;

  const AppState({
    this.isFirstLaunch = true,
    this.isLoading = false,
    this.error,
    this.currentLanguage = 'pt',
    this.isDarkMode = false,
  });

  AppState copyWith({
    bool? isFirstLaunch,
    bool? isLoading,
    String? error,
    String? currentLanguage,
    bool? isDarkMode,
  }) {
    return AppState(
      isFirstLaunch: isFirstLaunch ?? this.isFirstLaunch,
      isLoading: isLoading ?? this.isLoading,
      error: error ?? this.error,
      currentLanguage: currentLanguage ?? this.currentLanguage,
      isDarkMode: isDarkMode ?? this.isDarkMode,
    );
  }
}

// App State Notifier / Notificador do Estado do App
class AppStateNotifier extends StateNotifier<AppState> {
  final Ref ref;

  AppStateNotifier(this.ref) : super(const AppState()) {
    _initializeApp();
  }

  /// Initialize the app state / Inicializar o estado do app
  Future<void> _initializeApp() async {
    try {
      state = state.copyWith(isLoading: true);
      
      // Load app preferences / Carregar preferências do app
      final storageService = ref.read(storageServiceProvider);
      final isFirstLaunch = await storageService.getBool('is_first_launch') ?? true;
      final currentLanguage = await storageService.getString('current_language') ?? 'pt';
      final isDarkMode = await storageService.getBool('is_dark_mode') ?? false;
      
      state = state.copyWith(
        isFirstLaunch: isFirstLaunch,
        currentLanguage: currentLanguage,
        isDarkMode: isDarkMode,
        isLoading: false,
      );
    } catch (e) {
      state = state.copyWith(
        error: e.toString(),
        isLoading: false,
      );
    }
  }

  /// Set first launch completed / Definir primeiro lançamento como concluído
  Future<void> setFirstLaunchCompleted() async {
    final storageService = ref.read(storageServiceProvider);
    await storageService.setBool('is_first_launch', false);
    state = state.copyWith(isFirstLaunch: false);
  }

  /// Set current language / Definir idioma atual
  Future<void> setCurrentLanguage(String language) async {
    final storageService = ref.read(storageServiceProvider);
    await storageService.setString('current_language', language);
    state = state.copyWith(currentLanguage: language);
  }

  /// Toggle dark mode / Alternar modo escuro
  Future<void> toggleDarkMode() async {
    final storageService = ref.read(storageServiceProvider);
    final newDarkMode = !state.isDarkMode;
    await storageService.setBool('is_dark_mode', newDarkMode);
    state = state.copyWith(isDarkMode: newDarkMode);
  }

  /// Clear error / Limpar erro
  void clearError() {
    state = state.copyWith(error: null);
  }
}

// Product List State / Estado da Lista de Produtos
class ProductListState {
  final List<Product> products;
  final bool isLoading;
  final String? error;
  final String searchQuery;
  final Map<String, dynamic> filters;

  const ProductListState({
    this.products = const [],
    this.isLoading = false,
    this.error,
    this.searchQuery = '',
    this.filters = const {},
  });

  ProductListState copyWith({
    List<Product>? products,
    bool? isLoading,
    String? error,
    String? searchQuery,
    Map<String, dynamic>? filters,
  }) {
    return ProductListState(
      products: products ?? this.products,
      isLoading: isLoading ?? this.isLoading,
      error: error ?? this.error,
      searchQuery: searchQuery ?? this.searchQuery,
      filters: filters ?? this.filters,
    );
  }
}

// Product List Notifier / Notificador da Lista de Produtos
class ProductListNotifier extends StateNotifier<ProductListState> {
  final Ref ref;

  ProductListNotifier(this.ref) : super(const ProductListState()) {
    loadProducts();
  }

  /// Load products from API / Carregar produtos da API
  Future<void> loadProducts() async {
    try {
      state = state.copyWith(isLoading: true, error: null);
      
      final apiService = ref.read(apiServiceProvider);
      final products = await apiService.getProducts();
      
      state = state.copyWith(
        products: products,
        isLoading: false,
      );
    } catch (e) {
      state = state.copyWith(
        error: e.toString(),
        isLoading: false,
      );
    }
  }

  /// Search products / Buscar produtos
  Future<void> searchProducts(String query) async {
    try {
      state = state.copyWith(isLoading: true, error: null, searchQuery: query);
      
      final apiService = ref.read(apiServiceProvider);
      final products = await apiService.searchProducts(query);
      
      state = state.copyWith(
        products: products,
        isLoading: false,
      );
    } catch (e) {
      state = state.copyWith(
        error: e.toString(),
        isLoading: false,
      );
    }
  }

  /// Apply filters / Aplicar filtros
  Future<void> applyFilters(Map<String, dynamic> filters) async {
    try {
      state = state.copyWith(isLoading: true, error: null, filters: filters);
      
      final apiService = ref.read(apiServiceProvider);
      final products = await apiService.getProducts(filters: filters);
      
      state = state.copyWith(
        products: products,
        isLoading: false,
      );
    } catch (e) {
      state = state.copyWith(
        error: e.toString(),
        isLoading: false,
      );
    }
  }

  /// Clear search and filters / Limpar busca e filtros
  void clearSearchAndFilters() {
    state = state.copyWith(
      searchQuery: '',
      filters: {},
    );
    loadProducts();
  }
}

// Cart State / Estado do Carrinho
class CartState {
  final List<CartItem> items;
  final bool isLoading;
  final String? error;

  const CartState({
    this.items = const [],
    this.isLoading = false,
    this.error,
  });

  CartState copyWith({
    List<CartItem>? items,
    bool? isLoading,
    String? error,
  }) {
    return CartState(
      items: items ?? this.items,
      isLoading: isLoading ?? this.isLoading,
      error: error ?? this.error,
    );
  }

  double get totalPrice {
    return items.fold(0.0, (sum, item) => sum + (item.product.price * item.quantity));
  }

  int get totalItems {
    return items.fold(0, (sum, item) => sum + item.quantity);
  }
}

// Cart Notifier / Notificador do Carrinho
class CartNotifier extends StateNotifier<CartState> {
  final Ref ref;

  CartNotifier(this.ref) : super(const CartState());

  /// Add item to cart / Adicionar item ao carrinho
  void addItem(Product product, String size, int quantity) {
    final existingItemIndex = state.items.indexWhere(
      (item) => item.product.id == product.id && item.size == size,
    );

    if (existingItemIndex >= 0) {
      // Update existing item / Atualizar item existente
      final updatedItems = List<CartItem>.from(state.items);
      updatedItems[existingItemIndex] = updatedItems[existingItemIndex].copyWith(
        quantity: updatedItems[existingItemIndex].quantity + quantity,
      );
      state = state.copyWith(items: updatedItems);
    } else {
      // Add new item / Adicionar novo item
      final newItem = CartItem(
        product: product,
        size: size,
        quantity: quantity,
      );
      state = state.copyWith(items: [...state.items, newItem]);
    }
  }

  /// Remove item from cart / Remover item do carrinho
  void removeItem(String itemId) {
    final updatedItems = state.items.where((item) => item.id != itemId).toList();
    state = state.copyWith(items: updatedItems);
  }

  /// Update item quantity / Atualizar quantidade do item
  void updateItemQuantity(String itemId, int quantity) {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    final updatedItems = state.items.map((item) {
      if (item.id == itemId) {
        return item.copyWith(quantity: quantity);
      }
      return item;
    }).toList();

    state = state.copyWith(items: updatedItems);
  }

  /// Clear cart / Limpar carrinho
  void clearCart() {
    state = state.copyWith(items: []);
  }
}

// User State / Estado do Usuário
class UserState {
  final User? user;
  final bool isLoading;
  final String? error;

  const UserState({
    this.user,
    this.isLoading = false,
    this.error,
  });

  UserState copyWith({
    User? user,
    bool? isLoading,
    String? error,
  }) {
    return UserState(
      user: user ?? this.user,
      isLoading: isLoading ?? this.isLoading,
      error: error ?? this.error,
    );
  }
}

// User Notifier / Notificador do Usuário
class UserNotifier extends StateNotifier<UserState> {
  final Ref ref;

  UserNotifier(this.ref) : super(const UserState());

  /// Set user / Definir usuário
  void setUser(User user) {
    state = state.copyWith(user: user);
  }

  /// Clear user / Limpar usuário
  void clearUser() {
    state = state.copyWith(user: null);
  }
}
