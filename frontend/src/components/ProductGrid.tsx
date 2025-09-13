/**
 * Product Grid Component - StepEasy Frontend
 * Componente de Grid de Produtos - Frontend StepEasy
 * 
 * This component displays products in a grid or list layout.
 * Este componente exibe produtos em um layout de grid ou lista.
 */

'use client';

import { motion } from 'framer-motion';
import { ProductGridProps } from '@/types/product';
import { ProductCard } from './ProductCard';
import { LoadingSpinner } from './LoadingSpinner';
import { EmptyState } from './EmptyState';

export function ProductGrid({ 
  products, 
  viewMode, 
  onProductSelect, 
  loading = false, 
  error 
}: ProductGridProps) {
  // Loading state / Estado de carregamento
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Error state / Estado de erro
  if (error) {
    return (
      <EmptyState
        title="Error loading products / Erro ao carregar produtos"
        description={error}
        action={{
          label: "Try Again / Tentar Novamente",
          onClick: () => window.location.reload()
        }}
      />
    );
  }

  // Empty state / Estado vazio
  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found / Nenhum produto encontrado"
        description="Try adjusting your search or filters / Tente ajustar sua busca ou filtros"
      />
    );
  }

  // Grid layout / Layout de grid
  if (viewMode === 'grid') {
    return (
      <div className="grid-products">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ProductCard
              product={product}
              viewMode={viewMode}
              onSelect={onProductSelect}
            />
          </motion.div>
        ))}
      </div>
    );
  }

  // List layout / Layout de lista
  return (
    <div className="space-y-4">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <ProductCard
            product={product}
            viewMode={viewMode}
            onSelect={onProductSelect}
          />
        </motion.div>
      ))}
    </div>
  );
}
