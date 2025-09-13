"""
Terminal Model - StepEasy
Modelo de Terminal - StepEasy

This module defines the Terminal database models.
Este módulo define os modelos de banco de dados do Terminal.
"""

from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Terminal(Base):
    """
    Terminal model / Modelo de terminal
    
    Represents a physical terminal in the store /
    Representa um terminal físico na loja
    """
    __tablename__ = "terminals"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Terminal identification / Identificação do terminal
    terminal_id = Column(String(50), unique=True, nullable=False, index=True)
    name = Column(String(100), nullable=False)
    location = Column(String(100), nullable=True)  # Store section / Seção da loja
    
    # Terminal configuration / Configuração do terminal
    device_type = Column(String(20), default="kiosk", nullable=False)  # kiosk, tablet, mobile
    screen_size = Column(String(20), nullable=True)  # 10inch, 15inch, etc.
    orientation = Column(String(10), default="landscape", nullable=False)  # portrait, landscape
    
    # Network information / Informações de rede
    ip_address = Column(String(45), nullable=True, index=True)
    mac_address = Column(String(17), nullable=True, unique=True)
    
    # Status and health / Status e saúde
    is_online = Column(Boolean, default=True, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    last_heartbeat = Column(DateTime(timezone=True), nullable=True)
    
    # Configuration / Configuração
    settings = Column(JSON, nullable=True)  # Terminal-specific settings
    language = Column(String(10), default="pt", nullable=False)
    timezone = Column(String(50), default="America/Sao_Paulo", nullable=False)
    
    # Maintenance / Manutenção
    last_maintenance = Column(DateTime(timezone=True), nullable=True)
    maintenance_notes = Column(Text, nullable=True)
    version = Column(String(20), nullable=True)
    
    # Timestamps / Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships / Relacionamentos
    sessions = relationship("TerminalSession", back_populates="terminal", cascade="all, delete-orphan")


class TerminalSession(Base):
    """
    Terminal session model / Modelo de sessão do terminal
    
    Represents a session on a specific terminal /
    Representa uma sessão em um terminal específico
    """
    __tablename__ = "terminal_sessions"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Foreign key to terminal / Chave estrangeira para terminal
    terminal_id = Column(Integer, ForeignKey("terminals.id"), nullable=False)
    
    # Session details / Detalhes da sessão
    session_id = Column(String(100), unique=True, nullable=False, index=True)
    customer_session_id = Column(String(100), nullable=True, index=True)
    
    # Session status / Status da sessão
    status = Column(String(20), default="active", nullable=False)  # active, idle, maintenance, error
    
    # Session metrics / Métricas da sessão
    total_interactions = Column(Integer, default=0, nullable=False)
    total_products_viewed = Column(Integer, default=0, nullable=False)
    total_products_selected = Column(Integer, default=0, nullable=False)
    
    # Performance metrics / Métricas de performance
    average_response_time = Column(Integer, default=0, nullable=False)  # milliseconds
    error_count = Column(Integer, default=0, nullable=False)
    
    # Session data / Dados da sessão
    session_data = Column(JSON, nullable=True)  # Additional session information
    
    # Timestamps / Timestamps
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    ended_at = Column(DateTime(timezone=True), nullable=True)
    last_activity = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships / Relacionamentos
    terminal = relationship("Terminal", back_populates="sessions")
