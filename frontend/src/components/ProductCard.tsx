/**
 * Product Card Component - StepEasy Frontend
 * Componente de Card de Produto - Frontend StepEasy
 * 
 * This component displays a product card with image, details, and selection options.
 * Este componente exibe um card de produto com imagem, detalhes e opções de seleção.
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  ShoppingCart, 
  Eye, 
  Star,
  Check,
  X
} from 'lucide-react';
import { Product, ProductCardProps } from '@/types/product';
import { ProductSize } from '@/types/product';

export function ProductCard({ 
  product, 
  viewMode = 'grid', 
  onSelect, 
  onRemove, 
  isSelected = false,
  showActions = true 
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showSizeSelector, setShowSizeSelector] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Get available sizes / Obter tamanhos disponíveis
  const availableSizes = product.sizes
    .filter(size => size.is_available)
    .map(size => size.size)
    .sort((a, b) => {
      // Sort sizes numerically if possible / Ordenar tamanhos numericamente se possível
      const numA = parseFloat(a);
      const numB = parseFloat(b);
      if (!isNaN(numA) && !isNaN(numB)) {
        return numA - numB;
      }
      return a.localeCompare(b);
    });

  // Handle size selection / Lidar com seleção de tamanho
  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    setShowSizeSelector(false);
  };

  // Handle product selection / Lidar com seleção de produto
  const handleSelect = () => {
    if (!selectedSize && availableSizes.length > 0) {
      setShowSizeSelector(true);
      return;
    }
    
    if (selectedSize && onSelect) {
      onSelect(product, selectedSize);
    }
  };

  // Handle product removal / Lidar com remoção de produto
  const handleRemove = () => {
    if (onRemove) {
      onRemove(product.id);
    }
  };

  // Calculate discount percentage / Calcular porcentagem de desconto
  const discountPercentage = product.original_price 
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  // Card variants based on view mode / Variantes do card baseadas no modo de visualização
  const cardClasses = viewMode === 'grid' 
    ? 'card-hover p-4 h-full flex flex-col'
    : 'card-hover p-4 flex items-center space-x-4';

  const imageClasses = viewMode === 'grid'
    ? 'w-full h-48 object-cover rounded-lg mb-3'
    : 'w-24 h-24 object-cover rounded-lg flex-shrink-0';

  return (
    <motion.div
      className={cardClasses}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      {/* Product Image / Imagem do Produto */}
      <div className="relative">
        <img
          src={product.image_url || product.thumbnail_url || '/placeholder-shoe.jpg'}
          alt={product.name}
          className={imageClasses}
          onError={(e) => {
            e.currentTarget.src = '/placeholder-shoe.jpg';
          }}
        />
        
        {/* Badges / Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1">
          {product.is_featured && (
            <span className="badge badge-primary text-xs">
              Featured / Destaque
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="badge badge-error text-xs">
              -{discountPercentage}%
            </span>
          )}
          {!product.is_available && (
            <span className="badge badge-secondary text-xs">
              Out of Stock / Sem Estoque
            </span>
          )}
        </div>

        {/* Quick Actions / Ações Rápidas */}
        {showActions && isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-2 right-2 flex flex-col space-y-1"
          >
            <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50">
              <Heart className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50">
              <Eye className="w-4 h-4 text-gray-600" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Product Info / Informações do Produto */}
      <div className={viewMode === 'grid' ? 'flex-1 flex flex-col' : 'flex-1'}>
        {/* Brand and Name / Marca e Nome */}
        <div className="mb-2">
          <p className="text-sm text-gray-500 font-medium">{product.brand}</p>
          <h3 className="font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h3>
          {product.model && (
            <p className="text-xs text-gray-400">{product.model}</p>
          )}
        </div>

        {/* Color and Material / Cor e Material */}
        <div className="mb-2">
          <p className="text-sm text-gray-600">
            Color / Cor: <span className="font-medium">{product.color}</span>
          </p>
          {product.material && (
            <p className="text-sm text-gray-600">
              Material: <span className="font-medium">{product.material}</span>
            </p>
          )}
        </div>

        {/* Available Sizes / Tamanhos Disponíveis */}
        {availableSizes.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-gray-500 mb-1">
              Available Sizes / Tamanhos Disponíveis:
            </p>
            <div className="flex flex-wrap gap-1">
              {availableSizes.slice(0, 6).map((size) => (
                <span
                  key={size}
                  className={`text-xs px-2 py-1 rounded ${
                    selectedSize === size
                      ? 'bg-primary-100 text-primary-800 border border-primary-300'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {size}
                </span>
              ))}
              {availableSizes.length > 6 && (
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                  +{availableSizes.length - 6}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Price / Preço */}
        <div className="mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.original_price && product.original_price > product.price && (
              <span className="text-sm text-gray-500 line-through">
                ${product.original_price.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Actions / Ações */}
        {showActions && (
          <div className="mt-auto">
            {isSelected ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center text-success-600">
                  <Check className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">Selected / Selecionado</span>
                </div>
                <button
                  onClick={handleRemove}
                  className="btn btn-outline btn-sm text-red-600 border-red-300 hover:bg-red-50"
                >
                  <X className="w-4 h-4 mr-1" />
                  Remove / Remover
                </button>
              </div>
            ) : (
              <button
                onClick={handleSelect}
                disabled={!product.is_available || availableSizes.length === 0}
                className="w-full btn btn-primary btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {availableSizes.length === 0 
                  ? 'Out of Stock / Sem Estoque'
                  : 'Select / Selecionar'
                }
              </button>
            )}
          </div>
        )}
      </div>

      {/* Size Selector Modal / Modal de Seleção de Tamanho */}
      {showSizeSelector && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowSizeSelector(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-lg p-6 max-w-sm w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">
              Select Size / Selecionar Tamanho
            </h3>
            <p className="text-sm text-gray-600 mb-4">{product.name}</p>
            
            <div className="grid grid-cols-4 gap-2 mb-4">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeSelect(size)}
                  className="p-3 border border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 text-center"
                >
                  {size}
                </button>
              ))}
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setShowSizeSelector(false)}
                className="flex-1 btn btn-outline btn-sm"
              >
                Cancel / Cancelar
              </button>
              <button
                onClick={() => {
                  if (selectedSize) {
                    handleSelect();
                  }
                }}
                disabled={!selectedSize}
                className="flex-1 btn btn-primary btn-sm disabled:opacity-50"
              >
                Select / Selecionar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
