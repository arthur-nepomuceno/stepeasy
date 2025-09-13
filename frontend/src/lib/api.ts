/**
 * API Client - StepEasy Frontend
 * Cliente de API - Frontend StepEasy
 * 
 * This file contains the API client for communicating with the backend.
 * Este arquivo contém o cliente de API para comunicação com o backend.
 */

import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  Product, 
  ProductListResponse, 
  ProductSearchResult, 
  ProductSelectionCreate,
  ProductAPIParams 
} from '@/types/product';

// API configuration / Configuração da API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const API_VERSION = 'v1';

// Create axios instance / Criar instância do axios
const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api/${API_VERSION}`,
  timeout: 30000, // 30 seconds / 30 segundos
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor / Interceptador de requisição
apiClient.interceptors.request.use(
  (config) => {
    // Add request timestamp / Adicionar timestamp da requisição
    config.metadata = { startTime: new Date() };
    
    // Log request in development / Logar requisição em desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    
    return config;
  },
  (error) => {
    console.error('Request error / Erro de requisição:', error);
    return Promise.reject(error);
  }
);

// Response interceptor / Interceptador de resposta
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Calculate request duration / Calcular duração da requisição
    const duration = new Date().getTime() - response.config.metadata?.startTime?.getTime();
    
    // Log response in development / Logar resposta em desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`);
    }
    
    return response;
  },
  (error) => {
    // Log error in development / Logar erro em desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url}`, error.response?.data);
    }
    
    // Handle common errors / Lidar com erros comuns
    if (error.response?.status === 401) {
      // Handle unauthorized / Lidar com não autorizado
      console.error('Unauthorized access / Acesso não autorizado');
    } else if (error.response?.status === 403) {
      // Handle forbidden / Lidar com proibido
      console.error('Forbidden access / Acesso proibido');
    } else if (error.response?.status === 404) {
      // Handle not found / Lidar com não encontrado
      console.error('Resource not found / Recurso não encontrado');
    } else if (error.response?.status >= 500) {
      // Handle server errors / Lidar com erros do servidor
      console.error('Server error / Erro do servidor');
    }
    
    return Promise.reject(error);
  }
);

// API service class / Classe de serviço da API
class APIService {
  // Products API / API de Produtos
  products = {
    // Get products with filters / Obter produtos com filtros
    getProducts: async (params: ProductAPIParams = {}): Promise<ProductListResponse> => {
      const response = await apiClient.get('/products', { params });
      return response.data;
    },

    // Search products / Buscar produtos
    searchProducts: async (query: string, params: ProductAPIParams = {}): Promise<ProductSearchResult> => {
      const response = await apiClient.get('/products/search', {
        params: { q: query, ...params }
      });
      return response.data;
    },

    // Get featured products / Obter produtos em destaque
    getFeaturedProducts: async (limit: number = 10): Promise<Product[]> => {
      const response = await apiClient.get('/products/featured', {
        params: { limit }
      });
      return response.data;
    },

    // Get product by ID / Obter produto por ID
    getProduct: async (id: number): Promise<Product> => {
      const response = await apiClient.get(`/products/${id}`);
      return response.data;
    },

    // Get product sizes / Obter tamanhos do produto
    getProductSizes: async (id: number): Promise<string[]> => {
      const response = await apiClient.get(`/products/${id}/sizes`);
      return response.data;
    },

    // Get categories / Obter categorias
    getCategories: async (): Promise<string[]> => {
      const response = await apiClient.get('/products/categories');
      return response.data;
    },

    // Get brands / Obter marcas
    getBrands: async (): Promise<string[]> => {
      const response = await apiClient.get('/products/brands');
      return response.data;
    },

    // Select product / Selecionar produto
    selectProduct: async (selection: ProductSelectionCreate) => {
      const response = await apiClient.post('/products/select', selection);
      return response.data;
    },

    // Sync external products / Sincronizar produtos externos
    syncExternalProducts: async () => {
      const response = await apiClient.get('/products/external/sync');
      return response.data;
    },
  };

  // Customers API / API de Clientes
  customers = {
    // Create customer session / Criar sessão de cliente
    createSession: async (data: any) => {
      const response = await apiClient.post('/customers/sessions', data);
      return response.data;
    },

    // Get customer session / Obter sessão de cliente
    getSession: async (sessionId: string) => {
      const response = await apiClient.get(`/customers/sessions/${sessionId}`);
      return response.data;
    },

    // Update customer session / Atualizar sessão de cliente
    updateSession: async (sessionId: string, data: any) => {
      const response = await apiClient.put(`/customers/sessions/${sessionId}`, data);
      return response.data;
    },

    // End customer session / Encerrar sessão de cliente
    endSession: async (sessionId: string) => {
      const response = await apiClient.delete(`/customers/sessions/${sessionId}`);
      return response.data;
    },
  };

  // Terminals API / API de Terminais
  terminals = {
    // Get terminal info / Obter informações do terminal
    getInfo: async (terminalId: string) => {
      const response = await apiClient.get(`/terminals/${terminalId}`);
      return response.data;
    },

    // Update terminal status / Atualizar status do terminal
    updateStatus: async (terminalId: string, status: string) => {
      const response = await apiClient.put(`/terminals/${terminalId}/status`, { status });
      return response.data;
    },

    // Get terminal sessions / Obter sessões do terminal
    getSessions: async (terminalId: string) => {
      const response = await apiClient.get(`/terminals/${terminalId}/sessions`);
      return response.data;
    },
  };

  // Notifications API / API de Notificações
  notifications = {
    // Get pending notifications / Obter notificações pendentes
    getPending: async (limit: number = 50) => {
      const response = await apiClient.get('/notifications/pending', {
        params: { limit }
      });
      return response.data;
    },

    // Mark notification as read / Marcar notificação como lida
    markAsRead: async (notificationId: string, staffMember?: string) => {
      const response = await apiClient.put(`/notifications/${notificationId}/read`, {
        staff_member: staffMember
      });
      return response.data;
    },

    // Complete notification / Concluir notificação
    complete: async (notificationId: string, notes?: string) => {
      const response = await apiClient.put(`/notifications/${notificationId}/complete`, {
        staff_notes: notes
      });
      return response.data;
    },

    // Get notification stats / Obter estatísticas de notificações
    getStats: async () => {
      const response = await apiClient.get('/notifications/stats');
      return response.data;
    },

    // Create assistance request / Criar solicitação de assistência
    createAssistanceRequest: async (data: any) => {
      const response = await apiClient.post('/notifications/assistance', data);
      return response.data;
    },
  };

  // Health check / Verificação de saúde
  health = {
    // Check API health / Verificar saúde da API
    check: async () => {
      const response = await apiClient.get('/health');
      return response.data;
    },
  };
}

// Create and export API instance / Criar e exportar instância da API
export const api = new APIService();

// Export types for use in components / Exportar tipos para uso em componentes
export type { Product, ProductListResponse, ProductSearchResult, ProductSelectionCreate, ProductAPIParams };

// Utility functions / Funções utilitárias
export const apiUtils = {
  // Handle API errors / Lidar com erros da API
  handleError: (error: any): string => {
    if (error.response?.data?.message) {
      return error.response.data.message;
    } else if (error.response?.data?.detail) {
      return error.response.data.detail;
    } else if (error.message) {
      return error.message;
    } else {
      return 'An unexpected error occurred / Um erro inesperado ocorreu';
    }
  },

  // Check if error is network error / Verificar se erro é de rede
  isNetworkError: (error: any): boolean => {
    return !error.response && error.request;
  },

  // Check if error is timeout / Verificar se erro é de timeout
  isTimeoutError: (error: any): boolean => {
    return error.code === 'ECONNABORTED';
  },

  // Get error status code / Obter código de status do erro
  getErrorStatus: (error: any): number | null => {
    return error.response?.status || null;
  },

  // Format error message / Formatar mensagem de erro
  formatErrorMessage: (error: any): string => {
    const status = apiUtils.getErrorStatus(error);
    
    if (status === 400) {
      return 'Invalid request / Solicitação inválida';
    } else if (status === 401) {
      return 'Unauthorized / Não autorizado';
    } else if (status === 403) {
      return 'Forbidden / Proibido';
    } else if (status === 404) {
      return 'Not found / Não encontrado';
    } else if (status === 429) {
      return 'Too many requests / Muitas solicitações';
    } else if (status >= 500) {
      return 'Server error / Erro do servidor';
    } else if (apiUtils.isNetworkError(error)) {
      return 'Network error / Erro de rede';
    } else if (apiUtils.isTimeoutError(error)) {
      return 'Request timeout / Timeout da solicitação';
    } else {
      return apiUtils.handleError(error);
    }
  },
};
