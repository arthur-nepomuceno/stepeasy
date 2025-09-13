# StepEasy Backend / Backend StepEasy

## Overview / Visão Geral

The StepEasy backend is a FastAPI-based REST API that powers the smart shoe store terminal system. It provides endpoints for product management, customer sessions, terminal operations, and staff notifications.

O backend StepEasy é uma API REST baseada em FastAPI que alimenta o sistema inteligente de terminais para lojas de calçados. Ele fornece endpoints para gerenciamento de produtos, sessões de clientes, operações de terminais e notificações da equipe.

## Features / Recursos

- **Product Management / Gerenciamento de Produtos**: CRUD operations for shoes and accessories / Operações CRUD para calçados e acessórios
- **Customer Sessions / Sessões de Cliente**: Track customer interactions and preferences / Rastrear interações e preferências do cliente
- **Terminal Management / Gerenciamento de Terminais**: Monitor and manage store terminals / Monitorar e gerenciar terminais da loja
- **Notification System / Sistema de Notificações**: Real-time alerts for staff / Alertas em tempo real para funcionários
- **External API Integration / Integração com API Externa**: Sync with existing product catalogs / Sincronizar com catálogos de produtos existentes
- **Bilingual Support / Suporte Bilíngue**: Portuguese and English / Português e Inglês

## Technology Stack / Stack Tecnológico

- **Python 3.9+**
- **FastAPI** - Modern, fast web framework / Framework web moderno e rápido
- **SQLAlchemy** - SQL toolkit and ORM / Kit de ferramentas SQL e ORM
- **PostgreSQL** - Primary database / Banco de dados principal
- **SQLite** - Development database / Banco de dados de desenvolvimento
- **Pydantic** - Data validation / Validação de dados
- **Alembic** - Database migrations / Migrações de banco de dados
- **Uvicorn** - ASGI server / Servidor ASGI

## Installation / Instalação

### Prerequisites / Pré-requisitos

- Python 3.9 or higher / Python 3.9 ou superior
- pip (Python package installer / Instalador de pacotes Python)
- PostgreSQL (for production / para produção)
- Git

### Setup / Configuração

1. **Clone the repository / Clone o repositório**
```bash
git clone https://github.com/your-org/stepeasy.git
cd stepeasy/backend
```

2. **Create virtual environment / Criar ambiente virtual**
```bash
python -m venv venv

# On Windows / No Windows
venv\Scripts\activate

# On macOS/Linux / No macOS/Linux
source venv/bin/activate
```

3. **Install dependencies / Instalar dependências**
```bash
pip install -r requirements.txt
```

4. **Set up environment variables / Configurar variáveis de ambiente**
```bash
# Copy the example environment file / Copie o arquivo de ambiente de exemplo
cp .env.example .env

# Edit the .env file with your settings / Edite o arquivo .env com suas configurações
nano .env
```

5. **Initialize the database / Inicializar o banco de dados**
```bash
# Run database migrations / Executar migrações do banco
alembic upgrade head
```

6. **Start the development server / Iniciar o servidor de desenvolvimento**
```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

A API estará disponível em `http://localhost:8000`

## Configuration / Configuração

### Environment Variables / Variáveis de Ambiente

Create a `.env` file in the backend directory with the following variables:

Crie um arquivo `.env` no diretório backend com as seguintes variáveis:

```env
# Database Configuration / Configuração do Banco de Dados
DATABASE_URL=sqlite:///./stepEasy.db
# For production, use PostgreSQL / Para produção, use PostgreSQL
# DATABASE_URL=postgresql://user:password@localhost/stepeasy_db

# API Configuration / Configuração da API
API_HOST=0.0.0.0
API_PORT=8000
DEBUG=True

# Security / Segurança
SECRET_KEY=your-secret-key-change-in-production

# CORS Configuration / Configuração CORS
ALLOWED_ORIGINS=["http://localhost:3000", "http://localhost:3001"]

# External API Configuration / Configuração de API Externa
EXTERNAL_PRODUCT_API_URL=https://your-external-api.com
EXTERNAL_API_KEY=your-external-api-key

# Store Configuration / Configuração da Loja
STORE_NAME=StepEasy Store
STORE_ID=default
```

### Database Configuration / Configuração do Banco de Dados

#### SQLite (Development / Desenvolvimento)
```env
DATABASE_URL=sqlite:///./stepEasy.db
```

#### PostgreSQL (Production / Produção)
```env
DATABASE_URL=postgresql://username:password@localhost:5432/stepeasy_db
```

## API Documentation / Documentação da API

### Interactive Documentation / Documentação Interativa

Once the server is running, you can access the interactive API documentation:

Quando o servidor estiver rodando, você pode acessar a documentação interativa da API:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### API Endpoints / Endpoints da API

#### Products / Produtos
- `GET /api/v1/products` - List products / Listar produtos
- `GET /api/v1/products/{id}` - Get product by ID / Obter produto por ID
- `GET /api/v1/products/search` - Search products / Buscar produtos
- `GET /api/v1/products/featured` - Get featured products / Obter produtos em destaque
- `POST /api/v1/products/select` - Select product / Selecionar produto

#### Customers / Clientes
- `POST /api/v1/customers/sessions` - Create customer session / Criar sessão de cliente
- `GET /api/v1/customers/sessions/{id}` - Get customer session / Obter sessão de cliente
- `PUT /api/v1/customers/sessions/{id}` - Update customer session / Atualizar sessão de cliente
- `DELETE /api/v1/customers/sessions/{id}` - End customer session / Encerrar sessão de cliente

#### Terminals / Terminais
- `GET /api/v1/terminals/{id}` - Get terminal info / Obter informações do terminal
- `PUT /api/v1/terminals/{id}/status` - Update terminal status / Atualizar status do terminal
- `GET /api/v1/terminals/{id}/sessions` - Get terminal sessions / Obter sessões do terminal

#### Notifications / Notificações
- `GET /api/v1/notifications/pending` - Get pending notifications / Obter notificações pendentes
- `PUT /api/v1/notifications/{id}/read` - Mark notification as read / Marcar notificação como lida
- `PUT /api/v1/notifications/{id}/complete` - Complete notification / Concluir notificação
- `POST /api/v1/notifications/assistance` - Create assistance request / Criar solicitação de assistência

## Development / Desenvolvimento

### Project Structure / Estrutura do Projeto

```
backend/
├── app/
│   ├── api/                 # API endpoints / Endpoints da API
│   │   ├── products.py
│   │   ├── customers.py
│   │   ├── terminals.py
│   │   └── notifications.py
│   ├── core/               # Core configuration / Configuração principal
│   │   └── config.py
│   ├── models/             # Database models / Modelos do banco
│   │   ├── product.py
│   │   ├── customer.py
│   │   ├── terminal.py
│   │   └── notification.py
│   ├── schemas/            # Pydantic schemas / Schemas Pydantic
│   │   ├── product.py
│   │   ├── customer.py
│   │   ├── terminal.py
│   │   └── notification.py
│   └── services/           # Business logic / Lógica de negócio
│       ├── product_service.py
│       ├── customer_service.py
│       ├── terminal_service.py
│       ├── notification_service.py
│       └── external_api_service.py
├── alembic/               # Database migrations / Migrações do banco
├── tests/                 # Test files / Arquivos de teste
├── main.py               # Application entry point / Ponto de entrada da aplicação
├── requirements.txt      # Python dependencies / Dependências Python
└── README.md            # This file / Este arquivo
```

### Running Tests / Executando Testes

```bash
# Run all tests / Executar todos os testes
pytest

# Run tests with coverage / Executar testes com cobertura
pytest --cov=app

# Run specific test file / Executar arquivo de teste específico
pytest tests/test_products.py
```

### Code Quality / Qualidade do Código

```bash
# Format code / Formatar código
black app/

# Sort imports / Ordenar imports
isort app/

# Lint code / Verificar código
flake8 app/
```

### Database Migrations / Migrações do Banco

```bash
# Create a new migration / Criar uma nova migração
alembic revision --autogenerate -m "Description of changes"

# Apply migrations / Aplicar migrações
alembic upgrade head

# Rollback migration / Reverter migração
alembic downgrade -1
```

## Deployment / Implantação

### Production Setup / Configuração de Produção

1. **Set up PostgreSQL database / Configurar banco PostgreSQL**
2. **Configure environment variables / Configurar variáveis de ambiente**
3. **Run database migrations / Executar migrações do banco**
4. **Use a production ASGI server like Gunicorn / Usar servidor ASGI de produção como Gunicorn**

### Docker Deployment / Implantação com Docker

```bash
# Build Docker image / Construir imagem Docker
docker build -t stepeasy-backend .

# Run container / Executar container
docker run -p 8000:8000 stepeasy-backend
```

### Environment-Specific Configuration / Configuração Específica do Ambiente

#### Development / Desenvolvimento
```env
DEBUG=True
DATABASE_URL=sqlite:///./stepEasy.db
```

#### Production / Produção
```env
DEBUG=False
DATABASE_URL=postgresql://user:password@localhost/stepeasy_db
SECRET_KEY=your-super-secure-secret-key
```

## Monitoring and Logging / Monitoramento e Logs

### Health Check / Verificação de Saúde

The API provides a health check endpoint:

A API fornece um endpoint de verificação de saúde:

```bash
curl http://localhost:8000/health
```

### Logging / Logs

Logs are configured using the `loguru` library and can be customized in the configuration:

Logs são configurados usando a biblioteca `loguru` e podem ser personalizados na configuração:

```python
# In app/core/config.py
LOG_LEVEL = "INFO"
LOG_FILE = "/var/log/stepeasy/backend.log"
```

## Security / Segurança

### CORS Configuration / Configuração CORS

Configure allowed origins in the environment variables:

Configure origens permitidas nas variáveis de ambiente:

```env
ALLOWED_ORIGINS=["https://yourdomain.com", "https://www.yourdomain.com"]
```

### Authentication / Autenticação

Currently, the API does not require authentication for basic operations. For production deployment, implement:

Atualmente, a API não requer autenticação para operações básicas. Para implantação em produção, implemente:

- JWT tokens / Tokens JWT
- API key authentication / Autenticação por chave de API
- Rate limiting / Limitação de taxa

## Contributing / Contribuindo

1. Fork the repository / Faça fork do repositório
2. Create a feature branch / Crie uma branch de feature
3. Make your changes / Faça suas alterações
4. Add tests / Adicione testes
5. Run the test suite / Execute a suíte de testes
6. Submit a pull request / Envie um pull request

## Support / Suporte

For backend-specific support:

Para suporte específico do backend:

- **Email**: backend-support@stepeasy.com
- **Documentation**: [API Documentation](../docs/API_DOCUMENTATION.md)
- **Issues**: [GitHub Issues](https://github.com/your-org/stepeasy/issues)

## License / Licença

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](../LICENSE) para detalhes.
