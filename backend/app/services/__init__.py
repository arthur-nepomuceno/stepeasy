"""
Services Package - StepEasy
Pacote de Serviços - StepEasy

This package contains all business logic services for the StepEasy application.
Este pacote contém todos os serviços de lógica de negócio para a aplicação StepEasy.
"""

# Import all services / Importar todos os serviços
from .product_service import ProductService
from .customer_service import CustomerService
from .terminal_service import TerminalService
from .notification_service import NotificationService
from .external_api_service import ExternalAPIService

# Export all services / Exportar todos os serviços
__all__ = [
    "ProductService",
    "CustomerService",
    "TerminalService", 
    "NotificationService",
    "ExternalAPIService"
]
