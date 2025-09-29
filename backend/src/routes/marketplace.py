from flask import Blueprint, request, jsonify
from src.models.user import db
from src.models.inventory import Product, Order, Customer, OrderItem, MarketplaceSync
from datetime import datetime
import os

marketplace_bp = Blueprint('marketplace', __name__)

@marketplace_bp.route('/sync/status', methods=['GET'])
def get_sync_status():
    """Get the status of all marketplace synchronizations"""
    try:
        syncs = MarketplaceSync.query.order_by(MarketplaceSync.updated_at.desc()).limit(10).all()
        return jsonify({
            'success': True,
            'syncs': [sync.to_dict() for sync in syncs]
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@marketplace_bp.route('/sync/<marketplace>', methods=['POST'])
def trigger_sync(marketplace):
    """Trigger synchronization for a specific marketplace"""
    try:
        if marketplace not in ['marketplace_a', 'marketplace_b', 'marketplace_c']:
            return jsonify({'success': False, 'error': 'Invalid marketplace'}), 400
        
        sync_type = request.json.get('sync_type', 'all')
        
        # Create sync record
        sync_record = MarketplaceSync(
            marketplace=marketplace,
            sync_type=sync_type,
            status='running'
        )
        db.session.add(sync_record)
        db.session.commit()
        
        # Simulate sync process (in real implementation, this would call actual APIs)
        sync_record.status = 'completed'
        sync_record.last_sync = datetime.utcnow()
        sync_record.records_processed = 25  # Mock data
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': f'{marketplace} sync initiated',
            'sync_id': sync_record.id
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@marketplace_bp.route('/products', methods=['GET'])
def get_products():
    """Get all products with marketplace integration status"""
    try:
        products = Product.query.all()
        return jsonify({
            'success': True,
            'products': [product.to_dict() for product in products],
            'total': len(products)
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@marketplace_bp.route('/products', methods=['POST'])
def create_product():
    """Create a new product"""
    try:
        data = request.json
        
        product = Product(
            name=data.get('name'),
            description=data.get('description'),
            sku=data.get('sku'),
            price=data.get('price'),
            cost=data.get('cost'),
            quantity=data.get('quantity', 0),
            min_stock_level=data.get('min_stock_level', 10),
            category=data.get('category'),
            marketplace_a_id=data.get('marketplace_a_id'),
            marketplace_b_id=data.get('marketplace_b_id'),
            marketplace_c_id=data.get('marketplace_c_id')
        )
        
        db.session.add(product)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'product': product.to_dict(),
            'message': 'Product created successfully'
        }), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@marketplace_bp.route('/orders', methods=['GET'])
def get_orders():
    """Get all orders with marketplace information"""
    try:
        orders = Order.query.order_by(Order.created_at.desc()).all()
        return jsonify({
            'success': True,
            'orders': [order.to_dict() for order in orders],
            'total': len(orders)
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@marketplace_bp.route('/orders', methods=['POST'])
def create_order():
    """Create a new order"""
    try:
        data = request.json
        
        # Create or get customer
        customer_data = data.get('customer')
        customer = Customer.query.filter_by(email=customer_data.get('email')).first()
        if not customer:
            customer = Customer(
                name=customer_data.get('name'),
                email=customer_data.get('email'),
                phone=customer_data.get('phone'),
                address=customer_data.get('address')
            )
            db.session.add(customer)
            db.session.flush()
        
        # Create order
        order = Order(
            order_number=data.get('order_number'),
            customer_id=customer.id,
            status=data.get('status', 'pending'),
            total_amount=data.get('total_amount'),
            marketplace=data.get('marketplace'),
            marketplace_order_id=data.get('marketplace_order_id'),
            shipping_address=data.get('shipping_address')
        )
        
        db.session.add(order)
        db.session.flush()
        
        # Create order items
        for item_data in data.get('items', []):
            order_item = OrderItem(
                order_id=order.id,
                product_id=item_data.get('product_id'),
                quantity=item_data.get('quantity'),
                unit_price=item_data.get('unit_price'),
                total_price=item_data.get('total_price')
            )
            db.session.add(order_item)
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'order': order.to_dict(),
            'message': 'Order created successfully'
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@marketplace_bp.route('/dashboard/stats', methods=['GET'])
def get_dashboard_stats():
    """Get dashboard statistics"""
    try:
        total_products = Product.query.count()
        total_orders = Order.query.count()
        total_customers = Customer.query.count()
        
        # Low stock products
        low_stock = Product.query.filter(Product.quantity <= Product.min_stock_level).count()
        
        # Recent orders
        recent_orders = Order.query.filter(
            Order.created_at >= datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        ).count()
        
        # Marketplace distribution
        marketplace_stats = db.session.query(
            Order.marketplace,
            db.func.count(Order.id).label('count')
        ).group_by(Order.marketplace).all()
        
        return jsonify({
            'success': True,
            'stats': {
                'total_products': total_products,
                'total_orders': total_orders,
                'total_customers': total_customers,
                'low_stock_products': low_stock,
                'recent_orders': recent_orders,
                'marketplace_distribution': [
                    {'marketplace': stat[0] or 'direct', 'count': stat[1]}
                    for stat in marketplace_stats
                ]
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@marketplace_bp.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint for marketplace integrations"""
    try:
        # Check database connectivity
        db.session.execute(db.text('SELECT 1'))
        
        # Mock API health checks (in real implementation, these would ping actual APIs)
        api_status = {
            'amazon': {'status': 'healthy', 'response_time': 150},
            'ebay': {'status': 'healthy', 'response_time': 200},
            'shopify': {'status': 'healthy', 'response_time': 120},
            'database': {'status': 'healthy', 'response_time': 10}
        }
        
        return jsonify({
            'success': True,
            'timestamp': datetime.utcnow().isoformat(),
            'services': api_status
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'timestamp': datetime.utcnow().isoformat()
        }), 500
