/**
 * Product Model - StepEasy Mobile App
 * Modelo de Produto - App Mobile StepEasy
 * 
 * This file contains the Product model and related classes.
 * Este arquivo contém o modelo Product e classes relacionadas.
 */

import 'package:json_annotation/json_annotation.dart';

part 'product.g.dart';

/// Product category enumeration / Enumeração de categoria de produto
enum ProductCategory {
  @JsonValue('sneakers')
  sneakers,
  @JsonValue('boots')
  boots,
  @JsonValue('sandals')
  sandals,
  @JsonValue('heels')
  heels,
  @JsonValue('flats')
  flats,
  @JsonValue('athletic')
  athletic,
  @JsonValue('casual')
  casual,
  @JsonValue('formal')
  formal,
  @JsonValue('kids')
  kids,
}

/// Product gender enumeration / Enumeração de gênero do produto
enum ProductGender {
  @JsonValue('men')
  men,
  @JsonValue('women')
  women,
  @JsonValue('unisex')
  unisex,
  @JsonValue('kids')
  kids,
}

/// Size type enumeration / Enumeração de tipo de tamanho
enum SizeType {
  @JsonValue('numeric')
  numeric,
  @JsonValue('letter')
  letter,
  @JsonValue('us')
  us,
  @JsonValue('eu')
  eu,
  @JsonValue('uk')
  uk,
  @JsonValue('br')
  br,
}

/// Product size model / Modelo de tamanho do produto
@JsonSerializable()
class ProductSize {
  final int id;
  final int productId;
  final String size;
  final SizeType sizeType;
  final bool isAvailable;
  final int stockQuantity;
  final String? externalSizeId;
  final DateTime createdAt;
  final DateTime? updatedAt;

  const ProductSize({
    required this.id,
    required this.productId,
    required this.size,
    required this.sizeType,
    required this.isAvailable,
    required this.stockQuantity,
    this.externalSizeId,
    required this.createdAt,
    this.updatedAt,
  });

  factory ProductSize.fromJson(Map<String, dynamic> json) => _$ProductSizeFromJson(json);
  Map<String, dynamic> toJson() => _$ProductSizeToJson(this);

  ProductSize copyWith({
    int? id,
    int? productId,
    String? size,
    SizeType? sizeType,
    bool? isAvailable,
    int? stockQuantity,
    String? externalSizeId,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return ProductSize(
      id: id ?? this.id,
      productId: productId ?? this.productId,
      size: size ?? this.size,
      sizeType: sizeType ?? this.sizeType,
      isAvailable: isAvailable ?? this.isAvailable,
      stockQuantity: stockQuantity ?? this.stockQuantity,
      externalSizeId: externalSizeId ?? this.externalSizeId,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }
}

/// Product model / Modelo de produto
@JsonSerializable()
class Product {
  final int id;
  final String name;
  final String brand;
  final String model;
  final String? description;
  final ProductCategory category;
  final ProductGender gender;
  final String color;
  final String? material;
  final double price;
  final double? originalPrice;
  final String? imageUrl;
  final String? thumbnailUrl;
  final List<String>? additionalImages;
  final bool isAvailable;
  final bool isFeatured;
  final String? externalId;
  final String? externalSku;
  final List<ProductSize> sizes;
  final DateTime createdAt;
  final DateTime? updatedAt;

  const Product({
    required this.id,
    required this.name,
    required this.brand,
    required this.model,
    this.description,
    required this.category,
    required this.gender,
    required this.color,
    this.material,
    required this.price,
    this.originalPrice,
    this.imageUrl,
    this.thumbnailUrl,
    this.additionalImages,
    required this.isAvailable,
    required this.isFeatured,
    this.externalId,
    this.externalSku,
    required this.sizes,
    required this.createdAt,
    this.updatedAt,
  });

  factory Product.fromJson(Map<String, dynamic> json) => _$ProductFromJson(json);
  Map<String, dynamic> toJson() => _$ProductToJson(this);

  /// Get available sizes / Obter tamanhos disponíveis
  List<String> get availableSizes {
    return sizes
        .where((size) => size.isAvailable)
        .map((size) => size.size)
        .toList();
  }

  /// Get discount percentage / Obter porcentagem de desconto
  double? get discountPercentage {
    if (originalPrice != null && originalPrice! > price) {
      return ((originalPrice! - price) / originalPrice!) * 100;
    }
    return null;
  }

  /// Check if product is on sale / Verificar se produto está em promoção
  bool get isOnSale {
    return originalPrice != null && originalPrice! > price;
  }

  /// Get main image URL / Obter URL da imagem principal
  String get mainImageUrl {
    return imageUrl ?? thumbnailUrl ?? '';
  }

  /// Get display name / Obter nome de exibição
  String get displayName {
    return '$brand $name';
  }

  /// Get formatted price / Obter preço formatado
  String get formattedPrice {
    return '\$${price.toStringAsFixed(2)}';
  }

  /// Get formatted original price / Obter preço original formatado
  String? get formattedOriginalPrice {
    if (originalPrice != null) {
      return '\$${originalPrice!.toStringAsFixed(2)}';
    }
    return null;
  }

  /// Get formatted discount / Obter desconto formatado
  String? get formattedDiscount {
    final discount = discountPercentage;
    if (discount != null) {
      return '-${discount.toStringAsFixed(0)}%';
    }
    return null;
  }

  Product copyWith({
    int? id,
    String? name,
    String? brand,
    String? model,
    String? description,
    ProductCategory? category,
    ProductGender? gender,
    String? color,
    String? material,
    double? price,
    double? originalPrice,
    String? imageUrl,
    String? thumbnailUrl,
    List<String>? additionalImages,
    bool? isAvailable,
    bool? isFeatured,
    String? externalId,
    String? externalSku,
    List<ProductSize>? sizes,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return Product(
      id: id ?? this.id,
      name: name ?? this.name,
      brand: brand ?? this.brand,
      model: model ?? this.model,
      description: description ?? this.description,
      category: category ?? this.category,
      gender: gender ?? this.gender,
      color: color ?? this.color,
      material: material ?? this.material,
      price: price ?? this.price,
      originalPrice: originalPrice ?? this.originalPrice,
      imageUrl: imageUrl ?? this.imageUrl,
      thumbnailUrl: thumbnailUrl ?? this.thumbnailUrl,
      additionalImages: additionalImages ?? this.additionalImages,
      isAvailable: isAvailable ?? this.isAvailable,
      isFeatured: isFeatured ?? this.isFeatured,
      externalId: externalId ?? this.externalId,
      externalSku: externalSku ?? this.externalSku,
      sizes: sizes ?? this.sizes,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is Product && other.id == id;
  }

  @override
  int get hashCode => id.hashCode;

  @override
  String toString() {
    return 'Product(id: $id, name: $name, brand: $brand, price: $price)';
  }
}

/// Product filter model / Modelo de filtro de produto
class ProductFilter {
  final ProductCategory? category;
  final ProductGender? gender;
  final String? brand;
  final String? color;
  final double? minPrice;
  final double? maxPrice;
  final bool? isAvailable;
  final bool? isFeatured;
  final String? size;
  final String? searchQuery;

  const ProductFilter({
    this.category,
    this.gender,
    this.brand,
    this.color,
    this.minPrice,
    this.maxPrice,
    this.isAvailable,
    this.isFeatured,
    this.size,
    this.searchQuery,
  });

  ProductFilter copyWith({
    ProductCategory? category,
    ProductGender? gender,
    String? brand,
    String? color,
    double? minPrice,
    double? maxPrice,
    bool? isAvailable,
    bool? isFeatured,
    String? size,
    String? searchQuery,
  }) {
    return ProductFilter(
      category: category ?? this.category,
      gender: gender ?? this.gender,
      brand: brand ?? this.brand,
      color: color ?? this.color,
      minPrice: minPrice ?? this.minPrice,
      maxPrice: maxPrice ?? this.maxPrice,
      isAvailable: isAvailable ?? this.isAvailable,
      isFeatured: isFeatured ?? this.isFeatured,
      size: size ?? this.size,
      searchQuery: searchQuery ?? this.searchQuery,
    );
  }

  /// Check if any filter is active / Verificar se algum filtro está ativo
  bool get hasActiveFilters {
    return category != null ||
        gender != null ||
        brand != null ||
        color != null ||
        minPrice != null ||
        maxPrice != null ||
        isAvailable != null ||
        isFeatured != null ||
        size != null ||
        (searchQuery != null && searchQuery!.isNotEmpty);
  }

  /// Clear all filters / Limpar todos os filtros
  ProductFilter clear() {
    return const ProductFilter();
  }

  @override
  String toString() {
    return 'ProductFilter(category: $category, gender: $gender, brand: $brand, color: $color, minPrice: $minPrice, maxPrice: $maxPrice, isAvailable: $isAvailable, isFeatured: $isFeatured, size: $size, searchQuery: $searchQuery)';
  }
}
