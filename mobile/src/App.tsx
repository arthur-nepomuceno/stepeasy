/**
 * Main App Component - StepEasy Mobile
 * Componente Principal do App - StepEasy Mobile
 * 
 * This is the main component that renders the entire application.
 * Este é o componente principal que renderiza toda a aplicação.
 */

import React, {useEffect} from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {PaperProvider} from 'react-native-paper';
import {QueryClient, QueryClientProvider} from 'react-query';
import Toast from 'react-native-toast-message';
import FlashMessage from 'react-native-flash-message';

import {AppNavigator} from './navigation/AppNavigator';
import {theme} from './theme/AppTheme';
import {useAppStore} from './store/AppStore';
import {SplashScreen} from './screens/SplashScreen';

// Create React Query client / Criar cliente React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes / 5 minutos
      cacheTime: 10 * 60 * 1000, // 10 minutes / 10 minutos
    },
  },
});

export default function App(): React.JSX.Element {
  const {isLoading, initializeApp} = useAppStore();

  useEffect(() => {
    // Initialize app / Inicializar app
    initializeApp();
  }, [initializeApp]);

  // Show splash screen while loading / Mostrar tela de splash enquanto carrega
  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <StatusBar
            barStyle="dark-content"
            backgroundColor={theme.colors.primary}
          />
          <AppNavigator />
          <Toast />
          <FlashMessage position="top" />
        </NavigationContainer>
      </PaperProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
