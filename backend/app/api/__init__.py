"""
API Package - StepEasy
Pacote de API - StepEasy

This package contains all API routers for the StepEasy application.
Este pacote contém todos os roteadores de API para a aplicação StepEasy.
"""

# Import all API routers / Importar todos os roteadores de API
from . import products, customers, terminals, notifications

# Export all routers / Exportar todos os roteadores
__all__ = [
    "products",
    "customers", 
    "terminals",
    "notifications"
]
