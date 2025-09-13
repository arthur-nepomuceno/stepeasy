"""
Products API - StepEasy
API de Produtos - StepEasy

This module contains all product-related API endpoints.
Este módulo contém todos os endpoints de API relacionados a produtos.
"""

from fastapi import APIRouter, Depends, HTTPException, Query, Path
from sqlalchemy.orm import Session
from typing import List, Optional
from loguru import logger

from app.database import get_db
from app.models.product import Product, ProductSize, ProductSelection
from app.schemas.product import (
    Product as ProductSchema,
    ProductCreate,
    ProductUpdate,
    ProductList,
    ProductFilter,
    ProductSelection as ProductSelectionSchema,
    ProductSelectionCreate,
    ProductSearchResult,
    ProductCategory,
    ProductGender
)
from app.services.product_service import ProductService
from app.services.external_api_service import ExternalAPIService

# Create router / Criar roteador
router = APIRouter()


@router.get("/", response_model=ProductList)
async def get_products(
    page: int = Query(1, ge=1, description="Page number / Número da página"),
    per_page: int = Query(20, ge=1, le=100, description="Items per page / Itens por página"),
    category: Optional[ProductCategory] = Query(None, description="Filter by category / Filtrar por categoria"),
    gender: Optional[ProductGender] = Query(None, description="Filter by gender / Filtrar por gênero"),
    brand: Optional[str] = Query(None, description="Filter by brand / Filtrar por marca"),
    color: Optional[str] = Query(None, description="Filter by color / Filtrar por cor"),
    min_price: Optional[float] = Query(None, ge=0, description="Minimum price / Preço mínimo"),
    max_price: Optional[float] = Query(None, ge=0, description="Maximum price / Preço máximo"),
    is_available: Optional[bool] = Query(None, description="Filter by availability / Filtrar por disponibilidade"),
    is_featured: Optional[bool] = Query(None, description="Filter featured products / Filtrar produtos em destaque"),
    size: Optional[str] = Query(None, description="Filter by size / Filtrar por tamanho"),
    search: Optional[str] = Query(None, description="Search query / Consulta de busca"),
    db: Session = Depends(get_db)
):
    """
    Get products with filtering and pagination / Obter produtos com filtragem e paginação
    
    Returns a paginated list of products based on the provided filters /
    Retorna uma lista paginada de produtos baseada nos filtros fornecidos
    """
    try:
        # Create filter object / Criar objeto de filtro
        filters = ProductFilter(
            category=category,
            gender=gender,
            brand=brand,
            color=color,
            min_price=min_price,
            max_price=max_price,
            is_available=is_available,
            is_featured=is_featured,
            size=size,
            search_query=search
        )
        
        # Get products from service / Obter produtos do serviço
        product_service = ProductService(db)
        result = await product_service.get_products(
            page=page,
            per_page=per_page,
            filters=filters
        )
        
        logger.info(f"Retrieved {len(result['products'])} products / Recuperados {len(result['products'])} produtos")
        return ProductList(**result)
        
    except Exception as e:
        logger.error(f"Error retrieving products / Erro ao recuperar produtos: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.get("/search", response_model=ProductSearchResult)
async def search_products(
    q: str = Query(..., min_length=1, description="Search query / Consulta de busca"),
    page: int = Query(1, ge=1, description="Page number / Número da página"),
    per_page: int = Query(20, ge=1, le=100, description="Items per page / Itens por página"),
    category: Optional[ProductCategory] = Query(None, description="Filter by category / Filtrar por categoria"),
    gender: Optional[ProductGender] = Query(None, description="Filter by gender / Filtrar por gênero"),
    db: Session = Depends(get_db)
):
    """
    Search products by query / Buscar produtos por consulta
    
    Performs a text search on product names, brands, and descriptions /
    Realiza uma busca de texto em nomes, marcas e descrições de produtos
    """
    try:
        product_service = ProductService(db)
        result = await product_service.search_products(
            query=q,
            page=page,
            per_page=per_page,
            category=category,
            gender=gender
        )
        
        logger.info(f"Search '{q}' returned {result['total_results']} results / Busca '{q}' retornou {result['total_results']} resultados")
        return ProductSearchResult(**result)
        
    except Exception as e:
        logger.error(f"Error searching products / Erro ao buscar produtos: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.get("/featured", response_model=List[ProductSchema])
async def get_featured_products(
    limit: int = Query(10, ge=1, le=50, description="Number of featured products / Número de produtos em destaque"),
    db: Session = Depends(get_db)
):
    """
    Get featured products / Obter produtos em destaque
    
    Returns a list of featured products for homepage display /
    Retorna uma lista de produtos em destaque para exibição na página inicial
    """
    try:
        product_service = ProductService(db)
        products = await product_service.get_featured_products(limit=limit)
        
        logger.info(f"Retrieved {len(products)} featured products / Recuperados {len(products)} produtos em destaque")
        return products
        
    except Exception as e:
        logger.error(f"Error retrieving featured products / Erro ao recuperar produtos em destaque: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.get("/categories", response_model=List[str])
async def get_categories(db: Session = Depends(get_db)):
    """
    Get all available product categories / Obter todas as categorias de produtos disponíveis
    
    Returns a list of unique categories in the database /
    Retorna uma lista de categorias únicas no banco de dados
    """
    try:
        product_service = ProductService(db)
        categories = await product_service.get_categories()
        
        logger.info(f"Retrieved {len(categories)} categories / Recuperadas {len(categories)} categorias")
        return categories
        
    except Exception as e:
        logger.error(f"Error retrieving categories / Erro ao recuperar categorias: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.get("/brands", response_model=List[str])
async def get_brands(db: Session = Depends(get_db)):
    """
    Get all available product brands / Obter todas as marcas de produtos disponíveis
    
    Returns a list of unique brands in the database /
    Retorna uma lista de marcas únicas no banco de dados
    """
    try:
        product_service = ProductService(db)
        brands = await product_service.get_brands()
        
        logger.info(f"Retrieved {len(brands)} brands / Recuperadas {len(brands)} marcas")
        return brands
        
    except Exception as e:
        logger.error(f"Error retrieving brands / Erro ao recuperar marcas: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.get("/{product_id}", response_model=ProductSchema)
async def get_product(
    product_id: int = Path(..., description="Product ID / ID do produto"),
    db: Session = Depends(get_db)
):
    """
    Get product by ID / Obter produto por ID
    
    Returns detailed information about a specific product /
    Retorna informações detalhadas sobre um produto específico
    """
    try:
        product_service = ProductService(db)
        product = await product_service.get_product_by_id(product_id)
        
        if not product:
            raise HTTPException(status_code=404, detail="Product not found / Produto não encontrado")
        
        logger.info(f"Retrieved product {product_id} / Recuperado produto {product_id}")
        return product
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error retrieving product {product_id} / Erro ao recuperar produto {product_id}: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.get("/{product_id}/sizes", response_model=List[str])
async def get_product_sizes(
    product_id: int = Path(..., description="Product ID / ID do produto"),
    db: Session = Depends(get_db)
):
    """
    Get available sizes for a product / Obter tamanhos disponíveis para um produto
    
    Returns a list of available sizes for the specified product /
    Retorna uma lista de tamanhos disponíveis para o produto especificado
    """
    try:
        product_service = ProductService(db)
        sizes = await product_service.get_product_sizes(product_id)
        
        if sizes is None:
            raise HTTPException(status_code=404, detail="Product not found / Produto não encontrado")
        
        logger.info(f"Retrieved {len(sizes)} sizes for product {product_id} / Recuperados {len(sizes)} tamanhos para produto {product_id}")
        return sizes
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error retrieving sizes for product {product_id} / Erro ao recuperar tamanhos para produto {product_id}: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.post("/select", response_model=ProductSelectionSchema)
async def select_product(
    selection: ProductSelectionCreate,
    db: Session = Depends(get_db)
):
    """
    Select a product for trying on / Selecionar um produto para experimentar
    
    Creates a product selection that will notify store staff /
    Cria uma seleção de produto que notificará funcionários da loja
    """
    try:
        product_service = ProductService(db)
        selection_result = await product_service.select_product(selection)
        
        logger.info(f"Product {selection.product_id} selected by session {selection.customer_session_id} / Produto {selection.product_id} selecionado pela sessão {selection.customer_session_id}")
        return selection_result
        
    except Exception as e:
        logger.error(f"Error selecting product / Erro ao selecionar produto: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")


@router.get("/external/sync", response_model=dict)
async def sync_external_products(db: Session = Depends(get_db)):
    """
    Sync products from external system / Sincronizar produtos do sistema externo
    
    Fetches products from external API and updates local database /
    Busca produtos da API externa e atualiza banco de dados local
    """
    try:
        external_service = ExternalAPIService()
        sync_result = await external_service.sync_products(db)
        
        logger.info(f"External sync completed: {sync_result['synced']} products / Sincronização externa concluída: {sync_result['synced']} produtos")
        return sync_result
        
    except Exception as e:
        logger.error(f"Error syncing external products / Erro ao sincronizar produtos externos: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error / Erro interno do servidor")
