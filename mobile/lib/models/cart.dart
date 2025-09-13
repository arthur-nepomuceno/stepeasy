/**
 * Cart Model - StepEasy Mobile App
 * Modelo de Carrinho - App Mobile StepEasy
 * 
 * This file contains the Cart model and related classes.
 * Este arquivo contém o modelo Cart e classes relacionadas.
 */

import 'package:json_annotation/json_annotation.dart';
import 'package:uuid/uuid.dart';

import 'product.dart';

part 'cart.g.dart';

/// Cart item model / Modelo de item do carrinho
@JsonSerializable()
class CartItem {
  final String id;
  final Product product;
  final String size;
  final int quantity;
  final DateTime addedAt;

  const CartItem({
    required this.id,
    required this.product,
    required this.size,
    required this.quantity,
    required this.addedAt,
  });

  factory CartItem.fromJson(Map<String, dynamic> json) => _$CartItemFromJson(json);
  Map<String, dynamic> toJson() => _$CartItemToJson(this);

  /// Create a new cart item / Criar um novo item do carrinho
  factory CartItem.create({
    required Product product,
    required String size,
    required int quantity,
  }) {
    return CartItem(
      id: const Uuid().v4(),
      product: product,
      size: size,
      quantity: quantity,
      addedAt: DateTime.now(),
    );
  }

  /// Get total price for this item / Obter preço total para este item
  double get totalPrice {
    return product.price * quantity;
  }

  /// Get formatted total price / Obter preço total formatado
  String get formattedTotalPrice {
    return '\$${totalPrice.toStringAsFixed(2)}';
  }

  /// Get display name / Obter nome de exibição
  String get displayName {
    return '${product.name} (Size $size)';
  }

  /// Get short display name / Obter nome de exibição curto
  String get shortDisplayName {
    return '${product.brand} ${product.name}';
  }

  CartItem copyWith({
    String? id,
    Product? product,
    String? size,
    int? quantity,
    DateTime? addedAt,
  }) {
    return CartItem(
      id: id ?? this.id,
      product: product ?? this.product,
      size: size ?? this.size,
      quantity: quantity ?? this.quantity,
      addedAt: addedAt ?? this.addedAt,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is CartItem && other.id == id;
  }

  @override
  int get hashCode => id.hashCode;

  @override
  String toString() {
    return 'CartItem(id: $id, product: ${product.name}, size: $size, quantity: $quantity)';
  }
}

/// Cart model / Modelo de carrinho
@JsonSerializable()
class Cart {
  final String id;
  final List<CartItem> items;
  final DateTime createdAt;
  final DateTime updatedAt;

  const Cart({
    required this.id,
    required this.items,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Cart.fromJson(Map<String, dynamic> json) => _$CartFromJson(json);
  Map<String, dynamic> toJson() => _$CartToJson(this);

  /// Create a new empty cart / Criar um novo carrinho vazio
  factory Cart.empty() {
    final now = DateTime.now();
    return Cart(
      id: const Uuid().v4(),
      items: [],
      createdAt: now,
      updatedAt: now,
    );
  }

  /// Get total number of items / Obter número total de itens
  int get totalItems {
    return items.fold(0, (sum, item) => sum + item.quantity);
  }

  /// Get total price / Obter preço total
  double get totalPrice {
    return items.fold(0.0, (sum, item) => sum + item.totalPrice);
  }

  /// Get formatted total price / Obter preço total formatado
  String get formattedTotalPrice {
    return '\$${totalPrice.toStringAsFixed(2)}';
  }

  /// Check if cart is empty / Verificar se carrinho está vazio
  bool get isEmpty {
    return items.isEmpty;
  }

  /// Check if cart is not empty / Verificar se carrinho não está vazio
  bool get isNotEmpty {
    return items.isNotEmpty;
  }

  /// Get unique product count / Obter contagem única de produtos
  int get uniqueProductCount {
    return items.length;
  }

  /// Add item to cart / Adicionar item ao carrinho
  Cart addItem(CartItem newItem) {
    // Check if item already exists / Verificar se item já existe
    final existingItemIndex = items.indexWhere(
      (item) => item.product.id == newItem.product.id && item.size == newItem.size,
    );

    List<CartItem> updatedItems;
    if (existingItemIndex >= 0) {
      // Update existing item / Atualizar item existente
      updatedItems = List<CartItem>.from(items);
      updatedItems[existingItemIndex] = updatedItems[existingItemIndex].copyWith(
        quantity: updatedItems[existingItemIndex].quantity + newItem.quantity,
      );
    } else {
      // Add new item / Adicionar novo item
      updatedItems = [...items, newItem];
    }

    return copyWith(
      items: updatedItems,
      updatedAt: DateTime.now(),
    );
  }

  /// Remove item from cart / Remover item do carrinho
  Cart removeItem(String itemId) {
    final updatedItems = items.where((item) => item.id != itemId).toList();
    return copyWith(
      items: updatedItems,
      updatedAt: DateTime.now(),
    );
  }

  /// Update item quantity / Atualizar quantidade do item
  Cart updateItemQuantity(String itemId, int quantity) {
    if (quantity <= 0) {
      return removeItem(itemId);
    }

    final updatedItems = items.map((item) {
      if (item.id == itemId) {
        return item.copyWith(quantity: quantity);
      }
      return item;
    }).toList();

    return copyWith(
      items: updatedItems,
      updatedAt: DateTime.now(),
    );
  }

  /// Clear all items / Limpar todos os itens
  Cart clear() {
    return copyWith(
      items: [],
      updatedAt: DateTime.now(),
    );
  }

  /// Get item by ID / Obter item por ID
  CartItem? getItemById(String itemId) {
    try {
      return items.firstWhere((item) => item.id == itemId);
    } catch (e) {
      return null;
    }
  }

  /// Check if product is in cart / Verificar se produto está no carrinho
  bool containsProduct(int productId, String size) {
    return items.any((item) => item.product.id == productId && item.size == size);
  }

  /// Get quantity of specific product and size / Obter quantidade de produto e tamanho específicos
  int getProductQuantity(int productId, String size) {
    final item = items.firstWhere(
      (item) => item.product.id == productId && item.size == size,
      orElse: () => throw StateError('Product not found in cart / Produto não encontrado no carrinho'),
    );
    return item.quantity;
  }

  /// Get items by category / Obter itens por categoria
  List<CartItem> getItemsByCategory(ProductCategory category) {
    return items.where((item) => item.product.category == category).toList();
  }

  /// Get items by brand / Obter itens por marca
  List<CartItem> getItemsByBrand(String brand) {
    return items.where((item) => item.product.brand.toLowerCase() == brand.toLowerCase()).toList();
  }

  /// Get total price by category / Obter preço total por categoria
  double getTotalPriceByCategory(ProductCategory category) {
    return getItemsByCategory(category).fold(0.0, (sum, item) => sum + item.totalPrice);
  }

  /// Get total price by brand / Obter preço total por marca
  double getTotalPriceByBrand(String brand) {
    return getItemsByBrand(brand).fold(0.0, (sum, item) => sum + item.totalPrice);
  }

  /// Get cart summary / Obter resumo do carrinho
  Map<String, dynamic> getSummary() {
    return {
      'totalItems': totalItems,
      'uniqueProducts': uniqueProductCount,
      'totalPrice': totalPrice,
      'formattedTotalPrice': formattedTotalPrice,
      'isEmpty': isEmpty,
      'categories': items.map((item) => item.product.category.name).toSet().toList(),
      'brands': items.map((item) => item.product.brand).toSet().toList(),
    };
  }

  Cart copyWith({
    String? id,
    List<CartItem>? items,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return Cart(
      id: id ?? this.id,
      items: items ?? this.items,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is Cart && other.id == id;
  }

  @override
  int get hashCode => id.hashCode;

  @override
  String toString() {
    return 'Cart(id: $id, items: ${items.length}, totalPrice: $formattedTotalPrice)';
  }
}
