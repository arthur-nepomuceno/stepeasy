"""
StepEasy Configuration Settings
Configurações do StepEasy

This module contains all application configuration settings.
Este módulo contém todas as configurações da aplicação.
"""

from pydantic_settings import BaseSettings
from typing import List, Optional
import os
from pathlib import Path


class Settings(BaseSettings):
    """
    Application settings class / Classe de configurações da aplicação
    
    Contains all environment variables and configuration options /
    Contém todas as variáveis de ambiente e opções de configuração
    """
    
    # API Configuration / Configuração da API
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000
    DEBUG: bool = False
    
    # Database Configuration / Configuração do Banco de Dados
    DATABASE_URL: str = "sqlite:///./stepEasy.db"
    DATABASE_ECHO: bool = False
    
    # CORS Configuration / Configuração CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",  # Next.js development server
        "http://localhost:3001",  # Alternative frontend port
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
    ]
    
    # External API Configuration / Configuração de API Externa
    EXTERNAL_PRODUCT_API_URL: Optional[str] = None
    EXTERNAL_API_KEY: Optional[str] = None
    EXTERNAL_API_TIMEOUT: int = 30
    
    # Notification Configuration / Configuração de Notificações
    NOTIFICATION_ENABLED: bool = True
    NOTIFICATION_SOUND_ENABLED: bool = True
    NOTIFICATION_DURATION: int = 30  # seconds / segundos
    
    # Session Configuration / Configuração de Sessão
    SESSION_TIMEOUT: int = 1800  # 30 minutes / 30 minutos
    MAX_SELECTED_PRODUCTS: int = 10
    
    # Security Configuration / Configuração de Segurança
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Logging Configuration / Configuração de Logs
    LOG_LEVEL: str = "INFO"
    LOG_FILE: Optional[str] = None
    
    # Store Configuration / Configuração da Loja
    STORE_NAME: str = "StepEasy Store"
    STORE_ID: str = "default"
    MAX_TERMINALS: int = 10
    
    class Config:
        """
        Pydantic configuration / Configuração do Pydantic
        """
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True


# Create settings instance / Criar instância de configurações
settings = Settings()


def get_database_url() -> str:
    """
    Get database URL with proper formatting / Obter URL do banco com formatação adequada
    
    Returns:
        str: Formatted database URL / URL do banco formatada
    """
    if settings.DATABASE_URL.startswith("sqlite"):
        # Ensure SQLite database directory exists / Garantir que diretório do banco SQLite existe
        db_path = Path(settings.DATABASE_URL.replace("sqlite:///", ""))
        db_path.parent.mkdir(parents=True, exist_ok=True)
    
    return settings.DATABASE_URL


def is_development() -> bool:
    """
    Check if running in development mode / Verificar se está rodando em modo desenvolvimento
    
    Returns:
        bool: True if development mode / True se modo desenvolvimento
    """
    return settings.DEBUG or os.getenv("ENVIRONMENT", "development") == "development"


def is_production() -> bool:
    """
    Check if running in production mode / Verificar se está rodando em modo produção
    
    Returns:
        bool: True if production mode / True se modo produção
    """
    return not is_development()
