/**
 * API Service - StepEasy Mobile App
 * Serviço de API - App Mobile StepEasy
 * 
 * This service handles API communication.
 * Este serviço gerencia comunicação com a API.
 */

import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;
import 'package:dio/dio.dart';

import '../config/app_config.dart';
import '../models/product.dart';
import '../models/cart.dart';
import '../models/user.dart';

class ApiService {
  // Singleton instance / Instância singleton
  static final ApiService _instance = ApiService._internal();
  static ApiService get instance => _instance;
  
  // Private constructor / Construtor privado
  ApiService._internal();
  
  // HTTP client / Cliente HTTP
  late Dio _dio;
  
  // Base URL / URL base
  String _baseUrl = 'http://localhost:8000/api/v1';
  
  // Timeout duration / Duração do timeout
  static const Duration _timeout = Duration(seconds: 30);

  /// Initialize the API service / Inicializar o serviço de API
  Future<void> initialize() async {
    try {
      // Create Dio instance / Criar instância do Dio
      _dio = Dio(BaseOptions(
        baseUrl: _baseUrl,
        connectTimeout: _timeout,
        receiveTimeout: _timeout,
        sendTimeout: _timeout,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      ));
      
      // Add interceptors / Adicionar interceptadores
      _dio.interceptors.add(LogInterceptor(
        requestBody: true,
        responseBody: true,
        logPrint: (object) => print('🌐 API: $object'),
      ));
      
      _dio.interceptors.add(InterceptorsWrapper(
        onRequest: (options, handler) {
          // Add any request headers / Adicionar cabeçalhos de requisição
          options.headers['User-Agent'] = 'StepEasy-Mobile/1.0.0';
          handler.next(options);
        },
        onResponse: (response, handler) {
          // Handle successful responses / Lidar com respostas bem-sucedidas
          handler.next(response);
        },
        onError: (error, handler) {
          // Handle errors / Lidar com erros
          print('❌ API Error: ${error.message}');
          handler.next(error);
        },
      ));
      
      print('✅ API service initialized successfully / Serviço de API inicializado com sucesso');
    } catch (e) {
      print('❌ Error initializing API service / Erro ao inicializar serviço de API: $e');
      rethrow;
    }
  }

  /// Set base URL / Definir URL base
  void setBaseUrl(String url) {
    _baseUrl = url;
    _dio.options.baseUrl = url;
  }

  // Product API methods / Métodos da API de produtos
  
  /// Get products / Obter produtos
  Future<List<Product>> getProducts({
    int page = 1,
    int perPage = 20,
    Map<String, dynamic>? filters,
  }) async {
    try {
      final response = await _dio.get('/products', queryParameters: {
        'page': page,
        'per_page': perPage,
        ...?filters,
      });
      
      if (response.statusCode == 200) {
        final data = response.data;
        if (data['products'] != null) {
          return (data['products'] as List)
              .map((json) => Product.fromJson(json))
              .toList();
        }
      }
      
      throw Exception('Failed to load products / Falha ao carregar produtos');
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  /// Search products / Buscar produtos
  Future<List<Product>> searchProducts(String query) async {
    try {
      final response = await _dio.get('/products/search', queryParameters: {
        'q': query,
      });
      
      if (response.statusCode == 200) {
        final data = response.data;
        if (data['products'] != null) {
          return (data['products'] as List)
              .map((json) => Product.fromJson(json))
              .toList();
        }
      }
      
      throw Exception('Failed to search products / Falha ao buscar produtos');
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  /// Get product by ID / Obter produto por ID
  Future<Product> getProduct(String id) async {
    try {
      final response = await _dio.get('/products/$id');
      
      if (response.statusCode == 200) {
        return Product.fromJson(response.data);
      }
      
      throw Exception('Failed to load product / Falha ao carregar produto');
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  /// Get featured products / Obter produtos em destaque
  Future<List<Product>> getFeaturedProducts({int limit = 10}) async {
    try {
      final response = await _dio.get('/products/featured', queryParameters: {
        'limit': limit,
      });
      
      if (response.statusCode == 200) {
        return (response.data as List)
            .map((json) => Product.fromJson(json))
            .toList();
      }
      
      throw Exception('Failed to load featured products / Falha ao carregar produtos em destaque');
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  /// Get product categories / Obter categorias de produtos
  Future<List<String>> getCategories() async {
    try {
      final response = await _dio.get('/products/categories');
      
      if (response.statusCode == 200) {
        return List<String>.from(response.data);
      }
      
      throw Exception('Failed to load categories / Falha ao carregar categorias');
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  /// Get product brands / Obter marcas de produtos
  Future<List<String>> getBrands() async {
    try {
      final response = await _dio.get('/products/brands');
      
      if (response.statusCode == 200) {
        return List<String>.from(response.data);
      }
      
      throw Exception('Failed to load brands / Falha ao carregar marcas');
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  // Cart API methods / Métodos da API do carrinho
  
  /// Select product / Selecionar produto
  Future<void> selectProduct({
    required String productId,
    required String size,
    required String customerSessionId,
    int quantity = 1,
  }) async {
    try {
      final response = await _dio.post('/products/select', data: {
        'product_id': int.parse(productId),
        'customer_session_id': customerSessionId,
        'selected_size': size,
        'quantity': quantity,
      });
      
      if (response.statusCode != 200 && response.statusCode != 201) {
        throw Exception('Failed to select product / Falha ao selecionar produto');
      }
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  // Customer API methods / Métodos da API de cliente
  
  /// Create customer session / Criar sessão de cliente
  Future<String> createCustomerSession({
    required String deviceType,
    String? terminalId,
  }) async {
    try {
      final response = await _dio.post('/customers/sessions', data: {
        'device_type': deviceType,
        'terminal_id': terminalId,
        'preferred_language': 'pt',
      });
      
      if (response.statusCode == 200 || response.statusCode == 201) {
        return response.data['session_id'] ?? response.data['id'];
      }
      
      throw Exception('Failed to create customer session / Falha ao criar sessão de cliente');
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  /// Update customer session / Atualizar sessão de cliente
  Future<void> updateCustomerSession(String sessionId, Map<String, dynamic> data) async {
    try {
      final response = await _dio.put('/customers/sessions/$sessionId', data: data);
      
      if (response.statusCode != 200) {
        throw Exception('Failed to update customer session / Falha ao atualizar sessão de cliente');
      }
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  // Notification API methods / Métodos da API de notificações
  
  /// Request assistance / Solicitar assistência
  Future<void> requestAssistance({
    required String customerSessionId,
    required List<CartItem> selectedProducts,
  }) async {
    try {
      final response = await _dio.post('/notifications/assistance', data: {
        'customer_session_id': customerSessionId,
        'selected_products': selectedProducts.map((item) => {
          'product_id': item.product.id,
          'size': item.size,
          'quantity': item.quantity,
        }).toList(),
      });
      
      if (response.statusCode != 200 && response.statusCode != 201) {
        throw Exception('Failed to request assistance / Falha ao solicitar assistência');
      }
    } on DioException catch (e) {
      throw _handleDioError(e);
    } catch (e) {
      throw Exception('Unexpected error / Erro inesperado: $e');
    }
  }

  // Health check / Verificação de saúde
  
  /// Check API health / Verificar saúde da API
  Future<bool> checkHealth() async {
    try {
      final response = await _dio.get('/health');
      return response.statusCode == 200;
    } catch (e) {
      return false;
    }
  }

  // Error handling / Tratamento de erros
  
  /// Handle Dio errors / Lidar com erros do Dio
  Exception _handleDioError(DioException error) {
    switch (error.type) {
      case DioExceptionType.connectionTimeout:
        return Exception('Connection timeout / Timeout de conexão');
      case DioExceptionType.sendTimeout:
        return Exception('Send timeout / Timeout de envio');
      case DioExceptionType.receiveTimeout:
        return Exception('Receive timeout / Timeout de recebimento');
      case DioExceptionType.badResponse:
        final statusCode = error.response?.statusCode;
        final message = error.response?.data?['message'] ?? 
                       error.response?.data?['detail'] ?? 
                       'Server error / Erro do servidor';
        return Exception('HTTP $statusCode: $message');
      case DioExceptionType.cancel:
        return Exception('Request cancelled / Requisição cancelada');
      case DioExceptionType.connectionError:
        return Exception('Connection error / Erro de conexão');
      case DioExceptionType.badCertificate:
        return Exception('Bad certificate / Certificado inválido');
      case DioExceptionType.unknown:
        if (error.error is SocketException) {
          return Exception('No internet connection / Sem conexão com a internet');
        }
        return Exception('Unknown error / Erro desconhecido: ${error.message}');
    }
  }
}
