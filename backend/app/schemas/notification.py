"""
Notification Schemas - StepEasy
Esquemas de Notificação - StepEasy

This module defines Pydantic schemas for notification-related API endpoints.
Este módulo define esquemas Pydantic para endpoints de API relacionados a notificações.
"""

from pydantic import BaseModel, Field, validator
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum


class NotificationType(str, Enum):
    """
    Notification type enumeration / Enumeração de tipo de notificação
    """
    PRODUCT_REQUEST = "product_request"
    ASSISTANCE_REQUEST = "assistance_request"
    SYSTEM_ALERT = "system_alert"
    MAINTENANCE = "maintenance"
    ERROR = "error"


class NotificationPriority(str, Enum):
    """
    Notification priority enumeration / Enumeração de prioridade de notificação
    """
    LOW = "low"
    NORMAL = "normal"
    HIGH = "high"
    URGENT = "urgent"


class NotificationStatus(str, Enum):
    """
    Notification status enumeration / Enumeração de status de notificação
    """
    PENDING = "pending"
    SENT = "sent"
    DELIVERED = "delivered"
    READ = "read"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class DeliveryMethod(str, Enum):
    """
    Delivery method enumeration / Enumeração de método de entrega
    """
    SOUND = "sound"
    VISUAL = "visual"
    PUSH = "push"
    EMAIL = "email"


class ActionType(str, Enum):
    """
    Action type enumeration / Enumeração de tipo de ação
    """
    BRING_PRODUCTS = "bring_products"
    CUSTOMER_ASSISTANCE = "customer_assistance"
    SYSTEM_MAINTENANCE = "system_maintenance"
    ERROR_RESOLUTION = "error_resolution"


# Base schemas / Esquemas base
class NotificationBase(BaseModel):
    """
    Base schema for notification / Esquema base para notificação
    """
    type: NotificationType = Field(..., description="Notification type / Tipo da notificação")
    title: str = Field(..., min_length=1, max_length=200, description="Notification title / Título da notificação")
    message: str = Field(..., min_length=1, description="Notification message / Mensagem da notificação")
    priority: NotificationPriority = Field(default=NotificationPriority.NORMAL, description="Notification priority / Prioridade da notificação")
    data: Optional[Dict[str, Any]] = Field(default_factory=dict, description="Additional notification data / Dados adicionais da notificação")
    action_required: bool = Field(default=True, description="Whether action is required / Se ação é necessária")
    action_type: Optional[ActionType] = Field(None, description="Type of action required / Tipo de ação necessária")
    delivery_method: DeliveryMethod = Field(default=DeliveryMethod.SOUND, description="Delivery method / Método de entrega")


class NotificationCreate(NotificationBase):
    """
    Schema for creating notification / Esquema para criar notificação
    """
    customer_session_id: Optional[str] = Field(None, description="Customer session ID / ID da sessão do cliente")
    terminal_id: Optional[str] = Field(None, description="Terminal ID / ID do terminal")
    product_id: Optional[int] = Field(None, description="Product ID / ID do produto")


class NotificationUpdate(BaseModel):
    """
    Schema for updating notification / Esquema para atualizar notificação
    """
    status: Optional[NotificationStatus] = None
    is_read: Optional[bool] = None
    is_acknowledged: Optional[bool] = None
    assigned_to: Optional[str] = Field(None, max_length=100, description="Assigned staff member / Funcionário atribuído")
    staff_notes: Optional[str] = Field(None, description="Staff notes / Notas do funcionário")
    expires_at: Optional[datetime] = Field(None, description="Expiration time / Tempo de expiração")


class Notification(NotificationBase):
    """
    Schema for notification response / Esquema para resposta de notificação
    """
    id: int
    notification_id: str = Field(..., description="Unique notification ID / ID único da notificação")
    customer_session_id: Optional[str] = None
    terminal_id: Optional[str] = None
    product_id: Optional[int] = None
    status: NotificationStatus = Field(..., description="Notification status / Status da notificação")
    is_read: bool = Field(default=False, description="Read status / Status de leitura")
    is_acknowledged: bool = Field(default=False, description="Acknowledged status / Status de reconhecimento")
    assigned_to: Optional[str] = None
    assigned_at: Optional[datetime] = None
    response_time: Optional[int] = Field(None, description="Response time in seconds / Tempo de resposta em segundos")
    completion_time: Optional[int] = Field(None, description="Completion time in seconds / Tempo de conclusão em segundos")
    staff_notes: Optional[str] = None
    delivery_attempts: int = Field(default=0, description="Number of delivery attempts / Número de tentativas de entrega")
    last_delivery_attempt: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    read_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    expires_at: Optional[datetime] = None
    is_expired: bool = Field(default=False, description="Expiration status / Status de expiração")

    class Config:
        from_attributes = True


class NotificationList(BaseModel):
    """
    Schema for notification list response / Esquema para resposta de lista de notificações
    """
    notifications: List[Notification]
    total: int = Field(..., description="Total number of notifications / Número total de notificações")
    page: int = Field(..., description="Current page / Página atual")
    per_page: int = Field(..., description="Items per page / Itens por página")
    total_pages: int = Field(..., description="Total number of pages / Número total de páginas")


class NotificationStats(BaseModel):
    """
    Schema for notification statistics / Esquema para estatísticas de notificações
    """
    pending_notifications: int = Field(..., description="Number of pending notifications / Número de notificações pendentes")
    completed_notifications: int = Field(..., description="Number of completed notifications / Número de notificações concluídas")
    average_response_time: float = Field(..., description="Average response time in seconds / Tempo médio de resposta em segundos")
    average_completion_time: float = Field(..., description="Average completion time in seconds / Tempo médio de conclusão em segundos")


class NotificationFilter(BaseModel):
    """
    Schema for notification filtering / Esquema para filtragem de notificações
    """
    type: Optional[NotificationType] = None
    status: Optional[NotificationStatus] = None
    priority: Optional[NotificationPriority] = None
    assigned_to: Optional[str] = None
    customer_session_id: Optional[str] = None
    terminal_id: Optional[str] = None
    product_id: Optional[int] = None
    is_read: Optional[bool] = None
    is_acknowledged: Optional[bool] = None
    created_after: Optional[datetime] = None
    created_before: Optional[datetime] = None


class NotificationResponse(BaseModel):
    """
    Schema for notification response actions / Esquema para ações de resposta de notificação
    """
    notification_id: str = Field(..., description="Notification ID / ID da notificação")
    action: str = Field(..., description="Action taken / Ação tomada")
    staff_member: Optional[str] = Field(None, description="Staff member who took action / Funcionário que tomou a ação")
    notes: Optional[str] = Field(None, description="Additional notes / Notas adicionais")
    completion_time: Optional[int] = Field(None, description="Time to complete in seconds / Tempo para concluir em segundos")
