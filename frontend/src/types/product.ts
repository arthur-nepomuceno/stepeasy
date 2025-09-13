/**
 * Product Types - StepEasy Frontend
 * Tipos de Produto - Frontend StepEasy
 * 
 * This file contains TypeScript type definitions for products.
 * Este arquivo contém definições de tipos TypeScript para produtos.
 */

// Product category enumeration / Enumeração de categoria de produto
export enum ProductCategory {
  SNEAKERS = 'sneakers',
  BOOTS = 'boots',
  SANDALS = 'sandals',
  HEELS = 'heels',
  FLATS = 'flats',
  ATHLETIC = 'athletic',
  CASUAL = 'casual',
  FORMAL = 'formal',
  KIDS = 'kids',
}

// Product gender enumeration / Enumeração de gênero do produto
export enum ProductGender {
  MEN = 'men',
  WOMEN = 'women',
  UNISEX = 'unisex',
  KIDS = 'kids',
}

// Size type enumeration / Enumeração de tipo de tamanho
export enum SizeType {
  NUMERIC = 'numeric',
  LETTER = 'letter',
  US = 'us',
  EU = 'eu',
  UK = 'uk',
  BR = 'br',
}

// Product size interface / Interface de tamanho do produto
export interface ProductSize {
  id: number;
  product_id: number;
  size: string;
  size_type: SizeType;
  is_available: boolean;
  stock_quantity: number;
  external_size_id?: string;
  created_at: string;
  updated_at?: string;
}

// Product interface / Interface de produto
export interface Product {
  id: number;
  name: string;
  brand: string;
  model: string;
  description?: string;
  category: ProductCategory;
  gender: ProductGender;
  color: string;
  material?: string;
  price: number;
  original_price?: number;
  image_url?: string;
  thumbnail_url?: string;
  additional_images?: string[];
  is_available: boolean;
  is_featured: boolean;
  external_id?: string;
  external_sku?: string;
  sizes: ProductSize[];
  created_at: string;
  updated_at?: string;
  // Additional frontend properties / Propriedades adicionais do frontend
  selectedSize?: string;
  isSelected?: boolean;
}

// Product filter interface / Interface de filtro de produto
export interface ProductFilter {
  category?: ProductCategory;
  gender?: ProductGender;
  brand?: string;
  color?: string;
  min_price?: number;
  max_price?: number;
  is_available?: boolean;
  is_featured?: boolean;
  size?: string;
  search_query?: string;
}

// Product list response interface / Interface de resposta de lista de produtos
export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// Product search result interface / Interface de resultado de busca de produto
export interface ProductSearchResult {
  products: Product[];
  total_results: number;
  search_query: string;
  filters_applied: Record<string, any>;
}

// Product selection interface / Interface de seleção de produto
export interface ProductSelection {
  id: number;
  product_id: number;
  customer_session_id: string;
  selected_size: string;
  quantity: number;
  status: string;
  created_at: string;
  updated_at?: string;
}

// Product selection create interface / Interface de criação de seleção de produto
export interface ProductSelectionCreate {
  product_id: number;
  customer_session_id: string;
  selected_size: string;
  quantity?: number;
}

// Product API parameters interface / Interface de parâmetros da API de produto
export interface ProductAPIParams {
  page?: number;
  per_page?: number;
  category?: ProductCategory;
  gender?: ProductGender;
  brand?: string;
  color?: string;
  min_price?: number;
  max_price?: number;
  is_available?: boolean;
  is_featured?: boolean;
  size?: string;
  search?: string;
  sort_by?: 'name' | 'price' | 'newest' | 'oldest';
  sort_order?: 'asc' | 'desc';
}

// Product view mode type / Tipo de modo de visualização de produto
export type ProductViewMode = 'grid' | 'list';

// Product sort option interface / Interface de opção de ordenação de produto
export interface ProductSortOption {
  value: string;
  label: string;
  label_pt: string;
}

// Product filter option interface / Interface de opção de filtro de produto
export interface ProductFilterOption {
  value: string;
  label: string;
  label_pt: string;
  count?: number;
}

// Product filter group interface / Interface de grupo de filtro de produto
export interface ProductFilterGroup {
  name: string;
  name_pt: string;
  options: ProductFilterOption[];
  type: 'select' | 'checkbox' | 'range' | 'color';
}

// Product card props interface / Interface de props do card de produto
export interface ProductCardProps {
  product: Product;
  viewMode?: ProductViewMode;
  onSelect?: (product: Product, size: string) => void;
  onRemove?: (productId: number) => void;
  isSelected?: boolean;
  showActions?: boolean;
}

// Product grid props interface / Interface de props do grid de produto
export interface ProductGridProps {
  products: Product[];
  viewMode: ProductViewMode;
  onProductSelect: (product: Product, size: string) => void;
  loading?: boolean;
  error?: string;
}

// Product filters props interface / Interface de props dos filtros de produto
export interface ProductFiltersProps {
  filters: ProductFilter;
  onFilterChange: (filters: ProductFilter) => void;
  onClearFilters: () => void;
  availableFilters?: ProductFilterGroup[];
}

// Product details props interface / Interface de props dos detalhes do produto
export interface ProductDetailsProps {
  product: Product;
  onSelect: (product: Product, size: string) => void;
  onClose: () => void;
  isOpen: boolean;
}

// Product image interface / Interface de imagem do produto
export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  is_primary: boolean;
  order: number;
}

// Product variant interface / Interface de variante do produto
export interface ProductVariant {
  id: string;
  name: string;
  values: string[];
  selected_value?: string;
}

// Product availability interface / Interface de disponibilidade do produto
export interface ProductAvailability {
  is_available: boolean;
  stock_quantity: number;
  available_sizes: string[];
  estimated_restock?: string;
}

// Product pricing interface / Interface de preços do produto
export interface ProductPricing {
  current_price: number;
  original_price?: number;
  discount_percentage?: number;
  currency: string;
  is_on_sale: boolean;
}

// Product metadata interface / Interface de metadados do produto
export interface ProductMetadata {
  sku: string;
  barcode?: string;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  materials: string[];
  care_instructions?: string[];
  origin_country?: string;
}
