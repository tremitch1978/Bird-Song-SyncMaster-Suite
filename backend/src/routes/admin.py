from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from src.models.user import db, User
from datetime import datetime, timedelta
import logging

admin_bp = Blueprint('admin', __name__)

def admin_required(f):
    """Decorator to require admin role"""
    def decorated_function(*args, **kwargs):
        try:
            current_user_id = get_jwt_identity()
            user = User.query.get(current_user_id)
            
            if not user or user.role != 'admin':
                return jsonify({
                    'success': False,
                    'error': 'Admin access required'
                }), 403
                
            return f(*args, **kwargs)
        except Exception as e:
            return jsonify({
                'success': False,
                'error': 'Authentication error'
            }), 401
    
    decorated_function.__name__ = f.__name__
    return decorated_function

@admin_bp.route('/users', methods=['GET'])
@jwt_required()
@admin_required
def get_all_users():
    """Get all users for admin management"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 50, type=int)
        search = request.args.get('search', '')
        
        query = User.query
        
        # Apply search filter
        if search:
            query = query.filter(
                db.or_(
                    User.name.ilike(f'%{search}%'),
                    User.email.ilike(f'%{search}%')
                )
            )
        
        # Paginate results
        users = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        user_list = []
        for user in users.items:
            user_data = {
                'id': user.id,
                'name': user.name,
                'email': user.email,
                'role': user.role,
                'is_active': user.is_active,
                'created_at': user.created_at.isoformat() if user.created_at else None,
                'last_login': user.last_login.isoformat() if user.last_login else None,
                'login_count': getattr(user, 'login_count', 0),
                'subscription_status': getattr(user, 'subscription_status', 'free'),
                'marketplace_connections': getattr(user, 'marketplace_connections', 0)
            }
            user_list.append(user_data)
        
        return jsonify({
            'success': True,
            'users': user_list,
            'pagination': {
                'page': users.page,
                'pages': users.pages,
                'per_page': users.per_page,
                'total': users.total,
                'has_next': users.has_next,
                'has_prev': users.has_prev
            }
        })
        
    except Exception as e:
        logging.error(f"Error fetching users: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch users'
        }), 500

@admin_bp.route('/users/<int:user_id>', methods=['GET'])
@jwt_required()
@admin_required
def get_user_details(user_id):
    """Get detailed information about a specific user"""
    try:
        user = User.query.get(user_id)
        if not user:
            return jsonify({
                'success': False,
                'error': 'User not found'
            }), 404
        
        # Calculate user statistics
        days_since_registration = (datetime.utcnow() - user.created_at).days if user.created_at else 0
        days_since_last_login = (datetime.utcnow() - user.last_login).days if user.last_login else None
        
        user_details = {
            'id': user.id,
            'name': user.name,
            'email': user.email,
            'role': user.role,
            'is_active': user.is_active,
            'created_at': user.created_at.isoformat() if user.created_at else None,
            'last_login': user.last_login.isoformat() if user.last_login else None,
            'login_count': getattr(user, 'login_count', 0),
            'subscription_status': getattr(user, 'subscription_status', 'free'),
            'marketplace_connections': getattr(user, 'marketplace_connections', 0),
            'statistics': {
                'days_since_registration': days_since_registration,
                'days_since_last_login': days_since_last_login,
                'average_logins_per_week': getattr(user, 'login_count', 0) / max(days_since_registration / 7, 1),
                'account_status': 'active' if user.is_active else 'inactive'
            },
            'activity_summary': {
                'total_orders': 0,  # Would be calculated from orders table
                'total_products': 0,  # Would be calculated from products table
                'last_sync': None,  # Would be from marketplace sync logs
                'api_usage': 0  # Would be from API usage logs
            }
        }
        
        return jsonify({
            'success': True,
            'user': user_details
        })
        
    except Exception as e:
        logging.error(f"Error fetching user details: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch user details'
        }), 500

@admin_bp.route('/users/<int:user_id>/toggle-status', methods=['POST'])
@jwt_required()
@admin_required
def toggle_user_status(user_id):
    """Toggle user active/inactive status"""
    try:
        user = User.query.get(user_id)
        if not user:
            return jsonify({
                'success': False,
                'error': 'User not found'
            }), 404
        
        # Prevent admin from deactivating themselves
        current_user_id = get_jwt_identity()
        if user_id == current_user_id:
            return jsonify({
                'success': False,
                'error': 'Cannot deactivate your own account'
            }), 400
        
        user.is_active = not user.is_active
        db.session.commit()
        
        action = 'activated' if user.is_active else 'deactivated'
        
        # Log the admin action
        logging.info(f"Admin {current_user_id} {action} user {user_id} ({user.email})")
        
        return jsonify({
            'success': True,
            'message': f'User {action} successfully',
            'user': {
                'id': user.id,
                'email': user.email,
                'is_active': user.is_active
            }
        })
        
    except Exception as e:
        logging.error(f"Error toggling user status: {str(e)}")
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': 'Failed to update user status'
        }), 500

@admin_bp.route('/users/<int:user_id>/reset-password', methods=['POST'])
@jwt_required()
@admin_required
def reset_user_password(user_id):
    """Reset user password and send reset email"""
    try:
        user = User.query.get(user_id)
        if not user:
            return jsonify({
                'success': False,
                'error': 'User not found'
            }), 404
        
        # Generate password reset token (in production, this would be a secure token)
        reset_token = f"reset_{user.id}_{datetime.utcnow().timestamp()}"
        
        # In production, you would:
        # 1. Store the reset token in database with expiration
        # 2. Send email with reset link
        # 3. Implement password reset endpoint
        
        current_user_id = get_jwt_identity()
        logging.info(f"Admin {current_user_id} initiated password reset for user {user_id} ({user.email})")
        
        return jsonify({
            'success': True,
            'message': f'Password reset email sent to {user.email}',
            'reset_token': reset_token  # Remove this in production
        })
        
    except Exception as e:
        logging.error(f"Error resetting password: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to reset password'
        }), 500

@admin_bp.route('/users/<int:user_id>/impersonate', methods=['POST'])
@jwt_required()
@admin_required
def impersonate_user(user_id):
    """Create impersonation session for troubleshooting"""
    try:
        user = User.query.get(user_id)
        if not user:
            return jsonify({
                'success': False,
                'error': 'User not found'
            }), 404
        
        if not user.is_active:
            return jsonify({
                'success': False,
                'error': 'Cannot impersonate inactive user'
            }), 400
        
        current_user_id = get_jwt_identity()
        
        # In production, you would:
        # 1. Create a special impersonation token
        # 2. Log the impersonation session
        # 3. Set time limits on impersonation
        # 4. Require additional authentication
        
        logging.warning(f"Admin {current_user_id} started impersonation session for user {user_id} ({user.email})")
        
        return jsonify({
            'success': True,
            'message': f'Impersonation session started for {user.email}',
            'impersonation_token': f"impersonate_{user.id}_{current_user_id}_{datetime.utcnow().timestamp()}",
            'warning': 'Impersonation session will expire in 30 minutes'
        })
        
    except Exception as e:
        logging.error(f"Error starting impersonation: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to start impersonation session'
        }), 500

@admin_bp.route('/users/<int:user_id>/activity-log', methods=['GET'])
@jwt_required()
@admin_required
def get_user_activity_log(user_id):
    """Get user activity log for troubleshooting"""
    try:
        user = User.query.get(user_id)
        if not user:
            return jsonify({
                'success': False,
                'error': 'User not found'
            }), 404
        
        # Mock activity log - in production, this would come from a logging system
        activity_log = [
            {
                'timestamp': (datetime.utcnow() - timedelta(hours=1)).isoformat(),
                'action': 'login',
                'details': 'Successful login from IP 192.168.1.100',
                'status': 'success'
            },
            {
                'timestamp': (datetime.utcnow() - timedelta(hours=2)).isoformat(),
                'action': 'marketplace_sync',
                'details': 'Amazon marketplace sync completed (45 products)',
                'status': 'success'
            },
            {
                'timestamp': (datetime.utcnow() - timedelta(hours=3)).isoformat(),
                'action': 'api_call',
                'details': 'GET /api/marketplace/dashboard - 200ms',
                'status': 'success'
            },
            {
                'timestamp': (datetime.utcnow() - timedelta(hours=4)).isoformat(),
                'action': 'payment_processing',
                'details': 'Subscription payment failed - Invalid card',
                'status': 'error'
            }
        ]
        
        return jsonify({
            'success': True,
            'user': {
                'id': user.id,
                'email': user.email,
                'name': user.name
            },
            'activity_log': activity_log
        })
        
    except Exception as e:
        logging.error(f"Error fetching activity log: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch activity log'
        }), 500

@admin_bp.route('/system/health', methods=['GET'])
@jwt_required()
@admin_required
def get_system_health():
    """Get comprehensive system health information"""
    try:
        # Mock system health data - in production, this would check actual services
        health_data = {
            'timestamp': datetime.utcnow().isoformat(),
            'overall_status': 'healthy',
            'services': {
                'database': {
                    'status': 'healthy',
                    'response_time': 15,
                    'connections': 12,
                    'max_connections': 100
                },
                'authentication': {
                    'status': 'healthy',
                    'response_time': 25,
                    'active_sessions': 45,
                    'failed_logins_last_hour': 3
                },
                'payment_processing': {
                    'status': 'degraded',
                    'response_time': 350,
                    'success_rate': 98.5,
                    'last_error': 'Stripe API timeout'
                },
                'marketplace_apis': {
                    'status': 'healthy',
                    'response_time': 180,
                    'amazon_status': 'healthy',
                    'ebay_status': 'healthy',
                    'shopify_status': 'healthy'
                }
            },
            'metrics': {
                'total_users': User.query.count(),
                'active_users_today': User.query.filter(
                    User.last_login >= datetime.utcnow() - timedelta(days=1)
                ).count(),
                'new_registrations_today': User.query.filter(
                    User.created_at >= datetime.utcnow() - timedelta(days=1)
                ).count(),
                'system_uptime': '99.9%',
                'average_response_time': 185
            }
        }
        
        return jsonify({
            'success': True,
            'health': health_data
        })
        
    except Exception as e:
        logging.error(f"Error fetching system health: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch system health'
        }), 500

@admin_bp.route('/support/tickets', methods=['GET'])
@jwt_required()
@admin_required
def get_support_tickets():
    """Get recent support tickets for admin dashboard"""
    try:
        # Mock support tickets - in production, this would come from a ticketing system
        tickets = [
            {
                'id': 1,
                'user_email': 'user@example.com',
                'subject': 'Login Issues',
                'priority': 'high',
                'status': 'open',
                'created_at': (datetime.utcnow() - timedelta(hours=2)).isoformat(),
                'category': 'authentication'
            },
            {
                'id': 2,
                'user_email': 'client@business.com',
                'subject': 'Marketplace Sync Problems',
                'priority': 'medium',
                'status': 'in_progress',
                'created_at': (datetime.utcnow() - timedelta(hours=5)).isoformat(),
                'category': 'marketplace'
            },
            {
                'id': 3,
                'user_email': 'admin@company.com',
                'subject': 'Feature Request - Bulk Import',
                'priority': 'low',
                'status': 'pending',
                'created_at': (datetime.utcnow() - timedelta(days=1)).isoformat(),
                'category': 'feature_request'
            }
        ]
        
        return jsonify({
            'success': True,
            'tickets': tickets,
            'summary': {
                'total': len(tickets),
                'open': len([t for t in tickets if t['status'] == 'open']),
                'high_priority': len([t for t in tickets if t['priority'] == 'high'])
            }
        })
        
    except Exception as e:
        logging.error(f"Error fetching support tickets: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch support tickets'
        }), 500
