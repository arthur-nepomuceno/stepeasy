"""
External API Service - StepEasy
Serviço de API Externa - StepEasy

This module handles integration with external product catalog systems.
Este módulo gerencia integração com sistemas externos de catálogo de produtos.
"""

import httpx
import asyncio
from typing import List, Optional, Dict, Any
from loguru import logger
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.product import Product, ProductSize
from app.schemas.product import ProductCreate, ProductSizeCreate


class ExternalAPIService:
    """
    External API service class / Classe de serviço de API externa
    
    Handles communication with external product catalog systems /
    Gerencia comunicação com sistemas externos de catálogo de produtos
    """
    
    def __init__(self):
        """
        Initialize external API service / Inicializar serviço de API externa
        """
        self.base_url = settings.EXTERNAL_PRODUCT_API_URL
        self.api_key = settings.EXTERNAL_API_KEY
        self.timeout = settings.EXTERNAL_API_TIMEOUT
        
        # HTTP client configuration / Configuração do cliente HTTP
        self.client = httpx.AsyncClient(
            timeout=self.timeout,
            headers={
                "Authorization": f"Bearer {self.api_key}" if self.api_key else None,
                "Content-Type": "application/json",
                "User-Agent": "StepEasy/1.0"
            }
        )
    
    async def sync_products(self, db: Session) -> Dict[str, Any]:
        """
        Sync products from external system / Sincronizar produtos do sistema externo
        
        Args:
            db: Database session / Sessão do banco de dados
            
        Returns:
            Dictionary with sync results / Dicionário com resultados da sincronização
        """
        try:
            if not self.base_url:
                logger.warning("External API URL not configured / URL da API externa não configurada")
                return {
                    "success": False,
                    "message": "External API not configured / API externa não configurada",
                    "synced": 0,
                    "errors": 0
                }
            
            # Fetch products from external API / Buscar produtos da API externa
            external_products = await self._fetch_external_products()
            
            if not external_products:
                logger.warning("No products received from external API / Nenhum produto recebido da API externa")
                return {
                    "success": True,
                    "message": "No products to sync / Nenhum produto para sincronizar",
                    "synced": 0,
                    "errors": 0
                }
            
            # Sync products to database / Sincronizar produtos para o banco
            sync_result = await self._sync_products_to_db(db, external_products)
            
            logger.info(f"Product sync completed: {sync_result['synced']} synced, {sync_result['errors']} errors / Sincronização de produtos concluída: {sync_result['synced']} sincronizados, {sync_result['errors']} erros")
            return sync_result
            
        except Exception as e:
            logger.error(f"Error syncing products / Erro ao sincronizar produtos: {str(e)}")
            return {
                "success": False,
                "message": f"Sync failed / Sincronização falhou: {str(e)}",
                "synced": 0,
                "errors": 1
            }
    
    async def _fetch_external_products(self) -> List[Dict[str, Any]]:
        """
        Fetch products from external API / Buscar produtos da API externa
        
        Returns:
            List of product data from external API / Lista de dados de produtos da API externa
        """
        try:
            # Make request to external API / Fazer requisição para API externa
            response = await self.client.get(f"{self.base_url}/products")
            response.raise_for_status()
            
            data = response.json()
            
            # Handle different response formats / Lidar com diferentes formatos de resposta
            if isinstance(data, dict):
                products = data.get("products", data.get("data", []))
            elif isinstance(data, list):
                products = data
            else:
                logger.error("Unexpected response format from external API / Formato de resposta inesperado da API externa")
                return []
            
            logger.info(f"Fetched {len(products)} products from external API / Buscados {len(products)} produtos da API externa")
            return products
            
        except httpx.HTTPError as e:
            logger.error(f"HTTP error fetching external products / Erro HTTP ao buscar produtos externos: {str(e)}")
            return []
        except Exception as e:
            logger.error(f"Error fetching external products / Erro ao buscar produtos externos: {str(e)}")
            return []
    
    async def _sync_products_to_db(
        self, 
        db: Session, 
        external_products: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Sync external products to database / Sincronizar produtos externos para o banco
        
        Args:
            db: Database session / Sessão do banco de dados
            external_products: List of external product data / Lista de dados de produtos externos
            
        Returns:
            Dictionary with sync results / Dicionário com resultados da sincronização
        """
        synced_count = 0
        error_count = 0
        
        try:
            for product_data in external_products:
                try:
                    # Transform external data to internal format / Transformar dados externos para formato interno
                    transformed_product = self._transform_external_product(product_data)
                    
                    # Check if product already exists / Verificar se produto já existe
                    existing_product = db.query(Product).filter(
                        Product.external_id == transformed_product["external_id"]
                    ).first()
                    
                    if existing_product:
                        # Update existing product / Atualizar produto existente
                        await self._update_existing_product(db, existing_product, transformed_product)
                    else:
                        # Create new product / Criar novo produto
                        await self._create_new_product(db, transformed_product)
                    
                    synced_count += 1
                    
                except Exception as e:
                    logger.error(f"Error syncing product {product_data.get('id', 'unknown')} / Erro ao sincronizar produto {product_data.get('id', 'unknown')}: {str(e)}")
                    error_count += 1
                    continue
            
            # Commit all changes / Confirmar todas as alterações
            db.commit()
            
            return {
                "success": True,
                "message": "Products synced successfully / Produtos sincronizados com sucesso",
                "synced": synced_count,
                "errors": error_count
            }
            
        except Exception as e:
            db.rollback()
            logger.error(f"Error syncing products to database / Erro ao sincronizar produtos para o banco: {str(e)}")
            return {
                "success": False,
                "message": f"Database sync failed / Sincronização do banco falhou: {str(e)}",
                "synced": synced_count,
                "errors": error_count + 1
            }
    
    def _transform_external_product(self, external_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Transform external product data to internal format / Transformar dados de produto externo para formato interno
        
        Args:
            external_data: External product data / Dados de produto externo
            
        Returns:
            Transformed product data / Dados de produto transformados
        """
        # Map external fields to internal fields / Mapear campos externos para campos internos
        transformed = {
            "name": external_data.get("name", external_data.get("title", "")),
            "brand": external_data.get("brand", external_data.get("manufacturer", "")),
            "model": external_data.get("model", external_data.get("sku", "")),
            "description": external_data.get("description", ""),
            "category": external_data.get("category", "casual"),
            "gender": external_data.get("gender", "unisex"),
            "color": external_data.get("color", ""),
            "material": external_data.get("material", ""),
            "price": float(external_data.get("price", 0)),
            "original_price": external_data.get("original_price"),
            "image_url": external_data.get("image_url", external_data.get("image", "")),
            "thumbnail_url": external_data.get("thumbnail_url", external_data.get("thumbnail", "")),
            "additional_images": external_data.get("additional_images", []),
            "is_available": external_data.get("is_available", True),
            "is_featured": external_data.get("is_featured", False),
            "external_id": str(external_data.get("id", "")),
            "external_sku": external_data.get("sku", ""),
            "sizes": self._transform_external_sizes(external_data.get("sizes", []))
        }
        
        return transformed
    
    def _transform_external_sizes(self, external_sizes: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Transform external size data to internal format / Transformar dados de tamanho externo para formato interno
        
        Args:
            external_sizes: External size data / Dados de tamanho externo
            
        Returns:
            Transformed size data / Dados de tamanho transformados
        """
        transformed_sizes = []
        
        for size_data in external_sizes:
            transformed_size = {
                "size": str(size_data.get("size", "")),
                "size_type": size_data.get("size_type", "numeric"),
                "is_available": size_data.get("is_available", True),
                "stock_quantity": size_data.get("stock_quantity", 0),
                "external_size_id": size_data.get("id")
            }
            transformed_sizes.append(transformed_size)
        
        return transformed_sizes
    
    async def _update_existing_product(
        self, 
        db: Session, 
        existing_product: Product, 
        transformed_data: Dict[str, Any]
    ):
        """
        Update existing product with external data / Atualizar produto existente com dados externos
        
        Args:
            db: Database session / Sessão do banco de dados
            existing_product: Existing product instance / Instância de produto existente
            transformed_data: Transformed product data / Dados de produto transformados
        """
        # Update product fields / Atualizar campos do produto
        for field, value in transformed_data.items():
            if field != "sizes" and hasattr(existing_product, field):
                setattr(existing_product, field, value)
        
        # Update sizes / Atualizar tamanhos
        if "sizes" in transformed_data:
            # Clear existing sizes / Limpar tamanhos existentes
            db.query(ProductSize).filter(ProductSize.product_id == existing_product.id).delete()
            
            # Add new sizes / Adicionar novos tamanhos
            for size_data in transformed_data["sizes"]:
                size = ProductSize(
                    product_id=existing_product.id,
                    **size_data
                )
                db.add(size)
    
    async def _create_new_product(self, db: Session, transformed_data: Dict[str, Any]):
        """
        Create new product from external data / Criar novo produto a partir de dados externos
        
        Args:
            db: Database session / Sessão do banco de dados
            transformed_data: Transformed product data / Dados de produto transformados
        """
        # Extract sizes data / Extrair dados de tamanhos
        sizes_data = transformed_data.pop("sizes", [])
        
        # Create product / Criar produto
        product = Product(**transformed_data)
        db.add(product)
        db.flush()  # Get product ID / Obter ID do produto
        
        # Create sizes / Criar tamanhos
        for size_data in sizes_data:
            size = ProductSize(
                product_id=product.id,
                **size_data
            )
            db.add(size)
    
    async def close(self):
        """
        Close HTTP client / Fechar cliente HTTP
        """
        await self.client.aclose()
