/**
 * App Theme - StepEasy Mobile
 * Tema do App - StepEasy Mobile
 * 
 * This file contains the theme configuration for the React Native app.
 * Este arquivo contém a configuração do tema para o app React Native.
 */

import {MD3LightTheme, MD3DarkTheme} from 'react-native-paper';

// Light theme / Tema claro
export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0ea5e9', // Sky blue / Azul céu
    primaryContainer: '#e0f2fe',
    secondary: '#64748b', // Slate
    secondaryContainer: '#f1f5f9',
    tertiary: '#7c3aed', // Violet
    tertiaryContainer: '#ede9fe',
    surface: '#ffffff',
    surfaceVariant: '#f8fafc',
    background: '#ffffff',
    error: '#ef4444',
    errorContainer: '#fef2f2',
    onPrimary: '#ffffff',
    onPrimaryContainer: '#0c4a6e',
    onSecondary: '#ffffff',
    onSecondaryContainer: '#334155',
    onTertiary: '#ffffff',
    onTertiaryContainer: '#4c1d95',
    onSurface: '#0f172a',
    onSurfaceVariant: '#475569',
    onBackground: '#0f172a',
    onError: '#ffffff',
    onErrorContainer: '#991b1b',
    outline: '#cbd5e1',
    outlineVariant: '#e2e8f0',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#1e293b',
    inverseOnSurface: '#f1f5f9',
    inversePrimary: '#7dd3fc',
    elevation: {
      level0: 'transparent',
      level1: '#f8fafc',
      level2: '#f1f5f9',
      level3: '#e2e8f0',
      level4: '#cbd5e1',
      level5: '#94a3b8',
    },
  },
  roundness: 12,
};

// Dark theme / Tema escuro
export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#7dd3fc', // Light sky blue / Azul céu claro
    primaryContainer: '#0c4a6e',
    secondary: '#94a3b8', // Light slate
    secondaryContainer: '#334155',
    tertiary: '#a78bfa', // Light violet
    tertiaryContainer: '#4c1d95',
    surface: '#1e293b',
    surfaceVariant: '#334155',
    background: '#0f172a',
    error: '#f87171',
    errorContainer: '#7f1d1d',
    onPrimary: '#0c4a6e',
    onPrimaryContainer: '#e0f2fe',
    onSecondary: '#334155',
    onSecondaryContainer: '#f1f5f9',
    onTertiary: '#4c1d95',
    onTertiaryContainer: '#ede9fe',
    onSurface: '#f1f5f9',
    onSurfaceVariant: '#cbd5e1',
    onBackground: '#f1f5f9',
    onError: '#7f1d1d',
    onErrorContainer: '#fef2f2',
    outline: '#475569',
    outlineVariant: '#334155',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#f1f5f9',
    inverseOnSurface: '#1e293b',
    inversePrimary: '#0ea5e9',
    elevation: {
      level0: 'transparent',
      level1: '#1e293b',
      level2: '#334155',
      level3: '#475569',
      level4: '#64748b',
      level5: '#94a3b8',
    },
  },
  roundness: 12,
};

// Default theme (light) / Tema padrão (claro)
export const theme = lightTheme;

// Typography / Tipografia
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  h6: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  body1: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
};

// Spacing / Espaçamento
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Border radius / Raio da borda
export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 50,
};
