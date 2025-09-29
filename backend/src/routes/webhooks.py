from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user import db
from src.models.inventory import Order, Product, Customer
from datetime import datetime
import hashlib
import hmac
import json
import logging
import requests
from typing import Dict, List, Optional
import uuid

webhooks_bp = Blueprint('webhooks', __name__)

class WebhookManager:
    def __init__(self):
        self.webhook_endpoints = {}
        self.webhook_secrets = {}
        self.retry_attempts = 3
        self.timeout = 30
        
    def register_webhook(self, event_type: str, endpoint_url: str, secret: str = None):
        """Register a webhook endpoint for specific events"""
        if event_type not in self.webhook_endpoints:
            self.webhook_endpoints[event_type] = []
        
        webhook_id = str(uuid.uuid4())
        self.webhook_endpoints[event_type].append({
            'id': webhook_id,
            'url': endpoint_url,
            'active': True,
            'created_at': datetime.utcnow()
        })
        
        if secret:
            self.webhook_secrets[webhook_id] = secret
            
        return webhook_id
    
    def create_signature(self, payload: str, secret: str) -> str:
        """Create HMAC signature for webhook payload"""
        return hmac.new(
            secret.encode('utf-8'),
            payload.encode('utf-8'),
            hashlib.sha256
        ).hexdigest()
    
    def send_webhook(self, event_type: str, payload: Dict, webhook_id: str = None):
        """Send webhook to registered endpoints"""
        if event_type not in self.webhook_endpoints:
            return
        
        endpoints = self.webhook_endpoints[event_type]
        if webhook_id:
            endpoints = [ep for ep in endpoints if ep['id'] == webhook_id]
        
        for endpoint in endpoints:
            if not endpoint['active']:
                continue
                
            self._deliver_webhook(endpoint, event_type, payload)
    
    def _deliver_webhook(self, endpoint: Dict, event_type: str, payload: Dict):
        """Deliver webhook with retry logic"""
        webhook_payload = {
            'event': event_type,
            'timestamp': datetime.utcnow().isoformat(),
            'data': payload,
            'webhook_id': endpoint['id']
        }
        
        payload_json = json.dumps(webhook_payload, default=str)
        headers = {
            'Content-Type': 'application/json',
            'User-Agent': 'BirdSong-SyncMaster-Webhooks/1.0',
            'X-Webhook-Event': event_type,
            'X-Webhook-ID': endpoint['id']
        }
        
        # Add signature if secret exists
        if endpoint['id'] in self.webhook_secrets:
            secret = self.webhook_secrets[endpoint['id']]
            signature = self.create_signature(payload_json, secret)
            headers['X-Webhook-Signature'] = f'sha256={signature}'
        
        # Attempt delivery with retries
        for attempt in range(self.retry_attempts):
            try:
                response = requests.post(
                    endpoint['url'],
                    data=payload_json,
                    headers=headers,
                    timeout=self.timeout
                )
                
                if response.status_code == 200:
                    logging.info(f"Webhook delivered successfully to {endpoint['url']}")
                    break
                else:
                    logging.warning(f"Webhook delivery failed with status {response.status_code}")
                    
            except requests.exceptions.RequestException as e:
                logging.error(f"Webhook delivery error: {str(e)}")
                
            if attempt == self.retry_attempts - 1:
                logging.error(f"Webhook delivery failed after {self.retry_attempts} attempts")

# Initialize webhook manager
webhook_manager = WebhookManager()

@webhooks_bp.route('/register', methods=['POST'])
@jwt_required()
def register_webhook():
    """Register a new webhook endpoint"""
    try:
        data = request.json
        event_type = data.get('event_type')
        endpoint_url = data.get('endpoint_url')
        secret = data.get('secret')
        
        if not event_type or not endpoint_url:
            return jsonify({
                'success': False,
                'error': 'event_type and endpoint_url are required'
            }), 400
        
        # Validate event type
        valid_events = [
            'order.created', 'order.updated', 'order.cancelled',
            'product.created', 'product.updated', 'product.deleted',
            'customer.created', 'customer.updated',
            'inventory.low_stock', 'inventory.out_of_stock',
            'sync.completed', 'sync.failed',
            'payment.completed', 'payment.failed'
        ]
        
        if event_type not in valid_events:
            return jsonify({
                'success': False,
                'error': f'Invalid event type. Valid events: {valid_events}'
            }), 400
        
        webhook_id = webhook_manager.register_webhook(event_type, endpoint_url, secret)
        
        return jsonify({
            'success': True,
            'webhook_id': webhook_id,
            'message': 'Webhook registered successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@webhooks_bp.route('/list', methods=['GET'])
@jwt_required()
def list_webhooks():
    """List all registered webhooks"""
    try:
        webhooks = []
        for event_type, endpoints in webhook_manager.webhook_endpoints.items():
            for endpoint in endpoints:
                webhooks.append({
                    'webhook_id': endpoint['id'],
                    'event_type': event_type,
                    'endpoint_url': endpoint['url'],
                    'active': endpoint['active'],
                    'created_at': endpoint['created_at'].isoformat(),
                    'has_secret': endpoint['id'] in webhook_manager.webhook_secrets
                })
        
        return jsonify({
            'success': True,
            'webhooks': webhooks
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@webhooks_bp.route('/test', methods=['POST'])
@jwt_required()
def test_webhook():
    """Test a webhook endpoint"""
    try:
        data = request.json
        webhook_id = data.get('webhook_id')
        
        if not webhook_id:
            return jsonify({
                'success': False,
                'error': 'webhook_id is required'
            }), 400
        
        # Find webhook
        webhook_found = False
        for event_type, endpoints in webhook_manager.webhook_endpoints.items():
            for endpoint in endpoints:
                if endpoint['id'] == webhook_id:
                    webhook_found = True
                    test_payload = {
                        'test': True,
                        'message': 'This is a test webhook from Bird Song SyncMaster',
                        'timestamp': datetime.utcnow().isoformat()
                    }
                    
                    webhook_manager.send_webhook('test.webhook', test_payload, webhook_id)
                    break
            if webhook_found:
                break
        
        if not webhook_found:
            return jsonify({
                'success': False,
                'error': 'Webhook not found'
            }), 404
        
        return jsonify({
            'success': True,
            'message': 'Test webhook sent'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@webhooks_bp.route('/deactivate/<webhook_id>', methods=['POST'])
@jwt_required()
def deactivate_webhook(webhook_id):
    """Deactivate a webhook"""
    try:
        webhook_found = False
        for event_type, endpoints in webhook_manager.webhook_endpoints.items():
            for endpoint in endpoints:
                if endpoint['id'] == webhook_id:
                    endpoint['active'] = False
                    webhook_found = True
                    break
            if webhook_found:
                break
        
        if not webhook_found:
            return jsonify({
                'success': False,
                'error': 'Webhook not found'
            }), 404
        
        return jsonify({
            'success': True,
            'message': 'Webhook deactivated'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@webhooks_bp.route('/activate/<webhook_id>', methods=['POST'])
@jwt_required()
def activate_webhook(webhook_id):
    """Activate a webhook"""
    try:
        webhook_found = False
        for event_type, endpoints in webhook_manager.webhook_endpoints.items():
            for endpoint in endpoints:
                if endpoint['id'] == webhook_id:
                    endpoint['active'] = True
                    webhook_found = True
                    break
            if webhook_found:
                break
        
        if not webhook_found:
            return jsonify({
                'success': False,
                'error': 'Webhook not found'
            }), 404
        
        return jsonify({
            'success': True,
            'message': 'Webhook activated'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

# Webhook trigger functions
def trigger_order_webhook(event_type: str, order: Order):
    """Trigger webhook for order events"""
    payload = {
        'order_id': order.id,
        'order_number': order.order_number,
        'customer_id': order.customer_id,
        'status': order.status,
        'total_amount': float(order.total_amount) if order.total_amount else None,
        'marketplace': order.marketplace,
        'created_at': order.created_at.isoformat() if order.created_at else None,
        'updated_at': order.updated_at.isoformat() if order.updated_at else None
    }
    webhook_manager.send_webhook(event_type, payload)

def trigger_product_webhook(event_type: str, product: Product):
    """Trigger webhook for product events"""
    payload = {
        'product_id': product.id,
        'name': product.name,
        'sku': product.sku,
        'price': float(product.price) if product.price else None,
        'quantity': product.quantity,
        'category': product.category,
        'created_at': product.created_at.isoformat() if product.created_at else None,
        'updated_at': product.updated_at.isoformat() if product.updated_at else None
    }
    webhook_manager.send_webhook(event_type, payload)

def trigger_customer_webhook(event_type: str, customer: Customer):
    """Trigger webhook for customer events"""
    payload = {
        'customer_id': customer.id,
        'name': customer.name,
        'email': customer.email,
        'created_at': customer.created_at.isoformat() if customer.created_at else None,
        'updated_at': customer.updated_at.isoformat() if customer.updated_at else None
    }
    webhook_manager.send_webhook(event_type, payload)

def trigger_inventory_webhook(event_type: str, product: Product):
    """Trigger webhook for inventory events"""
    payload = {
        'product_id': product.id,
        'name': product.name,
        'sku': product.sku,
        'current_quantity': product.quantity,
        'min_stock_level': product.min_stock_level,
        'status': 'low_stock' if product.quantity <= product.min_stock_level else 'out_of_stock'
    }
    webhook_manager.send_webhook(event_type, payload)

def trigger_sync_webhook(event_type: str, sync_data: Dict):
    """Trigger webhook for sync events"""
    webhook_manager.send_webhook(event_type, sync_data)

def trigger_payment_webhook(event_type: str, payment_data: Dict):
    """Trigger webhook for payment events"""
    webhook_manager.send_webhook(event_type, payment_data)

@webhooks_bp.route('/events', methods=['GET'])
@jwt_required()
def get_webhook_events():
    """Get list of available webhook events"""
    events = [
        {
            'event': 'order.created',
            'description': 'Triggered when a new order is created',
            'payload_example': {
                'order_id': 123,
                'order_number': 'ORD-2024-001',
                'customer_id': 456,
                'status': 'pending',
                'total_amount': 299.99,
                'marketplace': 'marketplace_a'
            }
        },
        {
            'event': 'order.updated',
            'description': 'Triggered when an order is updated',
            'payload_example': {
                'order_id': 123,
                'order_number': 'ORD-2024-001',
                'status': 'shipped',
                'tracking_number': 'TRK123456789'
            }
        },
        {
            'event': 'product.created',
            'description': 'Triggered when a new product is created',
            'payload_example': {
                'product_id': 789,
                'name': 'Wireless Headphones',
                'sku': 'WH-001',
                'price': 99.99,
                'quantity': 50
            }
        },
        {
            'event': 'inventory.low_stock',
            'description': 'Triggered when product inventory falls below minimum level',
            'payload_example': {
                'product_id': 789,
                'name': 'Wireless Headphones',
                'sku': 'WH-001',
                'current_quantity': 5,
                'min_stock_level': 10
            }
        },
        {
            'event': 'sync.completed',
            'description': 'Triggered when marketplace sync completes successfully',
            'payload_example': {
                'marketplace': 'marketplace_a',
                'sync_type': 'inventory',
                'records_processed': 156,
                'duration': '2.5 seconds'
            }
        }
    ]
    
    return jsonify({
        'success': True,
        'events': events
    })

@webhooks_bp.route('/logs', methods=['GET'])
@jwt_required()
def get_webhook_logs():
    """Get webhook delivery logs (placeholder - would integrate with logging system)"""
    # In production, this would query actual webhook delivery logs
    mock_logs = [
        {
            'id': 1,
            'webhook_id': 'webhook-123',
            'event_type': 'order.created',
            'endpoint_url': 'https://api.example.com/webhooks',
            'status': 'success',
            'response_code': 200,
            'attempts': 1,
            'delivered_at': datetime.utcnow().isoformat()
        },
        {
            'id': 2,
            'webhook_id': 'webhook-456',
            'event_type': 'inventory.low_stock',
            'endpoint_url': 'https://api.partner.com/notifications',
            'status': 'failed',
            'response_code': 500,
            'attempts': 3,
            'last_attempt_at': datetime.utcnow().isoformat(),
            'error': 'Connection timeout'
        }
    ]
    
    return jsonify({
        'success': True,
        'logs': mock_logs
    })
