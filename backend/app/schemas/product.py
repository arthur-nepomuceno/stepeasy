"""
Product Schemas - StepEasy
Esquemas de Produto - StepEasy

This module defines Pydantic schemas for product-related API endpoints.
Este módulo define esquemas Pydantic para endpoints de API relacionados a produtos.
"""

from pydantic import BaseModel, Field, validator
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum


class ProductCategory(str, Enum):
    """
    Product category enumeration / Enumeração de categoria de produto
    """
    SNEAKERS = "sneakers"
    BOOTS = "boots"
    SANDALS = "sandals"
    HEELS = "heels"
    FLATS = "flats"
    ATHLETIC = "athletic"
    CASUAL = "casual"
    FORMAL = "formal"
    KIDS = "kids"


class ProductGender(str, Enum):
    """
    Product gender enumeration / Enumeração de gênero do produto
    """
    MEN = "men"
    WOMEN = "women"
    UNISEX = "unisex"
    KIDS = "kids"


class SizeType(str, Enum):
    """
    Size type enumeration / Enumeração de tipo de tamanho
    """
    NUMERIC = "numeric"
    LETTER = "letter"
    US = "us"
    EU = "eu"
    UK = "uk"
    BR = "br"


# Base schemas / Esquemas base
class ProductSizeBase(BaseModel):
    """
    Base schema for product size / Esquema base para tamanho do produto
    """
    size: str = Field(..., description="Size value / Valor do tamanho")
    size_type: SizeType = Field(default=SizeType.NUMERIC, description="Type of size / Tipo do tamanho")
    is_available: bool = Field(default=True, description="Availability status / Status de disponibilidade")
    stock_quantity: int = Field(default=0, ge=0, description="Stock quantity / Quantidade em estoque")


class ProductSizeCreate(ProductSizeBase):
    """
    Schema for creating product size / Esquema para criar tamanho do produto
    """
    pass


class ProductSize(ProductSizeBase):
    """
    Schema for product size response / Esquema para resposta de tamanho do produto
    """
    id: int
    product_id: int
    external_size_id: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    """
    Base schema for product / Esquema base para produto
    """
    name: str = Field(..., min_length=1, max_length=255, description="Product name / Nome do produto")
    brand: str = Field(..., min_length=1, max_length=100, description="Product brand / Marca do produto")
    model: str = Field(..., min_length=1, max_length=100, description="Product model / Modelo do produto")
    description: Optional[str] = Field(None, description="Product description / Descrição do produto")
    category: ProductCategory = Field(..., description="Product category / Categoria do produto")
    gender: ProductGender = Field(..., description="Product gender / Gênero do produto")
    color: str = Field(..., min_length=1, max_length=50, description="Product color / Cor do produto")
    material: Optional[str] = Field(None, max_length=100, description="Product material / Material do produto")
    price: float = Field(..., gt=0, description="Product price / Preço do produto")
    original_price: Optional[float] = Field(None, gt=0, description="Original price / Preço original")
    image_url: Optional[str] = Field(None, max_length=500, description="Main image URL / URL da imagem principal")
    thumbnail_url: Optional[str] = Field(None, max_length=500, description="Thumbnail image URL / URL da imagem miniatura")
    additional_images: Optional[List[str]] = Field(None, description="Additional image URLs / URLs de imagens adicionais")
    is_available: bool = Field(default=True, description="Availability status / Status de disponibilidade")
    is_featured: bool = Field(default=False, description="Featured product status / Status de produto em destaque")
    external_id: Optional[str] = Field(None, max_length=100, description="External system ID / ID do sistema externo")
    external_sku: Optional[str] = Field(None, max_length=100, description="External SKU / SKU externo")


class ProductCreate(ProductBase):
    """
    Schema for creating product / Esquema para criar produto
    """
    sizes: List[ProductSizeCreate] = Field(default_factory=list, description="Product sizes / Tamanhos do produto")


class ProductUpdate(BaseModel):
    """
    Schema for updating product / Esquema para atualizar produto
    """
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    brand: Optional[str] = Field(None, min_length=1, max_length=100)
    model: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = None
    category: Optional[ProductCategory] = None
    gender: Optional[ProductGender] = None
    color: Optional[str] = Field(None, min_length=1, max_length=50)
    material: Optional[str] = Field(None, max_length=100)
    price: Optional[float] = Field(None, gt=0)
    original_price: Optional[float] = Field(None, gt=0)
    image_url: Optional[str] = Field(None, max_length=500)
    thumbnail_url: Optional[str] = Field(None, max_length=500)
    additional_images: Optional[List[str]] = None
    is_available: Optional[bool] = None
    is_featured: Optional[bool] = None
    external_id: Optional[str] = Field(None, max_length=100)
    external_sku: Optional[str] = Field(None, max_length=100)


class Product(ProductBase):
    """
    Schema for product response / Esquema para resposta de produto
    """
    id: int
    sizes: List[ProductSize] = Field(default_factory=list, description="Available sizes / Tamanhos disponíveis")
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ProductList(BaseModel):
    """
    Schema for product list response / Esquema para resposta de lista de produtos
    """
    products: List[Product]
    total: int = Field(..., description="Total number of products / Número total de produtos")
    page: int = Field(..., description="Current page / Página atual")
    per_page: int = Field(..., description="Items per page / Itens por página")
    total_pages: int = Field(..., description="Total number of pages / Número total de páginas")


class ProductFilter(BaseModel):
    """
    Schema for product filtering / Esquema para filtragem de produtos
    """
    category: Optional[ProductCategory] = None
    gender: Optional[ProductGender] = None
    brand: Optional[str] = None
    color: Optional[str] = None
    min_price: Optional[float] = Field(None, ge=0)
    max_price: Optional[float] = Field(None, ge=0)
    is_available: Optional[bool] = None
    is_featured: Optional[bool] = None
    size: Optional[str] = None
    search_query: Optional[str] = None


class ProductSelectionBase(BaseModel):
    """
    Base schema for product selection / Esquema base para seleção de produto
    """
    product_id: int = Field(..., description="Product ID / ID do produto")
    selected_size: str = Field(..., description="Selected size / Tamanho selecionado")
    quantity: int = Field(default=1, ge=1, le=10, description="Quantity / Quantidade")


class ProductSelectionCreate(ProductSelectionBase):
    """
    Schema for creating product selection / Esquema para criar seleção de produto
    """
    customer_session_id: str = Field(..., description="Customer session ID / ID da sessão do cliente")


class ProductSelection(ProductSelectionBase):
    """
    Schema for product selection response / Esquema para resposta de seleção de produto
    """
    id: int
    customer_session_id: str
    status: str = Field(..., description="Selection status / Status da seleção")
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ProductSearchResult(BaseModel):
    """
    Schema for product search results / Esquema para resultados de busca de produtos
    """
    products: List[Product]
    total_results: int = Field(..., description="Total search results / Total de resultados da busca")
    search_query: str = Field(..., description="Search query used / Consulta de busca usada")
    filters_applied: Dict[str, Any] = Field(default_factory=dict, description="Applied filters / Filtros aplicados")
