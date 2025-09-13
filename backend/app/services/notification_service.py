"""
Notification Service - StepEasy
Serviço de Notificação - StepEasy

This module contains business logic for notification operations.
Este módulo contém lógica de negócio para operações de notificações.
"""

from sqlalchemy.orm import Session
from sqlalchemy import and_, desc
from typing import List, Optional, Dict, Any
from datetime import datetime, timedelta
import uuid
from loguru import logger

from app.models.notification import Notification
from app.schemas.notification import (
    Notification as NotificationSchema,
    NotificationCreate,
    NotificationUpdate
)


class NotificationService:
    """
    Notification service class / Classe de serviço de notificação
    
    Handles all notification-related business logic /
    Gerencia toda a lógica de negócio relacionada a notificações
    """
    
    def __init__(self, db: Session):
        """
        Initialize notification service / Inicializar serviço de notificação
        
        Args:
            db: Database session / Sessão do banco de dados
        """
        self.db = db
    
    async def create_product_request_notification(
        self,
        product_id: int,
        size: str,
        customer_session_id: str,
        quantity: int = 1,
        terminal_id: Optional[str] = None
    ) -> NotificationSchema:
        """
        Create notification for product request / Criar notificação para solicitação de produto
        
        Args:
            product_id: Product ID / ID do produto
            size: Selected size / Tamanho selecionado
            customer_session_id: Customer session ID / ID da sessão do cliente
            quantity: Quantity requested / Quantidade solicitada
            terminal_id: Terminal ID / ID do terminal
            
        Returns:
            Created notification / Notificação criada
        """
        try:
            # Generate unique notification ID / Gerar ID único de notificação
            notification_id = str(uuid.uuid4())
            
            # Create notification / Criar notificação
            notification = Notification(
                notification_id=notification_id,
                type="product_request",
                customer_session_id=customer_session_id,
                terminal_id=terminal_id,
                product_id=product_id,
                title="Product Request / Solicitação de Produto",
                message=f"Customer requested product {product_id}, size {size}, quantity {quantity} / Cliente solicitou produto {product_id}, tamanho {size}, quantidade {quantity}",
                priority="normal",
                data={
                    "product_id": product_id,
                    "size": size,
                    "quantity": quantity,
                    "customer_session_id": customer_session_id
                },
                action_required=True,
                action_type="bring_products",
                status="pending",
                delivery_method="sound"
            )
            
            self.db.add(notification)
            self.db.commit()
            self.db.refresh(notification)
            
            logger.info(f"Product request notification created: {notification_id} / Notificação de solicitação de produto criada: {notification_id}")
            return NotificationSchema.from_orm(notification)
            
        except Exception as e:
            self.db.rollback()
            logger.error(f"Error creating product request notification / Erro ao criar notificação de solicitação de produto: {str(e)}")
            raise
    
    async def create_assistance_request_notification(
        self,
        customer_session_id: str,
        terminal_id: Optional[str] = None,
        message: Optional[str] = None
    ) -> NotificationSchema:
        """
        Create notification for assistance request / Criar notificação para solicitação de assistência
        
        Args:
            customer_session_id: Customer session ID / ID da sessão do cliente
            terminal_id: Terminal ID / ID do terminal
            message: Optional custom message / Mensagem personalizada opcional
            
        Returns:
            Created notification / Notificação criada
        """
        try:
            # Generate unique notification ID / Gerar ID único de notificação
            notification_id = str(uuid.uuid4())
            
            # Create notification / Criar notificação
            notification = Notification(
                notification_id=notification_id,
                type="assistance_request",
                customer_session_id=customer_session_id,
                terminal_id=terminal_id,
                title="Assistance Request / Solicitação de Assistência",
                message=message or f"Customer at session {customer_session_id} needs assistance / Cliente na sessão {customer_session_id} precisa de assistência",
                priority="high",
                data={
                    "customer_session_id": customer_session_id,
                    "terminal_id": terminal_id
                },
                action_required=True,
                action_type="customer_assistance",
                status="pending",
                delivery_method="sound"
            )
            
            self.db.add(notification)
            self.db.commit()
            self.db.refresh(notification)
            
            logger.info(f"Assistance request notification created: {notification_id} / Notificação de solicitação de assistência criada: {notification_id}")
            return NotificationSchema.from_orm(notification)
            
        except Exception as e:
            self.db.rollback()
            logger.error(f"Error creating assistance request notification / Erro ao criar notificação de solicitação de assistência: {str(e)}")
            raise
    
    async def create_system_alert_notification(
        self,
        title: str,
        message: str,
        priority: str = "normal",
        data: Optional[Dict[str, Any]] = None
    ) -> NotificationSchema:
        """
        Create system alert notification / Criar notificação de alerta do sistema
        
        Args:
            title: Notification title / Título da notificação
            message: Notification message / Mensagem da notificação
            priority: Notification priority / Prioridade da notificação
            data: Optional additional data / Dados adicionais opcionais
            
        Returns:
            Created notification / Notificação criada
        """
        try:
            # Generate unique notification ID / Gerar ID único de notificação
            notification_id = str(uuid.uuid4())
            
            # Create notification / Criar notificação
            notification = Notification(
                notification_id=notification_id,
                type="system_alert",
                title=title,
                message=message,
                priority=priority,
                data=data or {},
                action_required=False,
                status="pending",
                delivery_method="visual"
            )
            
            self.db.add(notification)
            self.db.commit()
            self.db.refresh(notification)
            
            logger.info(f"System alert notification created: {notification_id} / Notificação de alerta do sistema criada: {notification_id}")
            return NotificationSchema.from_orm(notification)
            
        except Exception as e:
            self.db.rollback()
            logger.error(f"Error creating system alert notification / Erro ao criar notificação de alerta do sistema: {str(e)}")
            raise
    
    async def get_pending_notifications(self, limit: int = 50) -> List[NotificationSchema]:
        """
        Get pending notifications / Obter notificações pendentes
        
        Args:
            limit: Maximum number of notifications / Número máximo de notificações
            
        Returns:
            List of pending notifications / Lista de notificações pendentes
        """
        try:
            notifications = self.db.query(Notification).filter(
                and_(
                    Notification.status == "pending",
                    Notification.is_expired == False
                )
            ).order_by(desc(Notification.priority), Notification.created_at).limit(limit).all()
            
            return [NotificationSchema.from_orm(notification) for notification in notifications]
            
        except Exception as e:
            logger.error(f"Error getting pending notifications / Erro ao obter notificações pendentes: {str(e)}")
            raise
    
    async def mark_notification_as_read(
        self, 
        notification_id: str, 
        staff_member: Optional[str] = None
    ) -> Optional[NotificationSchema]:
        """
        Mark notification as read / Marcar notificação como lida
        
        Args:
            notification_id: Notification ID / ID da notificação
            staff_member: Staff member who read the notification / Funcionário que leu a notificação
            
        Returns:
            Updated notification or None / Notificação atualizada ou None
        """
        try:
            notification = self.db.query(Notification).filter(
                Notification.notification_id == notification_id
            ).first()
            
            if not notification:
                return None
            
            notification.is_read = True
            notification.read_at = datetime.utcnow()
            if staff_member:
                notification.assigned_to = staff_member
                notification.assigned_at = datetime.utcnow()
            
            self.db.commit()
            self.db.refresh(notification)
            
            logger.info(f"Notification {notification_id} marked as read / Notificação {notification_id} marcada como lida")
            return NotificationSchema.from_orm(notification)
            
        except Exception as e:
            self.db.rollback()
            logger.error(f"Error marking notification as read / Erro ao marcar notificação como lida: {str(e)}")
            raise
    
    async def complete_notification(
        self, 
        notification_id: str, 
        staff_notes: Optional[str] = None
    ) -> Optional[NotificationSchema]:
        """
        Mark notification as completed / Marcar notificação como concluída
        
        Args:
            notification_id: Notification ID / ID da notificação
            staff_notes: Optional staff notes / Notas opcionais do funcionário
            
        Returns:
            Updated notification or None / Notificação atualizada ou None
        """
        try:
            notification = self.db.query(Notification).filter(
                Notification.notification_id == notification_id
            ).first()
            
            if not notification:
                return None
            
            notification.status = "completed"
            notification.completed_at = datetime.utcnow()
            notification.is_acknowledged = True
            
            if staff_notes:
                notification.staff_notes = staff_notes
            
            # Calculate completion time / Calcular tempo de conclusão
            if notification.created_at:
                completion_time = (datetime.utcnow() - notification.created_at).total_seconds()
                notification.completion_time = int(completion_time)
            
            self.db.commit()
            self.db.refresh(notification)
            
            logger.info(f"Notification {notification_id} completed / Notificação {notification_id} concluída")
            return NotificationSchema.from_orm(notification)
            
        except Exception as e:
            self.db.rollback()
            logger.error(f"Error completing notification / Erro ao concluir notificação: {str(e)}")
            raise
    
    async def get_notification_stats(self) -> Dict[str, Any]:
        """
        Get notification statistics / Obter estatísticas de notificações
        
        Returns:
            Dictionary with notification stats / Dicionário com estatísticas de notificações
        """
        try:
            # Get counts by status / Obter contagens por status
            pending_count = self.db.query(Notification).filter(
                Notification.status == "pending"
            ).count()
            
            completed_count = self.db.query(Notification).filter(
                Notification.status == "completed"
            ).count()
            
            # Get average response time / Obter tempo médio de resposta
            avg_response_time = self.db.query(func.avg(Notification.response_time)).filter(
                Notification.response_time.isnot(None)
            ).scalar() or 0
            
            # Get average completion time / Obter tempo médio de conclusão
            avg_completion_time = self.db.query(func.avg(Notification.completion_time)).filter(
                Notification.completion_time.isnot(None)
            ).scalar() or 0
            
            return {
                "pending_notifications": pending_count,
                "completed_notifications": completed_count,
                "average_response_time": round(avg_response_time, 2),
                "average_completion_time": round(avg_completion_time, 2)
            }
            
        except Exception as e:
            logger.error(f"Error getting notification stats / Erro ao obter estatísticas de notificações: {str(e)}")
            raise
