/**
 * Empty State Component - StepEasy Frontend
 * Componente de Estado Vazio - Frontend StepEasy
 * 
 * This component displays an empty state with optional action button.
 * Este componente exibe um estado vazio com botão de ação opcional.
 */

'use client';

import { motion } from 'framer-motion';
import { Search, Filter, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({ 
  title, 
  description, 
  icon, 
  action, 
  className = '' 
}: EmptyStateProps) {
  // Default icon / Ícone padrão
  const defaultIcon = icon || <Search className="w-16 h-16 text-gray-300" />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}
    >
      {/* Icon / Ícone */}
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        {defaultIcon}
      </motion.div>

      {/* Title / Título */}
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-lg font-semibold text-gray-900 mb-2 text-center"
      >
        {title}
      </motion.h3>

      {/* Description / Descrição */}
      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 text-center max-w-md mb-6"
        >
          {description}
        </motion.p>
      )}

      {/* Action Button / Botão de Ação */}
      {action && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          onClick={action.onClick}
          className="btn btn-primary"
        >
          {action.label}
        </motion.button>
      )}
    </motion.div>
  );
}
