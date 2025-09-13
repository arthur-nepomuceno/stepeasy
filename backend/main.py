"""
StepEasy Backend - Main Application Entry Point
Backend StepEasy - Ponto de Entrada Principal da Aplicação

This module initializes the FastAPI application and configures all routes.
Este módulo inicializa a aplicação FastAPI e configura todas as rotas.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import uvicorn
from loguru import logger

from app.api import products, customers, terminals, notifications
from app.database import init_db
from app.core.config import settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager / Gerenciador de ciclo de vida da aplicação
    
    Handles startup and shutdown events / Gerencia eventos de inicialização e encerramento
    """
    # Startup / Inicialização
    logger.info("Starting StepEasy Backend / Iniciando Backend StepEasy")
    await init_db()
    logger.info("Database initialized / Banco de dados inicializado")
    
    yield
    
    # Shutdown / Encerramento
    logger.info("Shutting down StepEasy Backend / Encerrando Backend StepEasy")


# Create FastAPI application / Criar aplicação FastAPI
app = FastAPI(
    title="StepEasy API",
    description="Smart terminal system for shoe stores / Sistema inteligente de terminais para lojas de calçados",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# Configure CORS / Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include API routers / Incluir roteadores da API
app.include_router(products.router, prefix="/api/v1/products", tags=["products"])
app.include_router(customers.router, prefix="/api/v1/customers", tags=["customers"])
app.include_router(terminals.router, prefix="/api/v1/terminals", tags=["terminals"])
app.include_router(notifications.router, prefix="/api/v1/notifications", tags=["notifications"])


@app.get("/")
async def root():
    """
    Root endpoint / Endpoint raiz
    
    Returns basic API information / Retorna informações básicas da API
    """
    return {
        "message": "StepEasy API is running / API StepEasy está funcionando",
        "version": "1.0.0",
        "docs": "/docs",
        "status": "healthy"
    }


@app.get("/health")
async def health_check():
    """
    Health check endpoint / Endpoint de verificação de saúde
    
    Returns API health status / Retorna status de saúde da API
    """
    return {
        "status": "healthy",
        "message": "StepEasy API is operational / API StepEasy está operacional"
    }


@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    """
    Global HTTP exception handler / Manipulador global de exceções HTTP
    
    Handles HTTP exceptions and returns consistent error format / 
    Gerencia exceções HTTP e retorna formato de erro consistente
    """
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": exc.detail,
            "status_code": exc.status_code,
            "message": f"HTTP error occurred / Erro HTTP ocorreu: {exc.detail}"
        }
    )


@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """
    Global exception handler / Manipulador global de exceções
    
    Handles unexpected errors / Gerencia erros inesperados
    """
    logger.error(f"Unexpected error / Erro inesperado: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={
            "error": "Internal server error / Erro interno do servidor",
            "status_code": 500,
            "message": "An unexpected error occurred / Um erro inesperado ocorreu"
        }
    )


if __name__ == "__main__":
    """
    Run the application / Executar a aplicação
    
    This allows running the app directly with python main.py / 
    Isso permite executar o app diretamente com python main.py
    """
    uvicorn.run(
        "main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=settings.DEBUG,
        log_level="info"
    )
