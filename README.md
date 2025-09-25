# StepEasy - Smart Shoe Store Terminal System

---

## 📖 About

Smart terminal system for shoe stores that allows customers to browse the product catalog and request assistance only when needed, eliminating aggressive sales approaches.

## 🎯 Problem

Many customers feel uncomfortable with sales approaches in shoe stores, avoiding entering establishments or having an uncomfortable shopping experience.

## 💡 Solution

Self-service terminals where customers can:
- Browse the complete product catalog
- View detailed information (model, size, availability)
- Select shoes to try on
- Request assistance only when needed

## 🏗️ Architecture

### Backend
- **Python + FastAPI** - REST API for product and service management
- **SQLite/PostgreSQL** - Database for products and sessions

### Frontend Web (Store Terminals)
- **Next.js** - Touchscreen-optimized interface
- **React** - Reusable and responsive components

### Mobile App
- **React Native** - Cross-platform mobile app for customers

## 🚀 Technologies

- **Backend**: Python, FastAPI, SQLAlchemy, Pydantic
- **Frontend Web**: Next.js, React, TypeScript, Tailwind CSS
- **Mobile**: React Native, TypeScript
- **Database**: SQLite (development) / PostgreSQL (production)
- **Deployment**: Docker, Vercel (frontend)

## 📁 Project Structure

```
stepEasy/
├── backend/                # FastAPI backend
│   ├── app/
│   │   ├── api/            # API endpoints
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   └── services/       # Business logic
│   ├── requirements.txt
│   └── main.py
├── frontend/               # Next.js web app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Next.js pages
│   │   └── styles/         # CSS/Tailwind styles
│   ├── package.json
│   └── next.config.js
├── mobile/                 # Flutter app
│   ├── lib/
│   │   ├── models/         # Data models
│   │   ├── services/       # API services
│   │   └── screens/        # App screens
│   └── pubspec.yaml
└── docs/                   # Documentation
    ├── api/                # API documentation
    └── deployment/         # Deployment guides
```

## 🛠️ Installation

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Web
```bash
cd frontend
npm install
npm run dev
```

### Mobile App
```bash
cd mobile
npm install
npm run android  # Para Android
npm run ios      # Para iOS
```

## 📱 Features

### For Customers
- ✅ Product catalog navigation
- ✅ Filters by category, size, brand
- ✅ Real-time availability viewing
- ✅ Multiple product selection
- ✅ Personalized assistance request

### For Stores
- ✅ Terminal management
- ✅ Usage and preference reports
- ✅ Integration with existing inventory system
- ✅ Automatic notifications for sales staff

## 🔧 Configuration

### Environment Variables
```env
# Backend
DATABASE_URL=sqlite:///./stepEasy.db
API_HOST=0.0.0.0
API_PORT=8000

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read the contributing guide.

## 📞 Support

For support, contact us at:
- Email: support@stepeasy.com
- GitHub Issues: [Link to issues]

-----------------------------------------------------------------------------------------------------------------------

# StepEasy - Sistema Inteligente de Terminais para Lojas de Calçados

---

## 📖 Sobre

Sistema inteligente de terminais para lojas de calçados que permite aos clientes navegar pelo catálogo de produtos e solicitar atendimento apenas quando necessário, eliminando a abordagem agressiva de vendedores.

## 🎯 Problemática

Muitos clientes se sentem incomodados com a abordagem de vendedores em lojas de calçados, evitando entrar em estabelecimentos ou tendo uma experiência de compra desconfortável.

## 💡 Solução

Terminais de autoatendimento onde clientes podem:
- Navegar pelo catálogo completo de produtos
- Ver informações detalhadas (modelo, tamanho, disponibilidade)
- Selecionar calçados para experimentar
- Solicitar atendimento apenas quando necessário

## 🏗️ Arquitetura

### Backend
- **Python + FastAPI** - API REST para gerenciamento de produtos e atendimentos
- **SQLite/PostgreSQL** - Banco de dados para produtos e sessões

### Frontend Web (Terminais da Loja)
- **Next.js** - Interface otimizada para touchscreen
- **React** - Componentes reutilizáveis e responsivos

### Mobile App
- **Flutter** - Aplicativo nativo para clientes

## 🚀 Tecnologias

- **Backend**: Python, FastAPI, SQLAlchemy, Pydantic
- **Frontend Web**: Next.js, React, TypeScript, Tailwind CSS
- **Mobile**: React Native, TypeScript
- **Database**: SQLite (desenvolvimento) / PostgreSQL (produção)
- **Deployment**: Docker, Vercel (frontend)

## 📁 Estrutura do Projeto

```
stepEasy/
├── backend/                # FastAPI backend
│   ├── app/
│   │   ├── api/            # API endpoints
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   └── services/       # Business logic
│   ├── requirements.txt
│   └── main.py
├── frontend/               # Next.js web app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Next.js pages
│   │   └── styles/         # CSS/Tailwind styles
│   ├── package.json
│   └── next.config.js
├── mobile/                 # Flutter app
│   ├── lib/
│   │   ├── models/         # Data models
│   │   ├── services/       # API services
│   │   └── screens/        # App screens
│   └── pubspec.yaml
└── docs/                   # Documentation
    ├── api/                # API documentation
    └── deployment/         # Deployment guides
```

## 🛠️ Instalação

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Web
```bash
cd frontend
npm install
npm run dev
```

### Mobile App
```bash
cd mobile
npm install
npm run android  # Para Android
npm run ios      # Para iOS
```

## 📱 Funcionalidades

### Para Clientes
- ✅ Navegação pelo catálogo de produtos
- ✅ Filtros por categoria, tamanho, marca
- ✅ Visualização de disponibilidade em tempo real
- ✅ Seleção de múltiplos produtos
- ✅ Solicitação de atendimento personalizado

### Para Lojas
- ✅ Gerenciamento de terminais
- ✅ Relatórios de uso e preferências
- ✅ Integração com sistema de estoque existente
- ✅ Notificações automáticas para vendedores

## 🔧 Configuração

### Variáveis de Ambiente
```env
# Backend
DATABASE_URL=sqlite:///./stepEasy.db
API_HOST=0.0.0.0
API_PORT=8000

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📄 Licença

MIT License - veja arquivo LICENSE para detalhes

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor, leia o guia de contribuição.

## 📞 Suporte

Para suporte, entre em contato através de:
- Email: support@stepeasy.com
- GitHub Issues: [Link para issues]