"""
Notification Model - StepEasy
Modelo de Notificação - StepEasy

This module defines the Notification database model.
Este módulo define o modelo de banco de dados da Notificação.
"""

from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Notification(Base):
    """
    Notification model / Modelo de notificação
    
    Represents notifications sent to store staff /
    Representa notificações enviadas para funcionários da loja
    """
    __tablename__ = "notifications"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Notification identification / Identificação da notificação
    notification_id = Column(String(100), unique=True, nullable=False, index=True)
    type = Column(String(50), nullable=False, index=True)  # assistance_request, product_request, system_alert
    
    # Related entities / Entidades relacionadas
    customer_session_id = Column(String(100), nullable=True, index=True)
    terminal_id = Column(String(50), nullable=True, index=True)
    product_id = Column(Integer, nullable=True, index=True)
    
    # Notification content / Conteúdo da notificação
    title = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    priority = Column(String(20), default="normal", nullable=False)  # low, normal, high, urgent
    
    # Notification details / Detalhes da notificação
    data = Column(JSON, nullable=True)  # Additional notification data
    action_required = Column(Boolean, default=True, nullable=False)
    action_type = Column(String(50), nullable=True)  # bring_products, customer_assistance, etc.
    
    # Status tracking / Rastreamento de status
    status = Column(String(20), default="pending", nullable=False, index=True)  # pending, sent, delivered, read, completed, cancelled
    is_read = Column(Boolean, default=False, nullable=False)
    is_acknowledged = Column(Boolean, default=False, nullable=False)
    
    # Staff assignment / Atribuição de funcionário
    assigned_to = Column(String(100), nullable=True, index=True)  # Staff member ID or name
    assigned_at = Column(DateTime(timezone=True), nullable=True)
    
    # Response tracking / Rastreamento de resposta
    response_time = Column(Integer, nullable=True)  # seconds to respond
    completion_time = Column(Integer, nullable=True)  # seconds to complete
    staff_notes = Column(Text, nullable=True)
    
    # Delivery tracking / Rastreamento de entrega
    delivery_method = Column(String(50), nullable=True)  # sound, visual, push, email
    delivery_attempts = Column(Integer, default=0, nullable=False)
    last_delivery_attempt = Column(DateTime(timezone=True), nullable=True)
    
    # Timestamps / Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    read_at = Column(DateTime(timezone=True), nullable=True)
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Expiration / Expiração
    expires_at = Column(DateTime(timezone=True), nullable=True)
    is_expired = Column(Boolean, default=False, nullable=False)
