/**
 * Home Screen - StepEasy Mobile
 * Tela Inicial - StepEasy Mobile
 * 
 * This is the main home screen of the app.
 * Esta é a tela inicial principal do app.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useAppStore} from '../store/AppStore';
import {theme, typography, spacing} from '../theme/AppTheme';

const {width} = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  const {language, selectedProducts, featuredProducts} = useAppStore();

  const isPortuguese = language === 'pt';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Section / Seção de Boas-vindas */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>
          {isPortuguese ? 'Bem-vindo ao StepEasy!' : 'Welcome to StepEasy!'}
        </Text>
        <Text style={styles.welcomeSubtitle}>
          {isPortuguese
            ? 'Sistema inteligente de terminais para lojas de calçados'
            : 'Smart terminal system for shoe stores'}
        </Text>
      </View>

      {/* Quick Actions / Ações Rápidas */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>
          {isPortuguese ? 'Ações Rápidas' : 'Quick Actions'}
        </Text>
        
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity style={styles.quickActionCard}>
            <Icon name="search" size={32} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>
              {isPortuguese ? 'Buscar' : 'Search'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickActionCard}>
            <Icon name="category" size={32} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>
              {isPortuguese ? 'Catálogo' : 'Catalog'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickActionCard}>
            <Icon name="qr-code-scanner" size={32} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>
              {isPortuguese ? 'QR Code' : 'QR Code'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickActionCard}>
            <Icon name="support-agent" size={32} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>
              {isPortuguese ? 'Ajuda' : 'Help'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Selected Products Summary / Resumo de Produtos Selecionados */}
      {selectedProducts.length > 0 && (
        <View style={styles.selectedProductsSection}>
          <Text style={styles.sectionTitle}>
            {isPortuguese ? 'Produtos Selecionados' : 'Selected Products'}
          </Text>
          <View style={styles.selectedProductsCard}>
            <Icon name="shopping-cart" size={24} color={theme.colors.primary} />
            <Text style={styles.selectedProductsText}>
              {selectedProducts.length}{' '}
              {isPortuguese ? 'produto(s) selecionado(s)' : 'product(s) selected'}
            </Text>
          </View>
        </View>
      )}

      {/* Featured Products / Produtos em Destaque */}
      <View style={styles.featuredSection}>
        <Text style={styles.sectionTitle}>
          {isPortuguese ? 'Produtos em Destaque' : 'Featured Products'}
        </Text>
        
        {featuredProducts.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredProducts.map((product) => (
              <TouchableOpacity key={product.id} style={styles.featuredProductCard}>
                <View style={styles.featuredProductImage}>
                  <Icon name="image" size={40} color={theme.colors.onSurfaceVariant} />
                </View>
                <Text style={styles.featuredProductName} numberOfLines={2}>
                  {product.name}
                </Text>
                <Text style={styles.featuredProductPrice}>
                  ${product.price.toFixed(2)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.emptyState}>
            <Icon name="inventory" size={48} color={theme.colors.onSurfaceVariant} />
            <Text style={styles.emptyStateText}>
              {isPortuguese
                ? 'Nenhum produto em destaque disponível'
                : 'No featured products available'}
            </Text>
          </View>
        )}
      </View>

      {/* Store Information / Informações da Loja */}
      <View style={styles.storeInfoSection}>
        <Text style={styles.sectionTitle}>
          {isPortuguese ? 'Informações da Loja' : 'Store Information'}
        </Text>
        <View style={styles.storeInfoCard}>
          <Icon name="store" size={24} color={theme.colors.primary} />
          <View style={styles.storeInfoContent}>
            <Text style={styles.storeName}>StepEasy Store</Text>
            <Text style={styles.storeDescription}>
              {isPortuguese
                ? 'Sistema inteligente de terminais para uma experiência de compra única'
                : 'Smart terminal system for a unique shopping experience'}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  welcomeSection: {
    padding: spacing.lg,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
  },
  welcomeTitle: {
    ...typography.h2,
    color: theme.colors.onPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  welcomeSubtitle: {
    ...typography.body1,
    color: theme.colors.onPrimary,
    textAlign: 'center',
    opacity: 0.9,
  },
  quickActionsSection: {
    padding: spacing.lg,
  },
  sectionTitle: {
    ...typography.h4,
    color: theme.colors.onSurface,
    marginBottom: spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.outline,
  },
  quickActionText: {
    ...typography.body2,
    color: theme.colors.onSurface,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  selectedProductsSection: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  selectedProductsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryContainer,
    borderRadius: 12,
    padding: spacing.md,
  },
  selectedProductsText: {
    ...typography.body1,
    color: theme.colors.onPrimaryContainer,
    marginLeft: spacing.sm,
  },
  featuredSection: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  featuredProductCard: {
    width: 150,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.outline,
  },
  featuredProductImage: {
    height: 100,
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  featuredProductName: {
    ...typography.body2,
    color: theme.colors.onSurface,
    marginBottom: spacing.xs,
  },
  featuredProductPrice: {
    ...typography.h6,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyStateText: {
    ...typography.body1,
    color: theme.colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  storeInfoSection: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  storeInfoCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.outline,
  },
  storeInfoContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  storeName: {
    ...typography.h5,
    color: theme.colors.onSurface,
    marginBottom: spacing.xs,
  },
  storeDescription: {
    ...typography.body2,
    color: theme.colors.onSurfaceVariant,
  },
});
