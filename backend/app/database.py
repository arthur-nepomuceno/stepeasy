"""
StepEasy Database Configuration
Configuração do Banco de Dados StepEasy

This module handles database connection and session management.
Este módulo gerencia conexão com banco de dados e sessões.
"""

from sqlalchemy import create_engine, MetaData
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.pool import StaticPool
from loguru import logger
from typing import Generator

from app.core.config import settings, get_database_url

# Create database engine / Criar engine do banco de dados
if settings.DATABASE_URL.startswith("sqlite"):
    # SQLite configuration / Configuração SQLite
    engine = create_engine(
        get_database_url(),
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
        echo=settings.DATABASE_ECHO
    )
else:
    # PostgreSQL configuration / Configuração PostgreSQL
    engine = create_engine(
        get_database_url(),
        echo=settings.DATABASE_ECHO,
        pool_pre_ping=True
    )

# Create session factory / Criar fábrica de sessões
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create base class for models / Criar classe base para modelos
Base = declarative_base()

# Metadata for table creation / Metadados para criação de tabelas
metadata = MetaData()


def get_db() -> Generator[Session, None, None]:
    """
    Database dependency for FastAPI / Dependência de banco para FastAPI
    
    Provides database session to API endpoints /
    Fornece sessão de banco para endpoints da API
    
    Yields:
        Session: SQLAlchemy database session / Sessão de banco SQLAlchemy
    """
    db = SessionLocal()
    try:
        yield db
    except Exception as e:
        logger.error(f"Database session error / Erro de sessão do banco: {str(e)}")
        db.rollback()
        raise
    finally:
        db.close()


async def init_db():
    """
    Initialize database tables / Inicializar tabelas do banco
    
    Creates all tables defined in models / Cria todas as tabelas definidas nos modelos
    """
    try:
        # Import all models to ensure they are registered / Importar todos os modelos para garantir registro
        from app.models import product, customer, terminal, notification
        
        # Create all tables / Criar todas as tabelas
        Base.metadata.create_all(bind=engine)
        logger.info("Database tables created successfully / Tabelas do banco criadas com sucesso")
        
    except Exception as e:
        logger.error(f"Database initialization error / Erro de inicialização do banco: {str(e)}")
        raise


def check_db_connection() -> bool:
    """
    Check database connection / Verificar conexão com banco
    
    Returns:
        bool: True if connection is successful / True se conexão for bem-sucedida
    """
    try:
        with engine.connect() as connection:
            connection.execute("SELECT 1")
        logger.info("Database connection successful / Conexão com banco bem-sucedida")
        return True
    except Exception as e:
        logger.error(f"Database connection failed / Falha na conexão com banco: {str(e)}")
        return False


def get_db_session() -> Session:
    """
    Get database session for direct use / Obter sessão de banco para uso direto
    
    Returns:
        Session: SQLAlchemy database session / Sessão de banco SQLAlchemy
        
    Note: Remember to close the session after use /
    Nota: Lembre-se de fechar a sessão após o uso
    """
    return SessionLocal()
