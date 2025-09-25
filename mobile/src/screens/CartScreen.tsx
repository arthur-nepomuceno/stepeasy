/**
 * Cart Screen - StepEasy Mobile
 * Tela do Carrinho - StepEasy Mobile
 * 
 * This screen displays the shopping cart.
 * Esta tela exibe o carrinho de compras.
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useAppStore} from '../store/AppStore';
import {theme, typography, spacing} from '../theme/AppTheme';

export const CartScreen: React.FC = () => {
  const {language} = useAppStore();
  const isPortuguese = language === 'pt';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isPortuguese ? 'Carrinho de Compras' : 'Shopping Cart'}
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
