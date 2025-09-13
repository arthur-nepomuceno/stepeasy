/**
 * Splash Screen - StepEasy Mobile App
 * Tela de Splash - App Mobile StepEasy
 * 
 * This screen is shown when the app is starting up.
 * Esta tela é exibida quando o app está iniciando.
 */

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:lottie/lottie.dart';

import '../../core/router/app_router.dart';
import '../../core/providers/app_providers.dart';

class SplashScreen extends ConsumerStatefulWidget {
  const SplashScreen({super.key});

  @override
  ConsumerState<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends ConsumerState<SplashScreen>
    with TickerProviderStateMixin {
  late AnimationController _logoController;
  late AnimationController _textController;
  late Animation<double> _logoAnimation;
  late Animation<double> _textAnimation;

  @override
  void initState() {
    super.initState();
    
    // Initialize animations / Inicializar animações
    _logoController = AnimationController(
      duration: const Duration(milliseconds: 1500),
      vsync: this,
    );
    
    _textController = AnimationController(
      duration: const Duration(milliseconds: 1000),
      vsync: this,
    );
    
    // Create animations / Criar animações
    _logoAnimation = Tween<double>(
      begin: 0.0,
      end: 1.0,
    ).animate(CurvedAnimation(
      parent: _logoController,
      curve: Curves.elasticOut,
    ));
    
    _textAnimation = Tween<double>(
      begin: 0.0,
      end: 1.0,
    ).animate(CurvedAnimation(
      parent: _textController,
      curve: Curves.easeInOut,
    ));
    
    // Start animations / Iniciar animações
    _startAnimations();
  }

  @override
  void dispose() {
    _logoController.dispose();
    _textController.dispose();
    super.dispose();
  }

  /// Start the splash screen animations / Iniciar as animações da tela de splash
  void _startAnimations() async {
    // Start logo animation / Iniciar animação do logo
    _logoController.forward();
    
    // Wait a bit then start text animation / Aguardar um pouco e iniciar animação do texto
    await Future.delayed(const Duration(milliseconds: 500));
    _textController.forward();
    
    // Wait for animations to complete then navigate / Aguardar animações completarem e navegar
    await Future.delayed(const Duration(milliseconds: 2000));
    _navigateToNextScreen();
  }

  /// Navigate to the next screen based on app state / Navegar para a próxima tela baseado no estado do app
  void _navigateToNextScreen() {
    if (mounted) {
      // Check if user is logged in or has completed onboarding /
      // Verificar se usuário está logado ou completou onboarding
      final appState = ref.read(appStateProvider);
      
      if (appState.isFirstLaunch) {
        // Navigate to onboarding / Navegar para onboarding
        AppNavigation.toHome(context);
      } else {
        // Navigate to home / Navegar para inicial
        AppNavigation.toHome(context);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Theme.of(context).colorScheme.primary,
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Theme.of(context).colorScheme.primary,
              Theme.of(context).colorScheme.primaryContainer,
            ],
          ),
        ),
        child: SafeArea(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              // Logo section / Seção do logo
              Expanded(
                flex: 3,
                child: Center(
                  child: AnimatedBuilder(
                    animation: _logoAnimation,
                    builder: (context, child) {
                      return Transform.scale(
                        scale: _logoAnimation.value,
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            // App logo / Logo do app
                            Container(
                              width: 120,
                              height: 120,
                              decoration: BoxDecoration(
                                color: Colors.white,
                                borderRadius: BorderRadius.circular(24),
                                boxShadow: [
                                  BoxShadow(
                                    color: Colors.black.withOpacity(0.2),
                                    blurRadius: 20,
                                    offset: const Offset(0, 10),
                                  ),
                                ],
                              ),
                              child: const Icon(
                                Icons.shopping_bag_outlined,
                                size: 60,
                                color: Color(0xFF0EA5E9),
                              ),
                            ),
                            
                            const SizedBox(height: 24),
                            
                            // App name / Nome do app
                            AnimatedBuilder(
                              animation: _textAnimation,
                              builder: (context, child) {
                                return Opacity(
                                  opacity: _textAnimation.value,
                                  child: const Text(
                                    'StepEasy',
                                    style: TextStyle(
                                      fontSize: 32,
                                      fontWeight: FontWeight.bold,
                                      color: Colors.white,
                                      fontFamily: 'Poppins',
                                    ),
                                  ),
                                );
                              },
                            ),
                          ],
                        ),
                      );
                    },
                  ),
                ),
              ),
              
              // Loading section / Seção de carregamento
              Expanded(
                flex: 1,
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    // Loading indicator / Indicador de carregamento
                    AnimatedBuilder(
                      animation: _textAnimation,
                      builder: (context, child) {
                        return Opacity(
                          opacity: _textAnimation.value,
                          child: const CircularProgressIndicator(
                            valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                            strokeWidth: 2,
                          ),
                        );
                      },
                    ),
                    
                    const SizedBox(height: 16),
                    
                    // Loading text / Texto de carregamento
                    AnimatedBuilder(
                      animation: _textAnimation,
                      builder: (context, child) {
                        return Opacity(
                          opacity: _textAnimation.value,
                          child: const Text(
                            'Loading... / Carregando...',
                            style: TextStyle(
                              fontSize: 16,
                              color: Colors.white70,
                              fontFamily: 'Inter',
                            ),
                          ),
                        );
                      },
                    ),
                  ],
                ),
              ),
              
              // Footer / Rodapé
              Padding(
                padding: const EdgeInsets.all(24),
                child: AnimatedBuilder(
                  animation: _textAnimation,
                  builder: (context, child) {
                    return Opacity(
                      opacity: _textAnimation.value,
                      child: const Text(
                        'Smart Shoe Store Terminal / Terminal Inteligente de Loja de Calçados',
                        textAlign: TextAlign.center,
                        style: TextStyle(
                          fontSize: 14,
                          color: Colors.white60,
                          fontFamily: 'Inter',
                        ),
                      ),
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
