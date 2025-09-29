from flask import Blueprint, jsonify, request, render_template_string
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
import json

api_docs_bp = Blueprint('api_docs', __name__)

# API Documentation Data
API_DOCUMENTATION = {
    "info": {
        "title": "Bird Song SyncMaster API",
        "version": "1.0.0",
        "description": "Enterprise-grade marketplace management API with advanced features",
        "contact": {
            "name": "Bird Song Support",
            "email": "support@birdsong.com"
        }
    },
    "servers": [
        {
            "url": "https://api.birdsong.com/v1",
            "description": "Production server"
        },
        {
            "url": "https://staging-api.birdsong.com/v1",
            "description": "Staging server"
        }
    ],
    "authentication": {
        "type": "Bearer Token (JWT)",
        "description": "Include JWT token in Authorization header: 'Bearer <token>'",
        "endpoints": {
            "login": "/api/auth/login",
            "register": "/api/auth/register",
            "refresh": "/api/auth/refresh"
        }
    },
    "endpoints": {
        "authentication": {
            "POST /api/auth/login": {
                "description": "Authenticate user and get JWT token",
                "parameters": {
                    "email": "string (required)",
                    "password": "string (required)"
                },
                "response": {
                    "success": "boolean",
                    "access_token": "string",
                    "user": "object"
                },
                "example": {
                    "request": {
                        "email": "user@example.com",
                        "password": "password123"
                    },
                    "response": {
                        "success": True,
                        "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
                        "user": {
                            "id": 1,
                            "email": "user@example.com",
                            "role": "admin"
                        }
                    }
                }
            }
        },
        "products": {
            "GET /api/marketplace/products": {
                "description": "Get all products with marketplace integration status",
                "authentication": "required",
                "parameters": {
                    "page": "integer (optional, default: 1)",
                    "limit": "integer (optional, default: 50)",
                    "category": "string (optional)",
                    "search": "string (optional)"
                },
                "response": {
                    "success": "boolean",
                    "products": "array",
                    "total": "integer",
                    "page": "integer",
                    "pages": "integer"
                },
                "example": {
                    "response": {
                        "success": True,
                        "products": [
                            {
                                "id": 1,
                                "name": "Wireless Headphones",
                                "sku": "WH-001",
                                "price": 99.99,
                                "quantity": 50,
                                "category": "Electronics",
                                "marketplace_a_id": "B08XYZ123",
                                "marketplace_b_id": "123456789",
                                "marketplace_c_id": "prod_abc123"
                            }
                        ],
                        "total": 1,
                        "page": 1,
                        "pages": 1
                    }
                }
            },
            "POST /api/marketplace/products": {
                "description": "Create a new product",
                "authentication": "required",
                "parameters": {
                    "name": "string (required)",
                    "description": "string (optional)",
                    "sku": "string (required, unique)",
                    "price": "number (required)",
                    "cost": "number (optional)",
                    "quantity": "integer (optional, default: 0)",
                    "category": "string (optional)",
                    "marketplace_a_id": "string (optional)",
                    "marketplace_b_id": "string (optional)",
                    "marketplace_c_id": "string (optional)"
                },
                "response": {
                    "success": "boolean",
                    "product": "object",
                    "message": "string"
                }
            }
        },
        "orders": {
            "GET /api/marketplace/orders": {
                "description": "Get all orders with marketplace information",
                "authentication": "required",
                "parameters": {
                    "page": "integer (optional)",
                    "limit": "integer (optional)",
                    "status": "string (optional: pending, processing, shipped, delivered, cancelled)",
                    "marketplace": "string (optional)",
                    "date_from": "string (optional, ISO date)",
                    "date_to": "string (optional, ISO date)"
                },
                "response": {
                    "success": "boolean",
                    "orders": "array",
                    "total": "integer"
                }
            },
            "POST /api/marketplace/orders": {
                "description": "Create a new order",
                "authentication": "required",
                "parameters": {
                    "customer_id": "integer (required)",
                    "items": "array (required)",
                    "marketplace": "string (optional)",
                    "shipping_address": "string (optional)"
                },
                "response": {
                    "success": "boolean",
                    "order": "object",
                    "message": "string"
                }
            }
        },
        "customers": {
            "GET /api/customers": {
                "description": "Get all customers",
                "authentication": "required",
                "response": {
                    "success": "boolean",
                    "customers": "array"
                }
            },
            "POST /api/customers": {
                "description": "Create a new customer",
                "authentication": "required",
                "parameters": {
                    "name": "string (required)",
                    "email": "string (required, unique)",
                    "phone": "string (optional)",
                    "address": "string (optional)"
                }
            }
        },
        "analytics": {
            "GET /api/analytics/dashboard": {
                "description": "Get dashboard analytics data",
                "authentication": "required",
                "parameters": {
                    "timeframe": "string (optional: 7d, 30d, 90d, 1y)"
                },
                "response": {
                    "success": "boolean",
                    "analytics": "object"
                }
            },
            "GET /api/analytics/ai-insights": {
                "description": "Get AI-powered business insights",
                "authentication": "required",
                "response": {
                    "success": "boolean",
                    "insights": "array",
                    "predictions": "object"
                }
            }
        },
        "webhooks": {
            "POST /api/webhooks/register": {
                "description": "Register a webhook endpoint",
                "authentication": "required",
                "parameters": {
                    "event_type": "string (required)",
                    "endpoint_url": "string (required)",
                    "secret": "string (optional)"
                },
                "response": {
                    "success": "boolean",
                    "webhook_id": "string",
                    "message": "string"
                }
            },
            "GET /api/webhooks/list": {
                "description": "List all registered webhooks",
                "authentication": "required",
                "response": {
                    "success": "boolean",
                    "webhooks": "array"
                }
            }
        },
        "sync": {
            "POST /api/marketplace/sync/<marketplace>": {
                "description": "Trigger marketplace synchronization",
                "authentication": "required",
                "parameters": {
                    "sync_type": "string (optional: all, inventory, orders, products)"
                },
                "response": {
                    "success": "boolean",
                    "message": "string",
                    "sync_id": "integer"
                }
            },
            "GET /api/marketplace/sync/status": {
                "description": "Get synchronization status",
                "authentication": "required",
                "response": {
                    "success": "boolean",
                    "syncs": "array"
                }
            }
        }
    },
    "webhook_events": [
        "order.created",
        "order.updated", 
        "order.cancelled",
        "product.created",
        "product.updated",
        "product.deleted",
        "customer.created",
        "customer.updated",
        "inventory.low_stock",
        "inventory.out_of_stock",
        "sync.completed",
        "sync.failed",
        "payment.completed",
        "payment.failed"
    ],
    "rate_limits": {
        "authenticated": "1000 requests per hour",
        "unauthenticated": "100 requests per hour"
    },
    "error_codes": {
        "400": "Bad Request - Invalid parameters",
        "401": "Unauthorized - Invalid or missing authentication",
        "403": "Forbidden - Insufficient permissions",
        "404": "Not Found - Resource not found",
        "429": "Too Many Requests - Rate limit exceeded",
        "500": "Internal Server Error - Server error"
    }
}

@api_docs_bp.route('/', methods=['GET'])
def get_api_documentation():
    """Get complete API documentation"""
    return jsonify({
        'success': True,
        'documentation': API_DOCUMENTATION
    })

@api_docs_bp.route('/openapi.json', methods=['GET'])
def get_openapi_spec():
    """Get OpenAPI 3.0 specification"""
    openapi_spec = {
        "openapi": "3.0.0",
        "info": API_DOCUMENTATION["info"],
        "servers": API_DOCUMENTATION["servers"],
        "components": {
            "securitySchemes": {
                "bearerAuth": {
                    "type": "http",
                    "scheme": "bearer",
                    "bearerFormat": "JWT"
                }
            },
            "schemas": {
                "Product": {
                    "type": "object",
                    "properties": {
                        "id": {"type": "integer"},
                        "name": {"type": "string"},
                        "sku": {"type": "string"},
                        "price": {"type": "number"},
                        "quantity": {"type": "integer"},
                        "category": {"type": "string"}
                    }
                },
                "Order": {
                    "type": "object",
                    "properties": {
                        "id": {"type": "integer"},
                        "order_number": {"type": "string"},
                        "customer_id": {"type": "integer"},
                        "status": {"type": "string"},
                        "total_amount": {"type": "number"}
                    }
                },
                "Customer": {
                    "type": "object",
                    "properties": {
                        "id": {"type": "integer"},
                        "name": {"type": "string"},
                        "email": {"type": "string"},
                        "phone": {"type": "string"}
                    }
                }
            }
        },
        "security": [{"bearerAuth": []}],
        "paths": {}
    }
    
    return jsonify(openapi_spec)

@api_docs_bp.route('/postman', methods=['GET'])
def get_postman_collection():
    """Get Postman collection for API testing"""
    postman_collection = {
        "info": {
            "name": "Bird Song SyncMaster API",
            "description": "Complete API collection for Bird Song SyncMaster Suite",
            "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
        },
        "auth": {
            "type": "bearer",
            "bearer": [
                {
                    "key": "token",
                    "value": "{{access_token}}",
                    "type": "string"
                }
            ]
        },
        "variable": [
            {
                "key": "base_url",
                "value": "https://api.birdsong.com/v1",
                "type": "string"
            },
            {
                "key": "access_token",
                "value": "",
                "type": "string"
            }
        ],
        "item": [
            {
                "name": "Authentication",
                "item": [
                    {
                        "name": "Login",
                        "request": {
                            "method": "POST",
                            "header": [
                                {
                                    "key": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": {
                                "mode": "raw",
                                "raw": json.dumps({
                                    "email": "admin@birdsong.com",
                                    "password": "SecurePass123"
                                })
                            },
                            "url": {
                                "raw": "{{base_url}}/api/auth/login",
                                "host": ["{{base_url}}"],
                                "path": ["api", "auth", "login"]
                            }
                        }
                    }
                ]
            },
            {
                "name": "Products",
                "item": [
                    {
                        "name": "Get Products",
                        "request": {
                            "method": "GET",
                            "url": {
                                "raw": "{{base_url}}/api/marketplace/products",
                                "host": ["{{base_url}}"],
                                "path": ["api", "marketplace", "products"]
                            }
                        }
                    },
                    {
                        "name": "Create Product",
                        "request": {
                            "method": "POST",
                            "header": [
                                {
                                    "key": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": {
                                "mode": "raw",
                                "raw": json.dumps({
                                    "name": "Sample Product",
                                    "sku": "SAMPLE-001",
                                    "price": 29.99,
                                    "quantity": 100,
                                    "category": "Electronics"
                                })
                            },
                            "url": {
                                "raw": "{{base_url}}/api/marketplace/products",
                                "host": ["{{base_url}}"],
                                "path": ["api", "marketplace", "products"]
                            }
                        }
                    }
                ]
            },
            {
                "name": "Orders",
                "item": [
                    {
                        "name": "Get Orders",
                        "request": {
                            "method": "GET",
                            "url": {
                                "raw": "{{base_url}}/api/marketplace/orders",
                                "host": ["{{base_url}}"],
                                "path": ["api", "marketplace", "orders"]
                            }
                        }
                    }
                ]
            },
            {
                "name": "Webhooks",
                "item": [
                    {
                        "name": "Register Webhook",
                        "request": {
                            "method": "POST",
                            "header": [
                                {
                                    "key": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": {
                                "mode": "raw",
                                "raw": json.dumps({
                                    "event_type": "order.created",
                                    "endpoint_url": "https://your-app.com/webhooks/orders",
                                    "secret": "your-webhook-secret"
                                })
                            },
                            "url": {
                                "raw": "{{base_url}}/api/webhooks/register",
                                "host": ["{{base_url}}"],
                                "path": ["api", "webhooks", "register"]
                            }
                        }
                    }
                ]
            }
        ]
    }
    
    return jsonify(postman_collection)

@api_docs_bp.route('/sdk/javascript', methods=['GET'])
def get_javascript_sdk():
    """Get JavaScript SDK code"""
    sdk_code = '''
/**
 * Bird Song SyncMaster JavaScript SDK
 * Version: 1.0.0
 */

class BirdSongAPI {
    constructor(apiKey, baseUrl = 'https://api.birdsong.com/v1') {
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
        this.token = null;
    }

    async authenticate(email, password) {
        const response = await this.request('POST', '/api/auth/login', {
            email,
            password
        });
        
        if (response.success) {
            this.token = response.access_token;
        }
        
        return response;
    }

    async request(method, endpoint, data = null) {
        const headers = {
            'Content-Type': 'application/json'
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        const config = {
            method,
            headers
        };

        if (data) {
            config.body = JSON.stringify(data);
        }

        const response = await fetch(`${this.baseUrl}${endpoint}`, config);
        return await response.json();
    }

    // Products
    async getProducts(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return await this.request('GET', `/api/marketplace/products?${queryString}`);
    }

    async createProduct(productData) {
        return await this.request('POST', '/api/marketplace/products', productData);
    }

    async updateProduct(productId, productData) {
        return await this.request('PUT', `/api/marketplace/products/${productId}`, productData);
    }

    // Orders
    async getOrders(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return await this.request('GET', `/api/marketplace/orders?${queryString}`);
    }

    async createOrder(orderData) {
        return await this.request('POST', '/api/marketplace/orders', orderData);
    }

    // Webhooks
    async registerWebhook(eventType, endpointUrl, secret = null) {
        return await this.request('POST', '/api/webhooks/register', {
            event_type: eventType,
            endpoint_url: endpointUrl,
            secret
        });
    }

    async getWebhooks() {
        return await this.request('GET', '/api/webhooks/list');
    }

    // Analytics
    async getDashboardAnalytics(timeframe = '30d') {
        return await this.request('GET', `/api/analytics/dashboard?timeframe=${timeframe}`);
    }

    async getAIInsights() {
        return await this.request('GET', '/api/analytics/ai-insights');
    }

    // Sync
    async triggerSync(marketplace, syncType = 'all') {
        return await this.request('POST', `/api/marketplace/sync/${marketplace}`, {
            sync_type: syncType
        });
    }

    async getSyncStatus() {
        return await this.request('GET', '/api/marketplace/sync/status');
    }
}

// Usage Example:
/*
const api = new BirdSongAPI('your-api-key');

// Authenticate
await api.authenticate('user@example.com', 'password');

// Get products
const products = await api.getProducts({ category: 'Electronics' });

// Create a product
const newProduct = await api.createProduct({
    name: 'Wireless Mouse',
    sku: 'WM-001',
    price: 29.99,
    quantity: 50
});

// Register webhook
await api.registerWebhook('order.created', 'https://your-app.com/webhooks');
*/

module.exports = BirdSongAPI;
'''
    
    return jsonify({
        'success': True,
        'sdk_code': sdk_code,
        'language': 'javascript',
        'version': '1.0.0'
    })

@api_docs_bp.route('/sdk/python', methods=['GET'])
def get_python_sdk():
    """Get Python SDK code"""
    sdk_code = '''
"""
Bird Song SyncMaster Python SDK
Version: 1.0.0
"""

import requests
import json
from typing import Dict, List, Optional

class BirdSongAPI:
    def __init__(self, api_key: str, base_url: str = 'https://api.birdsong.com/v1'):
        self.api_key = api_key
        self.base_url = base_url
        self.token = None
        self.session = requests.Session()

    def authenticate(self, email: str, password: str) -> Dict:
        """Authenticate and get access token"""
        response = self.request('POST', '/api/auth/login', {
            'email': email,
            'password': password
        })
        
        if response.get('success'):
            self.token = response.get('access_token')
            self.session.headers.update({
                'Authorization': f'Bearer {self.token}'
            })
        
        return response

    def request(self, method: str, endpoint: str, data: Optional[Dict] = None) -> Dict:
        """Make API request"""
        url = f"{self.base_url}{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        
        response = self.session.request(
            method=method,
            url=url,
            headers=headers,
            json=data if data else None
        )
        
        return response.json()

    # Products
    def get_products(self, **params) -> Dict:
        """Get products with optional filters"""
        query_string = '&'.join([f"{k}={v}" for k, v in params.items()])
        endpoint = f"/api/marketplace/products?{query_string}" if query_string else "/api/marketplace/products"
        return self.request('GET', endpoint)

    def create_product(self, product_data: Dict) -> Dict:
        """Create a new product"""
        return self.request('POST', '/api/marketplace/products', product_data)

    def update_product(self, product_id: int, product_data: Dict) -> Dict:
        """Update an existing product"""
        return self.request('PUT', f'/api/marketplace/products/{product_id}', product_data)

    # Orders
    def get_orders(self, **params) -> Dict:
        """Get orders with optional filters"""
        query_string = '&'.join([f"{k}={v}" for k, v in params.items()])
        endpoint = f"/api/marketplace/orders?{query_string}" if query_string else "/api/marketplace/orders"
        return self.request('GET', endpoint)

    def create_order(self, order_data: Dict) -> Dict:
        """Create a new order"""
        return self.request('POST', '/api/marketplace/orders', order_data)

    # Webhooks
    def register_webhook(self, event_type: str, endpoint_url: str, secret: Optional[str] = None) -> Dict:
        """Register a webhook endpoint"""
        data = {
            'event_type': event_type,
            'endpoint_url': endpoint_url
        }
        if secret:
            data['secret'] = secret
        
        return self.request('POST', '/api/webhooks/register', data)

    def get_webhooks(self) -> Dict:
        """Get all registered webhooks"""
        return self.request('GET', '/api/webhooks/list')

    # Analytics
    def get_dashboard_analytics(self, timeframe: str = '30d') -> Dict:
        """Get dashboard analytics"""
        return self.request('GET', f'/api/analytics/dashboard?timeframe={timeframe}')

    def get_ai_insights(self) -> Dict:
        """Get AI-powered insights"""
        return self.request('GET', '/api/analytics/ai-insights')

    # Sync
    def trigger_sync(self, marketplace: str, sync_type: str = 'all') -> Dict:
        """Trigger marketplace synchronization"""
        return self.request('POST', f'/api/marketplace/sync/{marketplace}', {
            'sync_type': sync_type
        })

    def get_sync_status(self) -> Dict:
        """Get synchronization status"""
        return self.request('GET', '/api/marketplace/sync/status')

# Usage Example:
"""
from birdsong_api import BirdSongAPI

# Initialize API client
api = BirdSongAPI('your-api-key')

# Authenticate
api.authenticate('user@example.com', 'password')

# Get products
products = api.get_products(category='Electronics')

# Create a product
new_product = api.create_product({
    'name': 'Wireless Mouse',
    'sku': 'WM-001',
    'price': 29.99,
    'quantity': 50
})

# Register webhook
api.register_webhook('order.created', 'https://your-app.com/webhooks')
"""
'''
    
    return jsonify({
        'success': True,
        'sdk_code': sdk_code,
        'language': 'python',
        'version': '1.0.0'
    })

@api_docs_bp.route('/examples', methods=['GET'])
def get_code_examples():
    """Get code examples for common use cases"""
    examples = {
        'authentication': {
            'curl': '''
curl -X POST https://api.birdsong.com/v1/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "admin@birdsong.com",
    "password": "SecurePass123"
  }'
            ''',
            'javascript': '''
const response = await fetch('https://api.birdsong.com/v1/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'admin@birdsong.com',
    password: 'SecurePass123'
  })
});

const data = await response.json();
const token = data.access_token;
            ''',
            'python': '''
import requests

response = requests.post('https://api.birdsong.com/v1/api/auth/login', json={
    'email': 'admin@birdsong.com',
    'password': 'SecurePass123'
})

data = response.json()
token = data['access_token']
            '''
        },
        'create_product': {
            'curl': '''
curl -X POST https://api.birdsong.com/v1/api/marketplace/products \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Wireless Headphones",
    "sku": "WH-001",
    "price": 99.99,
    "quantity": 50,
    "category": "Electronics"
  }'
            ''',
            'javascript': '''
const product = await fetch('https://api.birdsong.com/v1/api/marketplace/products', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Wireless Headphones',
    sku: 'WH-001',
    price: 99.99,
    quantity: 50,
    category: 'Electronics'
  })
});
            '''
        },
        'webhook_registration': {
            'curl': '''
curl -X POST https://api.birdsong.com/v1/api/webhooks/register \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "event_type": "order.created",
    "endpoint_url": "https://your-app.com/webhooks/orders",
    "secret": "your-webhook-secret"
  }'
            '''
        }
    }
    
    return jsonify({
        'success': True,
        'examples': examples
    })

@api_docs_bp.route('/status', methods=['GET'])
def api_status():
    """Get API status and health information"""
    return jsonify({
        'success': True,
        'status': 'operational',
        'version': '1.0.0',
        'timestamp': datetime.utcnow().isoformat(),
        'endpoints': {
            'total': len([endpoint for category in API_DOCUMENTATION['endpoints'].values() for endpoint in category.keys()]),
            'categories': list(API_DOCUMENTATION['endpoints'].keys())
        },
        'features': [
            'JWT Authentication',
            'RESTful API Design',
            'Webhook Support',
            'Real-time Sync',
            'AI Analytics',
            'Rate Limiting',
            'Comprehensive Documentation',
            'SDK Support'
        ]
    })
