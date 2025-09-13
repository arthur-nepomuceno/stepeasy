/**
 * Sidebar Component - StepEasy Frontend
 * Componente de Barra Lateral - Frontend StepEasy
 * 
 * This component displays the product filters sidebar.
 * Este componente exibe a barra lateral de filtros de produtos.
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Filter, 
  SlidersHorizontal,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ProductFilter } from '@/types/product';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: ProductFilter;
  onFilterChange: (filters: ProductFilter) => void;
}

export function Sidebar({ isOpen, onClose, filters, onFilterChange }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    gender: true,
    price: true,
    brand: true,
    color: true,
  });

  // Toggle section expansion / Alternar expansão da seção
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Handle filter change / Lidar com mudança de filtro
  const handleFilterChange = (key: keyof ProductFilter, value: any) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  // Clear all filters / Limpar todos os filtros
  const clearAllFilters = () => {
    onFilterChange({});
  };

  // Check if any filters are active / Verificar se algum filtro está ativo
  const hasActiveFilters = Object.values(filters).some(value => 
    value !== undefined && value !== null && value !== ''
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop / Fundo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />

          {/* Sidebar / Barra Lateral */}
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50 overflow-y-auto"
          >
            {/* Header / Cabeçalho */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <SlidersHorizontal className="w-5 h-5 text-primary-600" />
                  <h2 className="text-lg font-semibold text-gray-900">
                    Filters / Filtros
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              {/* Clear Filters Button / Botão de Limpar Filtros */}
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="mt-2 text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear all filters / Limpar todos os filtros
                </button>
              )}
            </div>

            {/* Filter Content / Conteúdo dos Filtros */}
            <div className="p-4 space-y-6">
              {/* Category Filter / Filtro de Categoria */}
              <FilterSection
                title="Category / Categoria"
                isExpanded={expandedSections.category}
                onToggle={() => toggleSection('category')}
              >
                <div className="space-y-2">
                  {[
                    { value: 'sneakers', label: 'Sneakers / Tênis' },
                    { value: 'boots', label: 'Boots / Botas' },
                    { value: 'sandals', label: 'Sandals / Sandálias' },
                    { value: 'heels', label: 'Heels / Saltos' },
                    { value: 'flats', label: 'Flats / Rasteirinhas' },
                    { value: 'athletic', label: 'Athletic / Esportivo' },
                    { value: 'casual', label: 'Casual' },
                    { value: 'formal', label: 'Formal' },
                    { value: 'kids', label: 'Kids / Infantil' },
                  ].map((category) => (
                    <label key={category.value} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category.value}
                        checked={filters.category === category.value}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="mr-2 text-primary-600"
                      />
                      <span className="text-sm text-gray-700">{category.label}</span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Gender Filter / Filtro de Gênero */}
              <FilterSection
                title="Gender / Gênero"
                isExpanded={expandedSections.gender}
                onToggle={() => toggleSection('gender')}
              >
                <div className="space-y-2">
                  {[
                    { value: 'men', label: 'Men / Masculino' },
                    { value: 'women', label: 'Women / Feminino' },
                    { value: 'unisex', label: 'Unisex' },
                    { value: 'kids', label: 'Kids / Infantil' },
                  ].map((gender) => (
                    <label key={gender.value} className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value={gender.value}
                        checked={filters.gender === gender.value}
                        onChange={(e) => handleFilterChange('gender', e.target.value)}
                        className="mr-2 text-primary-600"
                      />
                      <span className="text-sm text-gray-700">{gender.label}</span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Price Filter / Filtro de Preço */}
              <FilterSection
                title="Price Range / Faixa de Preço"
                isExpanded={expandedSections.price}
                onToggle={() => toggleSection('price')}
              >
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">
                      Min Price / Preço Mínimo
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      value={filters.min_price || ''}
                      onChange={(e) => handleFilterChange('min_price', e.target.value ? parseFloat(e.target.value) : undefined)}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">
                      Max Price / Preço Máximo
                    </label>
                    <input
                      type="number"
                      placeholder="1000"
                      value={filters.max_price || ''}
                      onChange={(e) => handleFilterChange('max_price', e.target.value ? parseFloat(e.target.value) : undefined)}
                      className="input"
                    />
                  </div>
                </div>
              </FilterSection>

              {/* Brand Filter / Filtro de Marca */}
              <FilterSection
                title="Brand / Marca"
                isExpanded={expandedSections.brand}
                onToggle={() => toggleSection('brand')}
              >
                <div>
                  <input
                    type="text"
                    placeholder="Search brands... / Buscar marcas..."
                    value={filters.brand || ''}
                    onChange={(e) => handleFilterChange('brand', e.target.value || undefined)}
                    className="input"
                  />
                </div>
              </FilterSection>

              {/* Color Filter / Filtro de Cor */}
              <FilterSection
                title="Color / Cor"
                isExpanded={expandedSections.color}
                onToggle={() => toggleSection('color')}
              >
                <div>
                  <input
                    type="text"
                    placeholder="Search colors... / Buscar cores..."
                    value={filters.color || ''}
                    onChange={(e) => handleFilterChange('color', e.target.value || undefined)}
                    className="input"
                  />
                </div>
              </FilterSection>

              {/* Availability Filter / Filtro de Disponibilidade */}
              <FilterSection
                title="Availability / Disponibilidade"
                isExpanded={expandedSections.availability}
                onToggle={() => toggleSection('availability')}
              >
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.is_available === true}
                      onChange={(e) => handleFilterChange('is_available', e.target.checked ? true : undefined)}
                      className="mr-2 text-primary-600"
                    />
                    <span className="text-sm text-gray-700">Available / Disponível</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.is_featured === true}
                      onChange={(e) => handleFilterChange('is_featured', e.target.checked ? true : undefined)}
                      className="mr-2 text-primary-600"
                    />
                    <span className="text-sm text-gray-700">Featured / Em Destaque</span>
                  </label>
                </div>
              </FilterSection>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Filter Section Component / Componente de Seção de Filtro
interface FilterSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function FilterSection({ title, isExpanded, onToggle, children }: FilterSectionProps) {
  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left"
      >
        <h3 className="font-medium text-gray-900">{title}</h3>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-3">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
