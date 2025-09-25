/**
 * App Navigator - StepEasy Mobile
 * Navegador do App - StepEasy Mobile
 * 
 * This file contains the main navigation structure for the React Native app.
 * Este arquivo contém a estrutura principal de navegação para o app React Native.
 */

import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {useAppStore} from '../store/AppStore';
import {theme} from '../theme/AppTheme';

// Screens / Telas
import {HomeScreen} from '../screens/HomeScreen';
import {CatalogScreen} from '../screens/CatalogScreen';
import {ProductDetailScreen} from '../screens/ProductDetailScreen';
import {CartScreen} from '../screens/CartScreen';
import {AssistanceScreen} from '../screens/AssistanceScreen';
import {SettingsScreen} from '../screens/SettingsScreen';
import {SearchScreen} from '../screens/SearchScreen';

// Types / Tipos
export type RootStackParamList = {
  MainTabs: undefined;
  ProductDetail: {productId: number};
  Search: undefined;
  Assistance: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Catalog: undefined;
  Cart: undefined;
  Settings: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Main Tab Navigator / Navegador de Abas Principal
function MainTabNavigator() {
  const {language} = useAppStore();

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              break;
            case 'Catalog':
              iconName = 'category';
              break;
            case 'Cart':
              iconName = 'shopping-cart';
              break;
            case 'Settings':
              iconName = 'settings';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.outline,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.onPrimary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: language === 'pt' ? 'Início' : 'Home',
        }}
      />
      <Tab.Screen
        name="Catalog"
        component={CatalogScreen}
        options={{
          title: language === 'pt' ? 'Catálogo' : 'Catalog',
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: language === 'pt' ? 'Carrinho' : 'Cart',
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: language === 'pt' ? 'Configurações' : 'Settings',
        }}
      />
    </Tab.Navigator>
  );
}

// Main App Navigator / Navegador Principal do App
export function AppNavigator() {
  const {language} = useAppStore();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.onPrimary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        cardStyle: {
          backgroundColor: theme.colors.background,
        },
      }}>
      <Stack.Screen
        name="MainTabs"
        component={MainTabNavigator}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{
          title: language === 'pt' ? 'Detalhes do Produto' : 'Product Details',
        }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{
          title: language === 'pt' ? 'Buscar' : 'Search',
        }}
      />
      <Stack.Screen
        name="Assistance"
        component={AssistanceScreen}
        options={{
          title: language === 'pt' ? 'Assistência' : 'Assistance',
        }}
      />
    </Stack.Navigator>
  );
}
