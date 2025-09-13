"""
Customer Model - StepEasy
Modelo de Cliente - StepEasy

This module defines the Customer database models.
Este módulo define os modelos de banco de dados do Cliente.
"""

from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Customer(Base):
    """
    Customer model / Modelo de cliente
    
    Represents a customer using the terminal system /
    Representa um cliente usando o sistema de terminais
    """
    __tablename__ = "customers"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Customer identification / Identificação do cliente
    session_id = Column(String(100), unique=True, nullable=False, index=True)
    device_type = Column(String(20), nullable=False)  # terminal, mobile
    
    # Customer preferences / Preferências do cliente
    preferred_language = Column(String(10), default="pt", nullable=False)  # pt, en
    preferred_size_system = Column(String(20), default="br", nullable=False)  # br, us, eu, uk
    
    # Session information / Informações da sessão
    terminal_id = Column(String(50), nullable=True, index=True)
    ip_address = Column(String(45), nullable=True)  # IPv4 or IPv6
    user_agent = Column(Text, nullable=True)
    
    # Status / Status
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Timestamps / Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    last_activity = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships / Relacionamentos
    sessions = relationship("CustomerSession", back_populates="customer", cascade="all, delete-orphan")


class CustomerSession(Base):
    """
    Customer session model / Modelo de sessão do cliente
    
    Represents a customer's shopping session /
    Representa uma sessão de compras do cliente
    """
    __tablename__ = "customer_sessions"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Foreign key to customer / Chave estrangeira para cliente
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=False)
    
    # Session details / Detalhes da sessão
    session_token = Column(String(200), unique=True, nullable=False, index=True)
    status = Column(String(20), default="active", nullable=False)  # active, completed, abandoned, timeout
    
    # Shopping behavior / Comportamento de compra
    products_viewed = Column(Text, nullable=True)  # JSON array of product IDs
    categories_browsed = Column(Text, nullable=True)  # JSON array of categories
    search_queries = Column(Text, nullable=True)  # JSON array of search terms
    
    # Session metrics / Métricas da sessão
    total_products_selected = Column(Integer, default=0, nullable=False)
    total_time_spent = Column(Integer, default=0, nullable=False)  # seconds
    
    # Assistance request / Solicitação de assistência
    assistance_requested = Column(Boolean, default=False, nullable=False)
    assistance_served = Column(Boolean, default=False, nullable=False)
    assistance_notes = Column(Text, nullable=True)
    
    # Timestamps / Timestamps
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    ended_at = Column(DateTime(timezone=True), nullable=True)
    last_activity = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships / Relacionamentos
    customer = relationship("Customer", back_populates="sessions")
