/**
 * Search Screen - StepEasy Mobile
 * Tela de Busca - StepEasy Mobile
 * 
 * This screen allows users to search for products.
 * Esta tela permite aos usuários buscar produtos.
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useAppStore} from '../store/AppStore';
import {theme, typography, spacing} from '../theme/AppTheme';

export const SearchScreen: React.FC = () => {
  const {language} = useAppStore();
  const isPortuguese = language === 'pt';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isPortuguese ? 'Buscar Produtos' : 'Search Products'}
      </Text>
      <Text style={styles.subtitle}>
        {isPortuguese
          ? 'Em desenvolvimento...'
          : 'Under development...'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    padding: spacing.lg,
  },
  title: {
    ...typography.h3,
    color: theme.colors.onSurface,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    ...typography.body1,
    color: theme.colors.onSurfaceVariant,
    textAlign: 'center',
  },
});
