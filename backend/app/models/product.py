"""
Product Model - StepEasy
Modelo de Produto - StepEasy

This module defines the Product database model.
Este módulo define o modelo de banco de dados do Produto.
"""

from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Product(Base):
    """
    Product model / Modelo de produto
    
    Represents a shoe product in the store catalog /
    Representa um produto de calçado no catálogo da loja
    """
    __tablename__ = "products"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Basic product information / Informações básicas do produto
    name = Column(String(255), nullable=False, index=True)
    brand = Column(String(100), nullable=False, index=True)
    model = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    
    # Product details / Detalhes do produto
    category = Column(String(50), nullable=False, index=True)  # sneakers, boots, sandals, etc.
    gender = Column(String(20), nullable=False, index=True)    # men, women, unisex, kids
    color = Column(String(50), nullable=False)
    material = Column(String(100), nullable=True)
    
    # Pricing / Preços
    price = Column(Float, nullable=False)
    original_price = Column(Float, nullable=True)  # For discounts / Para descontos
    
    # Images / Imagens
    image_url = Column(String(500), nullable=True)
    thumbnail_url = Column(String(500), nullable=True)
    additional_images = Column(Text, nullable=True)  # JSON array of image URLs
    
    # Availability / Disponibilidade
    is_available = Column(Boolean, default=True, nullable=False)
    is_featured = Column(Boolean, default=False, nullable=False)
    
    # External system integration / Integração com sistema externo
    external_id = Column(String(100), nullable=True, unique=True, index=True)
    external_sku = Column(String(100), nullable=True, index=True)
    
    # Timestamps / Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships / Relacionamentos
    sizes = relationship("ProductSize", back_populates="product", cascade="all, delete-orphan")
    selections = relationship("ProductSelection", back_populates="product")


class ProductSize(Base):
    """
    Product size model / Modelo de tamanho do produto
    
    Represents available sizes for a product /
    Representa tamanhos disponíveis para um produto
    """
    __tablename__ = "product_sizes"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Foreign key to product / Chave estrangeira para produto
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    
    # Size information / Informações de tamanho
    size = Column(String(10), nullable=False)  # 35, 36, 37, etc. or S, M, L, etc.
    size_type = Column(String(20), nullable=False, default="numeric")  # numeric, letter, etc.
    
    # Availability / Disponibilidade
    is_available = Column(Boolean, default=True, nullable=False)
    stock_quantity = Column(Integer, default=0, nullable=False)
    
    # External system integration / Integração com sistema externo
    external_size_id = Column(String(100), nullable=True)
    
    # Timestamps / Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships / Relacionamentos
    product = relationship("Product", back_populates="sizes")


class ProductSelection(Base):
    """
    Product selection model / Modelo de seleção de produto
    
    Represents a customer's selection of products /
    Representa a seleção de produtos de um cliente
    """
    __tablename__ = "product_selections"
    
    # Primary key / Chave primária
    id = Column(Integer, primary_key=True, index=True)
    
    # Foreign keys / Chaves estrangeiras
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    customer_session_id = Column(String(100), nullable=False, index=True)
    
    # Selection details / Detalhes da seleção
    selected_size = Column(String(10), nullable=False)
    quantity = Column(Integer, default=1, nullable=False)
    
    # Status / Status
    status = Column(String(20), default="selected", nullable=False)  # selected, requested, served, cancelled
    
    # Timestamps / Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships / Relacionamentos
    product = relationship("Product", back_populates="selections")
