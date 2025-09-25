/**
 * App Store - StepEasy Mobile
 * Store do App - StepEasy Mobile
 * 
 * This file contains the global state management using Zustand.
 * Este arquivo contém o gerenciamento de estado global usando Zustand.
 */

import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types / Tipos
export interface Product {
  id: number;
  name: string;
  brand: string;
  model: string;
  description?: string;
  category: string;
  gender: string;
  color: string;
  material?: string;
  price: number;
  originalPrice?: number;
  imageUrl?: string;
  thumbnailUrl?: string;
  additionalImages?: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  externalId?: string;
  externalSku?: string;
  sizes: ProductSize[];
  createdAt: string;
  updatedAt?: string;
}

export interface ProductSize {
  id: number;
  productId: number;
  size: string;
  sizeType: string;
  isAvailable: boolean;
  stockQuantity: number;
  externalSizeId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface SelectedProduct {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface User {
  id: string;
  name?: string;
  email?: string;
  preferredLanguage: string;
  preferredSizeSystem: string;
  sessionId?: string;
}

export interface AppState {
  // Loading states / Estados de carregamento
  isLoading: boolean;
  isInitialized: boolean;
  
  // User data / Dados do usuário
  user: User | null;
  
  // Products / Produtos
  products: Product[];
  selectedProducts: SelectedProduct[];
  featuredProducts: Product[];
  
  // Filters / Filtros
  searchQuery: string;
  filters: {
    category?: string;
    gender?: string;
    brand?: string;
    color?: string;
    minPrice?: number;
    maxPrice?: number;
    isAvailable?: boolean;
    isFeatured?: boolean;
    size?: string;
  };
  
  // App settings / Configurações do app
  theme: 'light' | 'dark';
  language: 'pt' | 'en';
  
  // Actions / Ações
  initializeApp: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  setUser: (user: User | null) => void;
  setProducts: (products: Product[]) => void;
  setFeaturedProducts: (products: Product[]) => void;
  addSelectedProduct: (product: Product, size: string, quantity?: number) => void;
  removeSelectedProduct: (productId: number, size: string) => void;
  clearSelectedProducts: () => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<AppState['filters']>) => void;
  clearFilters: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (language: 'pt' | 'en') => void;
}

// Create store / Criar store
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state / Estado inicial
      isLoading: true,
      isInitialized: false,
      user: null,
      products: [],
      selectedProducts: [],
      featuredProducts: [],
      searchQuery: '',
      filters: {},
      theme: 'light',
      language: 'pt',

      // Actions / Ações
      initializeApp: async () => {
        try {
          set({isLoading: true});
          
          // Simulate app initialization / Simular inicialização do app
          await new Promise(resolve => setTimeout(resolve, 2000));
          
          // Initialize user session / Inicializar sessão do usuário
          const user: User = {
            id: 'user_' + Date.now(),
            preferredLanguage: 'pt',
            preferredSizeSystem: 'br',
            sessionId: 'session_' + Date.now(),
          };
          
          set({
            user,
            isInitialized: true,
            isLoading: false,
          });
        } catch (error) {
          console.error('Error initializing app / Erro ao inicializar app:', error);
          set({isLoading: false});
        }
      },

      setLoading: (loading: boolean) => set({isLoading: loading}),

      setUser: (user: User | null) => set({user}),

      setProducts: (products: Product[]) => set({products}),

      setFeaturedProducts: (featuredProducts: Product[]) => set({featuredProducts}),

      addSelectedProduct: (product: Product, size: string, quantity: number = 1) => {
        const {selectedProducts} = get();
        const existingIndex = selectedProducts.findIndex(
          item => item.product.id === product.id && item.selectedSize === size
        );

        if (existingIndex >= 0) {
          // Update quantity / Atualizar quantidade
          const updated = [...selectedProducts];
          updated[existingIndex].quantity += quantity;
          set({selectedProducts: updated});
        } else {
          // Add new product / Adicionar novo produto
          const newSelected: SelectedProduct = {
            product,
            selectedSize: size,
            quantity,
          };
          set({selectedProducts: [...selectedProducts, newSelected]});
        }
      },

      removeSelectedProduct: (productId: number, size: string) => {
        const {selectedProducts} = get();
        const filtered = selectedProducts.filter(
          item => !(item.product.id === productId && item.selectedSize === size)
        );
        set({selectedProducts: filtered});
      },

      clearSelectedProducts: () => set({selectedProducts: []}),

      setSearchQuery: (searchQuery: string) => set({searchQuery}),

      setFilters: (newFilters: Partial<AppState['filters']>) => {
        const {filters} = get();
        set({filters: {...filters, ...newFilters}});
      },

      clearFilters: () => set({filters: {}, searchQuery: ''}),

      setTheme: (theme: 'light' | 'dark') => set({theme}),

      setLanguage: (language: 'pt' | 'en') => set({language}),
    }),
    {
      name: 'stepeasy-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        theme: state.theme,
        language: state.language,
        selectedProducts: state.selectedProducts,
      }),
    }
  )
);
