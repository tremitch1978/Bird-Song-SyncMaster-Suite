import os
from dataclasses import dataclass
from typing import Optional

@dataclass
class MarketplaceConfig:
    """Configuration class for marketplace API credentials"""
    
    # Amazon MWS/SP-API Configuration
    amazon_access_key: Optional[str] = None
    amazon_secret_key: Optional[str] = None
    amazon_seller_id: Optional[str] = None
    amazon_marketplace_id: Optional[str] = None
    amazon_region: str = 'us-east-1'
    
    # eBay API Configuration
    ebay_app_id: Optional[str] = None
    ebay_dev_id: Optional[str] = None
    ebay_cert_id: Optional[str] = None
    ebay_token: Optional[str] = None
    ebay_site_id: int = 0  # 0 for US
    
    # Shopify API Configuration
    shopify_shop_name: Optional[str] = None
    shopify_access_token: Optional[str] = None
    shopify_api_version: str = '2023-10'
    
    def __post_init__(self):
        """Load configuration from environment variables"""
        # Amazon configuration
        self.amazon_access_key = os.getenv('AMAZON_ACCESS_KEY', self.amazon_access_key)
        self.amazon_secret_key = os.getenv('AMAZON_SECRET_KEY', self.amazon_secret_key)
        self.amazon_seller_id = os.getenv('AMAZON_SELLER_ID', self.amazon_seller_id)
        self.amazon_marketplace_id = os.getenv('AMAZON_MARKETPLACE_ID', 'ATVPDKIKX0DER')  # US marketplace
        
        # eBay configuration
        self.ebay_app_id = os.getenv('EBAY_APP_ID', self.ebay_app_id)
        self.ebay_dev_id = os.getenv('EBAY_DEV_ID', self.ebay_dev_id)
        self.ebay_cert_id = os.getenv('EBAY_CERT_ID', self.ebay_cert_id)
        self.ebay_token = os.getenv('EBAY_TOKEN', self.ebay_token)
        
        # Shopify configuration
        self.shopify_shop_name = os.getenv('SHOPIFY_SHOP_NAME', self.shopify_shop_name)
        self.shopify_access_token = os.getenv('SHOPIFY_ACCESS_TOKEN', self.shopify_access_token)
    
    def is_amazon_configured(self) -> bool:
        """Check if Amazon API is properly configured"""
        return all([
            self.amazon_access_key,
            self.amazon_secret_key,
            self.amazon_seller_id,
            self.amazon_marketplace_id
        ])
    
    def is_ebay_configured(self) -> bool:
        """Check if eBay API is properly configured"""
        return all([
            self.ebay_app_id,
            self.ebay_dev_id,
            self.ebay_cert_id,
            self.ebay_token
        ])
    
    def is_shopify_configured(self) -> bool:
        """Check if Shopify API is properly configured"""
        return all([
            self.shopify_shop_name,
            self.shopify_access_token
        ])
    
    def get_amazon_config(self) -> dict:
        """Get Amazon API configuration as dictionary"""
        return {
            'access_key': self.amazon_access_key,
            'secret_key': self.amazon_secret_key,
            'seller_id': self.amazon_seller_id,
            'marketplace_id': self.amazon_marketplace_id,
            'region': self.amazon_region
        }
    
    def get_ebay_config(self) -> dict:
        """Get eBay API configuration as dictionary"""
        return {
            'app_id': self.ebay_app_id,
            'dev_id': self.ebay_dev_id,
            'cert_id': self.ebay_cert_id,
            'token': self.ebay_token,
            'site_id': self.ebay_site_id
        }
    
    def get_shopify_config(self) -> dict:
        """Get Shopify API configuration as dictionary"""
        return {
            'shop_name': self.shopify_shop_name,
            'access_token': self.shopify_access_token,
            'api_version': self.shopify_api_version
        }

# Global configuration instance
marketplace_config = MarketplaceConfig()

# Mock API credentials for development/testing
MOCK_CREDENTIALS = {
    'amazon': {
        'access_key': 'AKIAIOSFODNN7EXAMPLE',
        'secret_key': 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
        'seller_id': 'A1EXAMPLE123456',
        'marketplace_id': 'ATVPDKIKX0DER'
    },
    'ebay': {
        'app_id': 'YourAppI-d123-4567-8901-234567890123',
        'dev_id': 'your-dev-id-here',
        'cert_id': 'your-cert-id-here',
        'token': 'AgAAAA**AQAAAA**aAAAAA**example-token'
    },
    'shopify': {
        'shop_name': 'your-shop-name',
        'access_token': 'shpat_example123456789abcdef',
        'api_version': '2023-10'
    }
}

def get_marketplace_status():
    """Get the configuration status of all marketplaces"""
    return {
        'amazon': {
            'configured': marketplace_config.is_amazon_configured(),
            'status': 'ready' if marketplace_config.is_amazon_configured() else 'needs_configuration',
            'required_fields': ['access_key', 'secret_key', 'seller_id', 'marketplace_id']
        },
        'ebay': {
            'configured': marketplace_config.is_ebay_configured(),
            'status': 'ready' if marketplace_config.is_ebay_configured() else 'needs_configuration',
            'required_fields': ['app_id', 'dev_id', 'cert_id', 'token']
        },
        'shopify': {
            'configured': marketplace_config.is_shopify_configured(),
            'status': 'ready' if marketplace_config.is_shopify_configured() else 'needs_configuration',
            'required_fields': ['shop_name', 'access_token']
        }
    }
