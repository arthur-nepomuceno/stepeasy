# StepEasy Deployment Guide / Guia de Implantação StepEasy

## Overview / Visão Geral

This guide provides step-by-step instructions for deploying the StepEasy system in production environments.

Este guia fornece instruções passo a passo para implantar o sistema StepEasy em ambientes de produção.

## Prerequisites / Pré-requisitos

### System Requirements / Requisitos do Sistema

- **Operating System / Sistema Operacional**: Linux (Ubuntu 20.04+ recommended / recomendado)
- **Memory / Memória**: Minimum 4GB RAM / Mínimo 4GB RAM
- **Storage / Armazenamento**: Minimum 20GB free space / Mínimo 20GB de espaço livre
- **Network / Rede**: Stable internet connection / Conexão estável com a internet

### Software Requirements / Requisitos de Software

- **Python**: 3.9 or higher / 3.9 ou superior
- **Node.js**: 18.0 or higher / 18.0 ou superior
- **PostgreSQL**: 13.0 or higher / 13.0 ou superior
- **Docker**: 20.10 or higher / 20.10 ou superior (optional / opcional)
- **Nginx**: 1.18 or higher / 1.18 ou superior (for reverse proxy / para proxy reverso)

## Backend Deployment / Implantação do Backend

### 1. Environment Setup / Configuração do Ambiente

```bash
# Update system packages / Atualizar pacotes do sistema
sudo apt update && sudo apt upgrade -y

# Install Python and pip / Instalar Python e pip
sudo apt install python3 python3-pip python3-venv -y

# Install PostgreSQL / Instalar PostgreSQL
sudo apt install postgresql postgresql-contrib -y

# Install Nginx / Instalar Nginx
sudo apt install nginx -y
```

### 2. Database Setup / Configuração do Banco de Dados

```bash
# Switch to postgres user / Mudar para usuário postgres
sudo -u postgres psql

# Create database and user / Criar banco de dados e usuário
CREATE DATABASE stepeasy_db;
CREATE USER stepeasy_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE stepeasy_db TO stepeasy_user;
\q
```

### 3. Backend Application Setup / Configuração da Aplicação Backend

```bash
# Create application directory / Criar diretório da aplicação
sudo mkdir -p /opt/stepeasy/backend
sudo chown $USER:$USER /opt/stepeasy/backend
cd /opt/stepeasy/backend

# Clone repository / Clonar repositório
git clone https://github.com/your-org/stepeasy.git .

# Create virtual environment / Criar ambiente virtual
python3 -m venv venv
source venv/bin/activate

# Install dependencies / Instalar dependências
pip install -r requirements.txt

# Create environment file / Criar arquivo de ambiente
cat > .env << EOF
# Database Configuration / Configuração do Banco de Dados
DATABASE_URL=postgresql://stepeasy_user:your_secure_password@localhost/stepeasy_db

# API Configuration / Configuração da API
API_HOST=0.0.0.0
API_PORT=8000
DEBUG=False

# Security / Segurança
SECRET_KEY=your_super_secret_key_here

# External API Configuration / Configuração de API Externa
EXTERNAL_PRODUCT_API_URL=https://your-external-api.com
EXTERNAL_API_KEY=your_external_api_key

# CORS Configuration / Configuração CORS
ALLOWED_ORIGINS=["https://yourdomain.com", "https://www.yourdomain.com"]

# Store Configuration / Configuração da Loja
STORE_NAME=Your Store Name
STORE_ID=store_001
EOF

# Run database migrations / Executar migrações do banco
alembic upgrade head

# Test the application / Testar a aplicação
python main.py
```

### 4. Systemd Service Setup / Configuração do Serviço Systemd

```bash
# Create systemd service file / Criar arquivo de serviço systemd
sudo tee /etc/systemd/system/stepeasy-backend.service > /dev/null << EOF
[Unit]
Description=StepEasy Backend API
After=network.target postgresql.service

[Service]
Type=exec
User=www-data
Group=www-data
WorkingDirectory=/opt/stepeasy/backend
Environment=PATH=/opt/stepeasy/backend/venv/bin
ExecStart=/opt/stepeasy/backend/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Enable and start service / Habilitar e iniciar serviço
sudo systemctl daemon-reload
sudo systemctl enable stepeasy-backend
sudo systemctl start stepeasy-backend
sudo systemctl status stepeasy-backend
```

## Frontend Deployment / Implantação do Frontend

### 1. Frontend Application Setup / Configuração da Aplicação Frontend

```bash
# Create frontend directory / Criar diretório do frontend
sudo mkdir -p /opt/stepeasy/frontend
sudo chown $USER:$USER /opt/stepeasy/frontend
cd /opt/stepeasy/frontend

# Copy frontend files / Copiar arquivos do frontend
cp -r /path/to/stepeasy/frontend/* .

# Install dependencies / Instalar dependências
npm install

# Create environment file / Criar arquivo de ambiente
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_APP_NAME=StepEasy
NEXT_PUBLIC_APP_VERSION=1.0.0
EOF

# Build the application / Construir a aplicação
npm run build
```

### 2. Nginx Configuration / Configuração do Nginx

```bash
# Create Nginx configuration / Criar configuração do Nginx
sudo tee /etc/nginx/sites-available/stepeasy << EOF
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS / Redirecionar HTTP para HTTPS
    return 301 https://\$server_name\$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration / Configuração SSL
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;

    # Security headers / Cabeçalhos de segurança
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Frontend / Frontend
    location / {
        root /opt/stepeasy/frontend/out;
        index index.html;
        try_files \$uri \$uri/ /index.html;
        
        # Cache static assets / Cache de recursos estáticos
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # API Proxy / Proxy da API
    location /api/ {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# Enable the site / Habilitar o site
sudo ln -s /etc/nginx/sites-available/stepeasy /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 3. SSL Certificate Setup / Configuração do Certificado SSL

```bash
# Install Certbot / Instalar Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtain SSL certificate / Obter certificado SSL
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Test automatic renewal / Testar renovação automática
sudo certbot renew --dry-run
```

## Mobile App Deployment / Implantação do App Mobile

### 1. Android App / App Android

```bash
# Navigate to mobile directory / Navegar para diretório mobile
cd /path/to/stepeasy/mobile

# Install Flutter dependencies / Instalar dependências do Flutter
flutter pub get

# Build APK for release / Construir APK para release
flutter build apk --release

# Build App Bundle for Play Store / Construir App Bundle para Play Store
flutter build appbundle --release
```

### 2. iOS App / App iOS

```bash
# Build iOS app / Construir app iOS
flutter build ios --release

# Archive for App Store / Arquivar para App Store
flutter build ipa --release
```

## Docker Deployment / Implantação com Docker

### 1. Docker Compose Setup / Configuração do Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:13
    environment:
      POSTGRES_DB: stepeasy_db
      POSTGRES_USER: stepeasy_user
      POSTGRES_PASSWORD: your_secure_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    environment:
      DATABASE_URL: postgresql://stepeasy_user:your_secure_password@postgres:5432/stepeasy_db
      API_HOST: 0.0.0.0
      API_PORT: 8000
      DEBUG: False
      SECRET_KEY: your_super_secret_key_here
    ports:
      - "8000:8000"
    depends_on:
      - postgres
    volumes:
      - ./backend:/app
    command: uvicorn main:app --host 0.0.0.0 --port 8000

  frontend:
    build: ./frontend
    environment:
      NEXT_PUBLIC_API_URL: http://backend:8000
    ports:
      - "3000:3000"
    depends_on:
      - backend
    volumes:
      - ./frontend:/app
      - /app/node_modules
    command: npm run dev

volumes:
  postgres_data:
```

### 2. Docker Commands / Comandos Docker

```bash
# Build and start services / Construir e iniciar serviços
docker-compose up -d

# View logs / Ver logs
docker-compose logs -f

# Stop services / Parar serviços
docker-compose down

# Rebuild services / Reconstruir serviços
docker-compose up -d --build
```

## Monitoring and Logging / Monitoramento e Logs

### 1. Log Management / Gerenciamento de Logs

```bash
# Create log directory / Criar diretório de logs
sudo mkdir -p /var/log/stepeasy
sudo chown www-data:www-data /var/log/stepeasy

# Configure logrotate / Configurar logrotate
sudo tee /etc/logrotate.d/stepeasy << EOF
/var/log/stepeasy/*.log {
    daily
    missingok
    rotate 30
    compress
    delaycompress
    notifempty
    create 644 www-data www-data
    postrotate
        systemctl reload stepeasy-backend
    endscript
}
EOF
```

### 2. Health Monitoring / Monitoramento de Saúde

```bash
# Create health check script / Criar script de verificação de saúde
sudo tee /opt/stepeasy/health-check.sh << EOF
#!/bin/bash

# Check backend health / Verificar saúde do backend
if ! curl -f http://localhost:8000/health > /dev/null 2>&1; then
    echo "Backend health check failed / Verificação de saúde do backend falhou"
    systemctl restart stepeasy-backend
fi

# Check database connection / Verificar conexão do banco
if ! pg_isready -h localhost -p 5432 > /dev/null 2>&1; then
    echo "Database connection failed / Conexão do banco falhou"
    systemctl restart postgresql
fi

# Check Nginx status / Verificar status do Nginx
if ! systemctl is-active --quiet nginx; then
    echo "Nginx is not running / Nginx não está rodando"
    systemctl restart nginx
fi
EOF

sudo chmod +x /opt/stepeasy/health-check.sh

# Add to crontab / Adicionar ao crontab
(crontab -l 2>/dev/null; echo "*/5 * * * * /opt/stepeasy/health-check.sh") | crontab -
```

## Backup and Recovery / Backup e Recuperação

### 1. Database Backup / Backup do Banco de Dados

```bash
# Create backup script / Criar script de backup
sudo tee /opt/stepeasy/backup-db.sh << EOF
#!/bin/bash

BACKUP_DIR="/opt/stepeasy/backups"
DATE=\$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="stepeasy_db_\$DATE.sql"

mkdir -p \$BACKUP_DIR

# Create database backup / Criar backup do banco
pg_dump -h localhost -U stepeasy_user stepeasy_db > \$BACKUP_DIR/\$BACKUP_FILE

# Compress backup / Comprimir backup
gzip \$BACKUP_DIR/\$BACKUP_FILE

# Remove backups older than 30 days / Remover backups mais antigos que 30 dias
find \$BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete

echo "Database backup completed: \$BACKUP_FILE.gz"
EOF

sudo chmod +x /opt/stepeasy/backup-db.sh

# Schedule daily backups / Agendar backups diários
(crontab -l 2>/dev/null; echo "0 2 * * * /opt/stepeasy/backup-db.sh") | crontab -
```

### 2. Application Backup / Backup da Aplicação

```bash
# Create application backup script / Criar script de backup da aplicação
sudo tee /opt/stepeasy/backup-app.sh << EOF
#!/bin/bash

BACKUP_DIR="/opt/stepeasy/backups"
DATE=\$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="stepeasy_app_\$DATE.tar.gz"

mkdir -p \$BACKUP_DIR

# Create application backup / Criar backup da aplicação
tar -czf \$BACKUP_DIR/\$BACKUP_FILE /opt/stepeasy/backend /opt/stepeasy/frontend

# Remove backups older than 7 days / Remover backups mais antigos que 7 dias
find \$BACKUP_DIR -name "stepeasy_app_*.tar.gz" -mtime +7 -delete

echo "Application backup completed: \$BACKUP_FILE"
EOF

sudo chmod +x /opt/stepeasy/backup-app.sh

# Schedule weekly backups / Agendar backups semanais
(crontab -l 2>/dev/null; echo "0 3 * * 0 /opt/stepeasy/backup-app.sh") | crontab -
```

## Security Considerations / Considerações de Segurança

### 1. Firewall Configuration / Configuração do Firewall

```bash
# Configure UFW firewall / Configurar firewall UFW
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### 2. SSL/TLS Configuration / Configuração SSL/TLS

```bash
# Generate strong SSL configuration / Gerar configuração SSL forte
sudo tee /etc/nginx/snippets/ssl-params.conf << EOF
ssl_protocols TLSv1.2 TLSv1.3;
ssl_prefer_server_ciphers on;
ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-SHA384;
ssl_ecdh_curve secp384r1;
ssl_session_timeout 10m;
ssl_session_cache shared:SSL:10m;
ssl_session_tickets off;
ssl_stapling on;
ssl_stapling_verify on;
resolver 8.8.8.8 8.8.4.4 valid=300s;
resolver_timeout 5s;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload";
add_header X-Frame-Options DENY;
add_header X-Content-Type-Options nosniff;
add_header X-XSS-Protection "1; mode=block";
EOF
```

## Troubleshooting / Solução de Problemas

### Common Issues / Problemas Comuns

1. **Backend not starting / Backend não iniciando**
   ```bash
   # Check logs / Verificar logs
   sudo journalctl -u stepeasy-backend -f
   
   # Check database connection / Verificar conexão do banco
   sudo -u postgres psql -c "SELECT 1;"
   ```

2. **Frontend not loading / Frontend não carregando**
   ```bash
   # Check Nginx status / Verificar status do Nginx
   sudo systemctl status nginx
   
   # Check Nginx configuration / Verificar configuração do Nginx
   sudo nginx -t
   ```

3. **Database connection issues / Problemas de conexão do banco**
   ```bash
   # Check PostgreSQL status / Verificar status do PostgreSQL
   sudo systemctl status postgresql
   
   # Check database permissions / Verificar permissões do banco
   sudo -u postgres psql -c "\du"
   ```

## Performance Optimization / Otimização de Performance

### 1. Database Optimization / Otimização do Banco de Dados

```sql
-- Create indexes for better performance / Criar índices para melhor performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_products_gender ON products(gender);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_is_available ON products(is_available);
CREATE INDEX idx_products_is_featured ON products(is_featured);

CREATE INDEX idx_product_sizes_product_id ON product_sizes(product_id);
CREATE INDEX idx_product_sizes_size ON product_sizes(size);
CREATE INDEX idx_product_sizes_is_available ON product_sizes(is_available);

CREATE INDEX idx_notifications_status ON notifications(status);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);
```

### 2. Application Optimization / Otimização da Aplicação

```bash
# Configure Gunicorn for production / Configurar Gunicorn para produção
sudo tee /opt/stepeasy/backend/gunicorn.conf.py << EOF
bind = "0.0.0.0:8000"
workers = 4
worker_class = "uvicorn.workers.UvicornWorker"
worker_connections = 1000
max_requests = 1000
max_requests_jitter = 100
timeout = 30
keepalive = 2
preload_app = True
EOF

# Update systemd service / Atualizar serviço systemd
sudo sed -i 's|ExecStart=.*|ExecStart=/opt/stepeasy/backend/venv/bin/gunicorn -c gunicorn.conf.py main:app|' /etc/systemd/system/stepeasy-backend.service
sudo systemctl daemon-reload
sudo systemctl restart stepeasy-backend
```

## Maintenance / Manutenção

### 1. Regular Maintenance Tasks / Tarefas de Manutenção Regular

```bash
# Create maintenance script / Criar script de manutenção
sudo tee /opt/stepeasy/maintenance.sh << EOF
#!/bin/bash

echo "Starting maintenance tasks / Iniciando tarefas de manutenção"

# Update system packages / Atualizar pacotes do sistema
apt update && apt upgrade -y

# Clean up old logs / Limpar logs antigos
find /var/log -name "*.log" -mtime +30 -delete

# Clean up old backups / Limpar backups antigos
find /opt/stepeasy/backups -name "*.sql.gz" -mtime +30 -delete
find /opt/stepeasy/backups -name "*.tar.gz" -mtime +7 -delete

# Restart services / Reiniciar serviços
systemctl restart stepeasy-backend
systemctl restart nginx

echo "Maintenance completed / Manutenção concluída"
EOF

sudo chmod +x /opt/stepeasy/maintenance.sh

# Schedule weekly maintenance / Agendar manutenção semanal
(crontab -l 2>/dev/null; echo "0 4 * * 1 /opt/stepeasy/maintenance.sh") | crontab -
```

## Support / Suporte

For deployment support, please contact:

Para suporte de implantação, entre em contato:

- Email: support@stepeasy.com
- Documentation: [Link para documentação]
- GitHub Issues: [Link para issues]

## Changelog / Log de Mudanças

### Version 1.0.0 / Versão 1.0.0
- Initial deployment guide / Guia de implantação inicial
- Backend deployment instructions / Instruções de implantação do backend
- Frontend deployment instructions / Instruções de implantação do frontend
- Mobile app deployment instructions / Instruções de implantação do app mobile
- Docker deployment option / Opção de implantação com Docker
- Monitoring and logging setup / Configuração de monitoramento e logs
- Backup and recovery procedures / Procedimentos de backup e recuperação
- Security considerations / Considerações de segurança
- Performance optimization / Otimização de performance
- Troubleshooting guide / Guia de solução de problemas
