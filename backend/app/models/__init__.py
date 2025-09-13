"""
Models Package - StepEasy
Pacote de Modelos - StepEasy

This package contains all database models for the StepEasy application.
Este pacote contém todos os modelos de banco de dados para a aplicação StepEasy.
"""

# Import all models to ensure they are registered with SQLAlchemy /
# Importar todos os modelos para garantir que sejam registrados no SQLAlchemy
from .product import Product, ProductSize, ProductSelection
from .customer import Customer, CustomerSession
from .terminal import Terminal, TerminalSession
from .notification import Notification

# Export all models / Exportar todos os modelos
__all__ = [
    "Product",
    "ProductSize", 
    "ProductSelection",
    "Customer",
    "CustomerSession",
    "Terminal",
    "TerminalSession",
    "Notification"
]
