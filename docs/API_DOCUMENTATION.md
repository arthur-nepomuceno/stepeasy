# StepEasy API Documentation / Documentação da API StepEasy

## Overview / Visão Geral

The StepEasy API provides endpoints for managing products, customers, terminals, and notifications in a smart shoe store terminal system.

A API StepEasy fornece endpoints para gerenciar produtos, clientes, terminais e notificações em um sistema inteligente de terminais para lojas de calçados.

## Base URL / URL Base

```
http://localhost:8000/api/v1
```

## Authentication / Autenticação

Currently, the API does not require authentication for basic operations. In production, implement proper authentication mechanisms.

Atualmente, a API não requer autenticação para operações básicas. Em produção, implemente mecanismos de autenticação adequados.

## Endpoints / Endpoints

### Products / Produtos

#### Get Products / Obter Produtos

```http
GET /products
```

**Parameters / Parâmetros:**
- `page` (optional): Page number / Número da página (default: 1)
- `per_page` (optional): Items per page / Itens por página (default: 20)
- `category` (optional): Product category / Categoria do produto
- `gender` (optional): Product gender / Gênero do produto
- `brand` (optional): Product brand / Marca do produto
- `color` (optional): Product color / Cor do produto
- `min_price` (optional): Minimum price / Preço mínimo
- `max_price` (optional): Maximum price / Preço máximo
- `is_available` (optional): Filter by availability / Filtrar por disponibilidade
- `is_featured` (optional): Filter featured products / Filtrar produtos em destaque
- `size` (optional): Filter by size / Filtrar por tamanho
- `search` (optional): Search query / Consulta de busca

**Response / Resposta:**
```json
{
  "products": [
    {
      "id": 1,
      "name": "Running Sneakers",
      "brand": "Nike",
      "model": "Air Max",
      "description": "Comfortable running shoes",
      "category": "sneakers",
      "gender": "unisex",
      "color": "White",
      "material": "Mesh",
      "price": 120.00,
      "original_price": 150.00,
      "image_url": "https://example.com/image.jpg",
      "thumbnail_url": "https://example.com/thumb.jpg",
      "additional_images": ["https://example.com/image2.jpg"],
      "is_available": true,
      "is_featured": false,
      "external_id": "ext_123",
      "external_sku": "NIKE-AM-001",
      "sizes": [
        {
          "id": 1,
          "product_id": 1,
          "size": "42",
          "size_type": "numeric",
          "is_available": true,
          "stock_quantity": 10,
          "external_size_id": "size_42",
          "created_at": "2024-01-01T00:00:00Z",
          "updated_at": "2024-01-01T00:00:00Z"
        }
      ],
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 100,
  "page": 1,
  "per_page": 20,
  "total_pages": 5
}
```

#### Search Products / Buscar Produtos

```http
GET /products/search
```

**Parameters / Parâmetros:**
- `q` (required): Search query / Consulta de busca
- `page` (optional): Page number / Número da página
- `per_page` (optional): Items per page / Itens por página
- `category` (optional): Filter by category / Filtrar por categoria
- `gender` (optional): Filter by gender / Filtrar por gênero

**Response / Resposta:**
```json
{
  "products": [...],
  "total_results": 25,
  "search_query": "running shoes",
  "filters_applied": {
    "category": "sneakers",
    "gender": "unisex"
  }
}
```

#### Get Featured Products / Obter Produtos em Destaque

```http
GET /products/featured
```

**Parameters / Parâmetros:**
- `limit` (optional): Number of featured products / Número de produtos em destaque (default: 10)

**Response / Resposta:**
```json
[
  {
    "id": 1,
    "name": "Featured Sneakers",
    "brand": "Adidas",
    "model": "Ultraboost",
    "price": 180.00,
    "is_featured": true,
    "image_url": "https://example.com/featured.jpg",
    "sizes": [...]
  }
]
```

#### Get Product by ID / Obter Produto por ID

```http
GET /products/{product_id}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "name": "Running Sneakers",
  "brand": "Nike",
  "model": "Air Max",
  "description": "Comfortable running shoes",
  "category": "sneakers",
  "gender": "unisex",
  "color": "White",
  "material": "Mesh",
  "price": 120.00,
  "original_price": 150.00,
  "image_url": "https://example.com/image.jpg",
  "thumbnail_url": "https://example.com/thumb.jpg",
  "additional_images": ["https://example.com/image2.jpg"],
  "is_available": true,
  "is_featured": false,
  "external_id": "ext_123",
  "external_sku": "NIKE-AM-001",
  "sizes": [...],
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

#### Get Product Sizes / Obter Tamanhos do Produto

```http
GET /products/{product_id}/sizes
```

**Response / Resposta:**
```json
["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"]
```

#### Select Product / Selecionar Produto

```http
POST /products/select
```

**Request Body / Corpo da Requisição:**
```json
{
  "product_id": 1,
  "customer_session_id": "session_123",
  "selected_size": "42",
  "quantity": 1
}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "product_id": 1,
  "customer_session_id": "session_123",
  "selected_size": "42",
  "quantity": 1,
  "status": "selected",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

#### Get Categories / Obter Categorias

```http
GET /products/categories
```

**Response / Resposta:**
```json
["sneakers", "boots", "sandals", "heels", "flats", "athletic", "casual", "formal", "kids"]
```

#### Get Brands / Obter Marcas

```http
GET /products/brands
```

**Response / Resposta:**
```json
["Nike", "Adidas", "Puma", "Reebok", "New Balance"]
```

#### Sync External Products / Sincronizar Produtos Externos

```http
GET /products/external/sync
```

**Response / Resposta:**
```json
{
  "success": true,
  "message": "Products synced successfully / Produtos sincronizados com sucesso",
  "synced": 150,
  "errors": 0
}
```

### Customers / Clientes

#### Create Customer Session / Criar Sessão de Cliente

```http
POST /customers/sessions
```

**Request Body / Corpo da Requisição:**
```json
{
  "device_type": "mobile",
  "terminal_id": "terminal_001",
  "preferred_language": "pt",
  "preferred_size_system": "br"
}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "session_id": "session_123",
  "device_type": "mobile",
  "terminal_id": "terminal_001",
  "preferred_language": "pt",
  "preferred_size_system": "br",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z",
  "last_activity": "2024-01-01T00:00:00Z"
}
```

#### Get Customer Session / Obter Sessão de Cliente

```http
GET /customers/sessions/{session_id}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "session_id": "session_123",
  "device_type": "mobile",
  "terminal_id": "terminal_001",
  "preferred_language": "pt",
  "preferred_size_system": "br",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z",
  "last_activity": "2024-01-01T00:00:00Z"
}
```

#### Update Customer Session / Atualizar Sessão de Cliente

```http
PUT /customers/sessions/{session_id}
```

**Request Body / Corpo da Requisição:**
```json
{
  "preferred_language": "en",
  "preferred_size_system": "us"
}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "session_id": "session_123",
  "device_type": "mobile",
  "terminal_id": "terminal_001",
  "preferred_language": "en",
  "preferred_size_system": "us",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z",
  "last_activity": "2024-01-01T00:00:00Z"
}
```

#### End Customer Session / Encerrar Sessão de Cliente

```http
DELETE /customers/sessions/{session_id}
```

**Response / Resposta:**
```json
{
  "message": "Session ended successfully / Sessão encerrada com sucesso"
}
```

### Terminals / Terminais

#### Get Terminal Info / Obter Informações do Terminal

```http
GET /terminals/{terminal_id}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "terminal_id": "terminal_001",
  "name": "Terminal 1",
  "location": "Main Floor / Piso Principal",
  "device_type": "kiosk",
  "screen_size": "15inch",
  "orientation": "landscape",
  "ip_address": "192.168.1.100",
  "mac_address": "00:11:22:33:44:55",
  "is_online": true,
  "is_active": true,
  "last_heartbeat": "2024-01-01T00:00:00Z",
  "language": "pt",
  "timezone": "America/Sao_Paulo",
  "version": "1.0.0",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

#### Update Terminal Status / Atualizar Status do Terminal

```http
PUT /terminals/{terminal_id}/status
```

**Request Body / Corpo da Requisição:**
```json
{
  "status": "active"
}
```

**Response / Resposta:**
```json
{
  "message": "Terminal status updated successfully / Status do terminal atualizado com sucesso"
}
```

#### Get Terminal Sessions / Obter Sessões do Terminal

```http
GET /terminals/{terminal_id}/sessions
```

**Response / Resposta:**
```json
[
  {
    "id": 1,
    "terminal_id": 1,
    "session_id": "session_123",
    "customer_session_id": "customer_session_456",
    "status": "active",
    "total_interactions": 15,
    "total_products_viewed": 8,
    "total_products_selected": 2,
    "average_response_time": 250,
    "error_count": 0,
    "started_at": "2024-01-01T00:00:00Z",
    "ended_at": null,
    "last_activity": "2024-01-01T00:00:00Z"
  }
]
```

### Notifications / Notificações

#### Get Pending Notifications / Obter Notificações Pendentes

```http
GET /notifications/pending
```

**Parameters / Parâmetros:**
- `limit` (optional): Maximum number of notifications / Número máximo de notificações (default: 50)

**Response / Resposta:**
```json
[
  {
    "id": 1,
    "notification_id": "notif_123",
    "type": "product_request",
    "customer_session_id": "session_123",
    "terminal_id": "terminal_001",
    "product_id": 1,
    "title": "Product Request / Solicitação de Produto",
    "message": "Customer requested product 1, size 42, quantity 1",
    "priority": "normal",
    "data": {
      "product_id": 1,
      "size": "42",
      "quantity": 1,
      "customer_session_id": "session_123"
    },
    "action_required": true,
    "action_type": "bring_products",
    "status": "pending",
    "is_read": false,
    "is_acknowledged": false,
    "assigned_to": null,
    "assigned_at": null,
    "response_time": null,
    "completion_time": null,
    "staff_notes": null,
    "delivery_attempts": 0,
    "last_delivery_attempt": null,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z",
    "read_at": null,
    "completed_at": null,
    "expires_at": null,
    "is_expired": false
  }
]
```

#### Mark Notification as Read / Marcar Notificação como Lida

```http
PUT /notifications/{notification_id}/read
```

**Request Body / Corpo da Requisição:**
```json
{
  "staff_member": "John Doe"
}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "notification_id": "notif_123",
  "type": "product_request",
  "title": "Product Request / Solicitação de Produto",
  "message": "Customer requested product 1, size 42, quantity 1",
  "status": "pending",
  "is_read": true,
  "is_acknowledged": false,
  "assigned_to": "John Doe",
  "assigned_at": "2024-01-01T00:00:00Z",
  "read_at": "2024-01-01T00:00:00Z",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

#### Complete Notification / Concluir Notificação

```http
PUT /notifications/{notification_id}/complete
```

**Request Body / Corpo da Requisição:**
```json
{
  "staff_notes": "Products delivered to customer / Produtos entregues ao cliente"
}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "notification_id": "notif_123",
  "type": "product_request",
  "title": "Product Request / Solicitação de Produto",
  "message": "Customer requested product 1, size 42, quantity 1",
  "status": "completed",
  "is_read": true,
  "is_acknowledged": true,
  "assigned_to": "John Doe",
  "assigned_at": "2024-01-01T00:00:00Z",
  "response_time": 30,
  "completion_time": 120,
  "staff_notes": "Products delivered to customer / Produtos entregues ao cliente",
  "read_at": "2024-01-01T00:00:00Z",
  "completed_at": "2024-01-01T00:00:00Z",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

#### Get Notification Stats / Obter Estatísticas de Notificações

```http
GET /notifications/stats
```

**Response / Resposta:**
```json
{
  "pending_notifications": 5,
  "completed_notifications": 150,
  "average_response_time": 45.5,
  "average_completion_time": 180.2
}
```

#### Create Assistance Request / Criar Solicitação de Assistência

```http
POST /notifications/assistance
```

**Request Body / Corpo da Requisição:**
```json
{
  "customer_session_id": "session_123",
  "selected_products": [
    {
      "product_id": 1,
      "size": "42",
      "quantity": 1
    },
    {
      "product_id": 2,
      "size": "40",
      "quantity": 2
    }
  ]
}
```

**Response / Resposta:**
```json
{
  "id": 1,
  "notification_id": "notif_456",
  "type": "assistance_request",
  "customer_session_id": "session_123",
  "title": "Assistance Request / Solicitação de Assistência",
  "message": "Customer at session session_123 needs assistance",
  "priority": "high",
  "data": {
    "customer_session_id": "session_123",
    "selected_products": [
      {
        "product_id": 1,
        "size": "42",
        "quantity": 1
      },
      {
        "product_id": 2,
        "size": "40",
        "quantity": 2
      }
    ]
  },
  "action_required": true,
  "action_type": "customer_assistance",
  "status": "pending",
  "is_read": false,
  "is_acknowledged": false,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

### Health Check / Verificação de Saúde

#### Check API Health / Verificar Saúde da API

```http
GET /health
```

**Response / Resposta:**
```json
{
  "status": "healthy",
  "message": "StepEasy API is operational / API StepEasy está operacional"
}
```

## Error Responses / Respostas de Erro

All error responses follow this format:

Todas as respostas de erro seguem este formato:

```json
{
  "error": "Error message / Mensagem de erro",
  "status_code": 400,
  "message": "Detailed error description / Descrição detalhada do erro"
}
```

### Common HTTP Status Codes / Códigos de Status HTTP Comuns

- `200 OK`: Request successful / Requisição bem-sucedida
- `201 Created`: Resource created successfully / Recurso criado com sucesso
- `400 Bad Request`: Invalid request / Requisição inválida
- `401 Unauthorized`: Authentication required / Autenticação necessária
- `403 Forbidden`: Access denied / Acesso negado
- `404 Not Found`: Resource not found / Recurso não encontrado
- `422 Unprocessable Entity`: Validation error / Erro de validação
- `500 Internal Server Error`: Server error / Erro do servidor

## Rate Limiting / Limitação de Taxa

The API implements rate limiting to prevent abuse. Current limits:

A API implementa limitação de taxa para prevenir abuso. Limites atuais:

- 100 requests per minute per IP / 100 requisições por minuto por IP
- 1000 requests per hour per IP / 1000 requisições por hora por IP

## CORS / CORS

The API supports Cross-Origin Resource Sharing (CORS) for the following origins:

A API suporta Compartilhamento de Recursos de Origem Cruzada (CORS) para as seguintes origens:

- `http://localhost:3000` (Next.js development server)
- `http://localhost:3001` (Alternative frontend port)
- `http://127.0.0.1:3000`
- `http://127.0.0.1:3001`

## Examples / Exemplos

### Complete Product Selection Flow / Fluxo Completo de Seleção de Produto

1. **Get products / Obter produtos:**
```bash
curl -X GET "http://localhost:8000/api/v1/products?category=sneakers&gender=unisex"
```

2. **Select product / Selecionar produto:**
```bash
curl -X POST "http://localhost:8000/api/v1/products/select" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": 1,
    "customer_session_id": "session_123",
    "selected_size": "42",
    "quantity": 1
  }'
```

3. **Request assistance / Solicitar assistência:**
```bash
curl -X POST "http://localhost:8000/api/v1/notifications/assistance" \
  -H "Content-Type: application/json" \
  -d '{
    "customer_session_id": "session_123",
    "selected_products": [
      {
        "product_id": 1,
        "size": "42",
        "quantity": 1
      }
    ]
  }'
```

## Support / Suporte

For API support, please contact:

Para suporte da API, entre em contato:

- Email: support@stepeasy.com
- GitHub Issues: [Link para issues]

## Changelog / Log de Mudanças

### Version 1.0.0 / Versão 1.0.0
- Initial API release / Lançamento inicial da API
- Product management endpoints / Endpoints de gerenciamento de produtos
- Customer session management / Gerenciamento de sessões de cliente
- Terminal management / Gerenciamento de terminais
- Notification system / Sistema de notificações
- Health check endpoint / Endpoint de verificação de saúde
