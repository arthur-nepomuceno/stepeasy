/**
 * Loading Spinner Component - StepEasy Frontend
 * Componente de Spinner de Carregamento - Frontend StepEasy
 * 
 * This component displays a loading spinner with different sizes.
 * Este componente exibe um spinner de carregamento com diferentes tamanhos.
 */

'use client';

import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  text?: string;
}

export function LoadingSpinner({ 
  size = 'md', 
  className = '', 
  text 
}: LoadingSpinnerProps) {
  // Size classes / Classes de tamanho
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Spinner / Spinner */}
      <motion.div
        className={`spinner ${sizeClasses[size]}`}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Loading text / Texto de carregamento */}
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-3 text-sm text-gray-600"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}
