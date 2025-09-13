/**
 * Header Component - StepEasy Frontend
 * Componente de Cabeçalho - Frontend StepEasy
 * 
 * This component displays the main header with selected products and assistance request.
 * Este componente exibe o cabeçalho principal com produtos selecionados e solicitação de assistência.
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  User, 
  Bell, 
  X, 
  Trash2,
  UserCheck,
  Clock
} from 'lucide-react';
import { Product } from '@/types/product';

interface HeaderProps {
  selectedProducts: Product[];
  onAssistanceRequest: () => void;
  onProductRemove: (productId: number) => void;
}

export function Header({ selectedProducts, onAssistanceRequest, onProductRemove }: HeaderProps) {
  const [showCart, setShowCart] = useState(false);

  // Calculate total items / Calcular total de itens
  const totalItems = selectedProducts.length;

  // Calculate total price / Calcular preço total
  const totalPrice = selectedProducts.reduce((sum, product) => sum + product.price, 0);

  return (
    <header className="terminal-header">
      <div className="container-terminal">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title / Logo e Título */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SE</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">StepEasy</h1>
                <p className="text-xs text-gray-500">Smart Terminal / Terminal Inteligente</p>
              </div>
            </div>
          </div>

          {/* Center Info / Informações Centrais */}
          <div className="flex items-center space-x-6">
            {/* Store Info / Informações da Loja */}
            <div className="text-center">
              <p className="text-sm font-medium text-gray-900">Welcome / Bem-vindo</p>
              <p className="text-xs text-gray-500">Browse and select products / Navegue e selecione produtos</p>
            </div>
          </div>

          {/* Right Actions / Ações à Direita */}
          <div className="flex items-center space-x-4">
            {/* Cart Button / Botão do Carrinho */}
            <div className="relative">
              <button
                onClick={() => setShowCart(!showCart)}
                className="relative btn btn-outline btn-sm"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Cart Dropdown / Dropdown do Carrinho */}
              <AnimatePresence>
                {showCart && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-strong border border-gray-200 z-50"
                  >
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">
                          Selected Products / Produtos Selecionados
                        </h3>
                        <button
                          onClick={() => setShowCart(false)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {selectedProducts.length === 0 ? (
                        <div className="text-center py-8">
                          <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                          <p className="text-gray-500 text-sm">
                            No products selected / Nenhum produto selecionado
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {/* Selected Products List / Lista de Produtos Selecionados */}
                          <div className="max-h-64 overflow-y-auto space-y-2">
                            {selectedProducts.map((product) => (
                              <div
                                key={product.id}
                                className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg"
                              >
                                <img
                                  src={product.thumbnail_url || product.image_url || '/placeholder-shoe.jpg'}
                                  alt={product.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900 truncate">
                                    {product.name}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Size / Tamanho: {product.selectedSize}
                                  </p>
                                  <p className="text-sm font-semibold text-primary-600">
                                    ${product.price.toFixed(2)}
                                  </p>
                                </div>
                                <button
                                  onClick={() => onProductRemove(product.id)}
                                  className="text-gray-400 hover:text-red-600"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>

                          {/* Total / Total */}
                          <div className="border-t border-gray-200 pt-3">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-semibold text-gray-900">
                                Total / Total:
                              </span>
                              <span className="font-bold text-lg text-primary-600">
                                ${totalPrice.toFixed(2)}
                              </span>
                            </div>

                            {/* Request Assistance Button / Botão de Solicitar Assistência */}
                            <button
                              onClick={() => {
                                onAssistanceRequest();
                                setShowCart(false);
                              }}
                              className="w-full btn btn-primary btn-lg"
                            >
                              <UserCheck className="w-5 h-5 mr-2" />
                              Request Assistance / Solicitar Assistência
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Assistance Button / Botão de Assistência Rápida */}
            {selectedProducts.length > 0 && (
              <button
                onClick={onAssistanceRequest}
                className="btn btn-primary btn-sm"
              >
                <UserCheck className="w-4 h-4 mr-2" />
                Help / Ajuda
              </button>
            )}

            {/* Status Indicator / Indicador de Status */}
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
              <span>Online / Online</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
