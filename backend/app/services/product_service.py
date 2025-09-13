"""
Product Service - StepEasy
Serviço de Produto - StepEasy

This module contains business logic for product operations.
Este módulo contém lógica de negócio para operações de produtos.
"""

from sqlalchemy.orm import Session
from sqlalchemy import and_, or_, func, desc
from typing import List, Optional, Dict, Any
from loguru import logger

from app.models.product import Product, ProductSize, ProductSelection
from app.schemas.product import (
    Product as ProductSchema,
    ProductCreate,
    ProductUpdate,
    ProductFilter,
    ProductSelectionCreate,
    ProductSelection as ProductSelectionSchema
)
from app.services.notification_service import NotificationService


class ProductService:
    """
    Product service class / Classe de serviço de produto
    
    Handles all product-related business logic /
    Gerencia toda a lógica de negócio relacionada a produtos
    """
    
    def __init__(self, db: Session):
        """
        Initialize product service / Inicializar serviço de produto
        
        Args:
            db: Database session / Sessão do banco de dados
        """
        self.db = db
        self.notification_service = NotificationService(db)
    
    async def get_products(
        self, 
        page: int = 1, 
        per_page: int = 20, 
        filters: Optional[ProductFilter] = None
    ) -> Dict[str, Any]:
        """
        Get products with filtering and pagination / Obter produtos com filtragem e paginação
        
        Args:
            page: Page number / Número da página
            per_page: Items per page / Itens por página
            filters: Product filters / Filtros de produto
            
        Returns:
            Dict containing products and pagination info / Dict contendo produtos e info de paginação
        """
        try:
            # Build query / Construir consulta
            query = self.db.query(Product)
            
            # Apply filters / Aplicar filtros
            if filters:
                query = self._apply_filters(query, filters)
            
            # Get total count / Obter contagem total
            total = query.count()
            
            # Apply pagination / Aplicar paginação
            offset = (page - 1) * per_page
            products = query.offset(offset).limit(per_page).all()
            
            # Convert to schemas / Converter para schemas
            product_schemas = [ProductSchema.from_orm(product) for product in products]
            
            # Calculate total pages / Calcular total de páginas
            total_pages = (total + per_page - 1) // per_page
            
            return {
                "products": product_schemas,
                "total": total,
                "page": page,
                "per_page": per_page,
                "total_pages": total_pages
            }
            
        except Exception as e:
            logger.error(f"Error getting products / Erro ao obter produtos: {str(e)}")
            raise
    
    def _apply_filters(self, query, filters: ProductFilter):
        """
        Apply filters to product query / Aplicar filtros à consulta de produtos
        
        Args:
            query: SQLAlchemy query / Consulta SQLAlchemy
            filters: Product filters / Filtros de produto
            
        Returns:
            Filtered query / Consulta filtrada
        """
        # Category filter / Filtro de categoria
        if filters.category:
            query = query.filter(Product.category == filters.category)
        
        # Gender filter / Filtro de gênero
        if filters.gender:
            query = query.filter(Product.gender == filters.gender)
        
        # Brand filter / Filtro de marca
        if filters.brand:
            query = query.filter(Product.brand.ilike(f"%{filters.brand}%"))
        
        # Color filter / Filtro de cor
        if filters.color:
            query = query.filter(Product.color.ilike(f"%{filters.color}%"))
        
        # Price range filter / Filtro de faixa de preço
        if filters.min_price is not None:
            query = query.filter(Product.price >= filters.min_price)
        if filters.max_price is not None:
            query = query.filter(Product.price <= filters.max_price)
        
        # Availability filter / Filtro de disponibilidade
        if filters.is_available is not None:
            query = query.filter(Product.is_available == filters.is_available)
        
        # Featured filter / Filtro de destaque
        if filters.is_featured is not None:
            query = query.filter(Product.is_featured == filters.is_featured)
        
        # Size filter / Filtro de tamanho
        if filters.size:
            query = query.join(ProductSize).filter(
                and_(
                    ProductSize.size == filters.size,
                    ProductSize.is_available == True
                )
            )
        
        # Search query filter / Filtro de consulta de busca
        if filters.search_query:
            search_term = f"%{filters.search_query}%"
            query = query.filter(
                or_(
                    Product.name.ilike(search_term),
                    Product.brand.ilike(search_term),
                    Product.model.ilike(search_term),
                    Product.description.ilike(search_term)
                )
            )
        
        return query
    
    async def search_products(
        self, 
        query: str, 
        page: int = 1, 
        per_page: int = 20,
        category: Optional[str] = None,
        gender: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Search products by text query / Buscar produtos por consulta de texto
        
        Args:
            query: Search query / Consulta de busca
            page: Page number / Número da página
            per_page: Items per page / Itens por página
            category: Optional category filter / Filtro opcional de categoria
            gender: Optional gender filter / Filtro opcional de gênero
            
        Returns:
            Dict containing search results / Dict contendo resultados da busca
        """
        try:
            # Build search query / Construir consulta de busca
            search_term = f"%{query}%"
            db_query = self.db.query(Product).filter(
                or_(
                    Product.name.ilike(search_term),
                    Product.brand.ilike(search_term),
                    Product.model.ilike(search_term),
                    Product.description.ilike(search_term)
                )
            )
            
            # Apply additional filters / Aplicar filtros adicionais
            if category:
                db_query = db_query.filter(Product.category == category)
            if gender:
                db_query = db_query.filter(Product.gender == gender)
            
            # Get total count / Obter contagem total
            total_results = db_query.count()
            
            # Apply pagination / Aplicar paginação
            offset = (page - 1) * per_page
            products = db_query.offset(offset).limit(per_page).all()
            
            # Convert to schemas / Converter para schemas
            product_schemas = [ProductSchema.from_orm(product) for product in products]
            
            return {
                "products": product_schemas,
                "total_results": total_results,
                "search_query": query,
                "filters_applied": {
                    "category": category,
                    "gender": gender
                }
            }
            
        except Exception as e:
            logger.error(f"Error searching products / Erro ao buscar produtos: {str(e)}")
            raise
    
    async def get_featured_products(self, limit: int = 10) -> List[ProductSchema]:
        """
        Get featured products / Obter produtos em destaque
        
        Args:
            limit: Maximum number of products / Número máximo de produtos
            
        Returns:
            List of featured products / Lista de produtos em destaque
        """
        try:
            products = self.db.query(Product).filter(
                and_(
                    Product.is_featured == True,
                    Product.is_available == True
                )
            ).order_by(desc(Product.created_at)).limit(limit).all()
            
            return [ProductSchema.from_orm(product) for product in products]
            
        except Exception as e:
            logger.error(f"Error getting featured products / Erro ao obter produtos em destaque: {str(e)}")
            raise
    
    async def get_categories(self) -> List[str]:
        """
        Get all available categories / Obter todas as categorias disponíveis
        
        Returns:
            List of unique categories / Lista de categorias únicas
        """
        try:
            categories = self.db.query(Product.category).distinct().all()
            return [category[0] for category in categories]
            
        except Exception as e:
            logger.error(f"Error getting categories / Erro ao obter categorias: {str(e)}")
            raise
    
    async def get_brands(self) -> List[str]:
        """
        Get all available brands / Obter todas as marcas disponíveis
        
        Returns:
            List of unique brands / Lista de marcas únicas
        """
        try:
            brands = self.db.query(Product.brand).distinct().all()
            return [brand[0] for brand in brands]
            
        except Exception as e:
            logger.error(f"Error getting brands / Erro ao obter marcas: {str(e)}")
            raise
    
    async def get_product_by_id(self, product_id: int) -> Optional[ProductSchema]:
        """
        Get product by ID / Obter produto por ID
        
        Args:
            product_id: Product ID / ID do produto
            
        Returns:
            Product schema or None / Schema do produto ou None
        """
        try:
            product = self.db.query(Product).filter(Product.id == product_id).first()
            if product:
                return ProductSchema.from_orm(product)
            return None
            
        except Exception as e:
            logger.error(f"Error getting product {product_id} / Erro ao obter produto {product_id}: {str(e)}")
            raise
    
    async def get_product_sizes(self, product_id: int) -> Optional[List[str]]:
        """
        Get available sizes for a product / Obter tamanhos disponíveis para um produto
        
        Args:
            product_id: Product ID / ID do produto
            
        Returns:
            List of available sizes or None / Lista de tamanhos disponíveis ou None
        """
        try:
            # Check if product exists / Verificar se produto existe
            product = self.db.query(Product).filter(Product.id == product_id).first()
            if not product:
                return None
            
            # Get available sizes / Obter tamanhos disponíveis
            sizes = self.db.query(ProductSize.size).filter(
                and_(
                    ProductSize.product_id == product_id,
                    ProductSize.is_available == True
                )
            ).all()
            
            return [size[0] for size in sizes]
            
        except Exception as e:
            logger.error(f"Error getting sizes for product {product_id} / Erro ao obter tamanhos para produto {product_id}: {str(e)}")
            raise
    
    async def select_product(self, selection: ProductSelectionCreate) -> ProductSelectionSchema:
        """
        Select a product for trying on / Selecionar um produto para experimentar
        
        Args:
            selection: Product selection data / Dados de seleção de produto
            
        Returns:
            Created product selection / Seleção de produto criada
        """
        try:
            # Verify product exists and size is available / Verificar se produto existe e tamanho está disponível
            product = self.db.query(Product).filter(Product.id == selection.product_id).first()
            if not product:
                raise ValueError("Product not found / Produto não encontrado")
            
            size = self.db.query(ProductSize).filter(
                and_(
                    ProductSize.product_id == selection.product_id,
                    ProductSize.size == selection.selected_size,
                    ProductSize.is_available == True
                )
            ).first()
            
            if not size:
                raise ValueError("Size not available / Tamanho não disponível")
            
            # Create product selection / Criar seleção de produto
            db_selection = ProductSelection(
                product_id=selection.product_id,
                customer_session_id=selection.customer_session_id,
                selected_size=selection.selected_size,
                quantity=selection.quantity,
                status="selected"
            )
            
            self.db.add(db_selection)
            self.db.commit()
            self.db.refresh(db_selection)
            
            # Create notification for store staff / Criar notificação para funcionários da loja
            await self.notification_service.create_product_request_notification(
                product_id=selection.product_id,
                size=selection.selected_size,
                customer_session_id=selection.customer_session_id,
                quantity=selection.quantity
            )
            
            logger.info(f"Product {selection.product_id} selected successfully / Produto {selection.product_id} selecionado com sucesso")
            return ProductSelectionSchema.from_orm(db_selection)
            
        except Exception as e:
            self.db.rollback()
            logger.error(f"Error selecting product / Erro ao selecionar produto: {str(e)}")
            raise
