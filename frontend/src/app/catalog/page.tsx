/**
 * Catalog Page - StepEasy Frontend
 * Página do Catálogo - Frontend StepEasy
 * 
 * This is the main catalog page where customers can browse and select products.
 * Esta é a página principal do catálogo onde clientes podem navegar e selecionar produtos.
 */

'use client';

import { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  ShoppingCart, 
  User, 
  Heart,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

import { ProductCard } from '@/components/ProductCard';
import { ProductFilters } from '@/components/ProductFilters';
import { ProductGrid } from '@/components/ProductGrid';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { api } from '@/lib/api';
import { Product, ProductFilter } from '@/types/product';

export default function CatalogPage() {
  // State management / Gerenciamento de estado
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<ProductFilter>({});
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'newest'>('name');

  // API queries / Consultas da API
  const { 
    data: productsData, 
    isLoading, 
    error, 
    refetch 
  } = useQuery(
    ['products', currentPage, filters, searchQuery, sortBy],
    () => api.products.getProducts({
      page: currentPage,
      per_page: 20,
      ...filters,
      search: searchQuery || undefined,
    }),
    {
      keepPreviousData: true,
      staleTime: 5 * 60 * 1000, // 5 minutes / 5 minutos
    }
  );

  // Handle search / Lidar com busca
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  // Handle filter changes / Lidar com mudanças de filtro
  const handleFilterChange = (newFilters: ProductFilter) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  // Handle product selection / Lidar com seleção de produto
  const handleProductSelect = async (product: Product, size: string) => {
    try {
      // Add to selected products / Adicionar aos produtos selecionados
      const selectedProduct = { ...product, selectedSize: size };
      setSelectedProducts(prev => [...prev, selectedProduct]);
      
      // Show success message / Mostrar mensagem de sucesso
      toast.success(`Product added to selection / Produto adicionado à seleção: ${product.name}`);
      
    } catch (error) {
      console.error('Error selecting product / Erro ao selecionar produto:', error);
      toast.error('Failed to select product / Falha ao selecionar produto');
    }
  };

  // Handle product removal / Lidar com remoção de produto
  const handleProductRemove = (productId: number) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== productId));
    toast.success('Product removed from selection / Produto removido da seleção');
  };

  // Handle assistance request / Lidar com solicitação de assistência
  const handleAssistanceRequest = async () => {
    if (selectedProducts.length === 0) {
      toast.error('Please select at least one product / Por favor, selecione pelo menos um produto');
      return;
    }

    try {
      // Create assistance request / Criar solicitação de assistência
      await api.notifications.createAssistanceRequest({
        customer_session_id: 'terminal-session-1', // This would be dynamic / Isso seria dinâmico
        selected_products: selectedProducts,
      });

      toast.success('Assistance requested! A staff member will be with you shortly. / Assistência solicitada! Um funcionário estará com você em breve.');
      
      // Clear selection / Limpar seleção
      setSelectedProducts([]);
      
    } catch (error) {
      console.error('Error requesting assistance / Erro ao solicitar assistência:', error);
      toast.error('Failed to request assistance / Falha ao solicitar assistência');
    }
  };

  // Handle pagination / Lidar com paginação
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Loading state / Estado de carregamento
  if (isLoading && !productsData) {
    return (
      <div className="terminal-container">
        <Header 
          selectedProducts={selectedProducts}
          onAssistanceRequest={handleAssistanceRequest}
          onProductRemove={handleProductRemove}
        />
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  // Error state / Estado de erro
  if (error) {
    return (
      <div className="terminal-container">
        <Header 
          selectedProducts={selectedProducts}
          onAssistanceRequest={handleAssistanceRequest}
          onProductRemove={handleProductRemove}
        />
        <div className="flex items-center justify-center h-96">
          <EmptyState
            title="Error loading products / Erro ao carregar produtos"
            description="Please try again or contact support / Por favor, tente novamente ou entre em contato com o suporte"
            action={{
              label: "Try Again / Tentar Novamente",
              onClick: () => refetch()
            }}
          />
        </div>
      </div>
    );
  }

  const products = productsData?.products || [];
  const totalPages = productsData?.total_pages || 1;

  return (
    <div className="terminal-container">
      {/* Header / Cabeçalho */}
      <Header 
        selectedProducts={selectedProducts}
        onAssistanceRequest={handleAssistanceRequest}
        onProductRemove={handleProductRemove}
      />

      <div className="flex h-screen">
        {/* Sidebar / Barra lateral */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {/* Main Content / Conteúdo Principal */}
        <main className="flex-1 flex flex-col">
          {/* Search and Controls / Busca e Controles */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              {/* Search Bar / Barra de Busca */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search products... / Buscar produtos..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="input pl-10"
                  />
                </div>
              </div>

              {/* View Controls / Controles de Visualização */}
              <div className="flex items-center space-x-2">
                {/* Filter Button / Botão de Filtro */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="btn btn-outline btn-sm"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters / Filtros
                </button>

                {/* View Mode Toggle / Alternar Modo de Visualização */}
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Results Info / Informações dos Resultados */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                {productsData?.total || 0} products found / {productsData?.total || 0} produtos encontrados
              </span>
              <div className="flex items-center space-x-2">
                <span>Sort by / Ordenar por:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                >
                  <option value="name">Name / Nome</option>
                  <option value="price">Price / Preço</option>
                  <option value="newest">Newest / Mais Recente</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid / Grid de Produtos */}
          <div className="flex-1 overflow-auto p-4">
            {products.length === 0 ? (
              <EmptyState
                title="No products found / Nenhum produto encontrado"
                description="Try adjusting your search or filters / Tente ajustar sua busca ou filtros"
                action={{
                  label: "Clear Filters / Limpar Filtros",
                  onClick: () => {
                    setFilters({});
                    setSearchQuery('');
                  }
                }}
              />
            ) : (
              <ProductGrid
                products={products}
                viewMode={viewMode}
                onProductSelect={handleProductSelect}
              />
            )}
          </div>

          {/* Pagination / Paginação */}
          {totalPages > 1 && (
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="btn btn-outline btn-sm disabled:opacity-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous / Anterior
                </button>
                
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`btn btn-sm ${
                          currentPage === page 
                            ? 'btn-primary' 
                            : 'btn-ghost'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>
                
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="btn btn-outline btn-sm disabled:opacity-50"
                >
                  Next / Próximo
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
