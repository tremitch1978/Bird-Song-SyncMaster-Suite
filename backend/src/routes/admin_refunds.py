from flask import Blueprint, request, jsonify
import stripe
import os
from src.models.user import db, User
from src.models.inventory import Customer
from datetime import datetime
from functools import wraps

admin_refunds_bp = Blueprint('admin_refunds', __name__)

# Initialize Stripe with API key from environment
stripe.api_key = os.getenv('STRIPE_SECRET_KEY', 'sk_test_mock_key_for_development')

def admin_required(f):
    """Decorator to ensure only admin users can access refund endpoints"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        # This would typically check JWT token and verify admin role
        # For now, we'll implement basic validation
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'success': False, 'error': 'Admin authentication required'}), 401
        
        # In production, decode JWT and verify admin role
        # token = auth_header.split(' ')[1]
        # decoded = jwt.decode(token, secret_key, algorithms=['HS256'])
        # if decoded.get('role') != 'admin':
        #     return jsonify({'success': False, 'error': 'Admin access required'}), 403
        
        return f(*args, **kwargs)
    return decorated_function

@admin_refunds_bp.route('/users/<int:user_id>/billing', methods=['GET'])
@admin_required
def get_user_billing(user_id):
    """Get billing information for a specific user"""
    try:
        user = User.query.get(user_id)
        if not user:
            return jsonify({'success': False, 'error': 'User not found'}), 404
        
        # Get user's Stripe customer ID (would be stored in user model)
        stripe_customer_id = getattr(user, 'stripe_customer_id', None)
        
        if not stripe_customer_id:
            return jsonify({
                'success': True,
                'subscription': None,
                'payment_methods': [],
                'invoices': [],
                'message': 'No billing information found'
            })
        
        try:
            # Get customer's subscriptions
            subscriptions = stripe.Subscription.list(customer=stripe_customer_id)
            
            # Get customer's payment methods
            payment_methods = stripe.PaymentMethod.list(
                customer=stripe_customer_id,
                type='card'
            )
            
            # Get recent invoices
            invoices = stripe.Invoice.list(
                customer=stripe_customer_id,
                limit=10
            )
            
            # Format subscription data
            active_subscription = None
            if subscriptions.data:
                sub = subscriptions.data[0]  # Get most recent subscription
                active_subscription = {
                    'id': sub.id,
                    'status': sub.status,
                    'plan': sub.items.data[0].price.nickname if sub.items.data else 'Unknown',
                    'amount': sub.items.data[0].price.unit_amount / 100 if sub.items.data else 0,
                    'currency': sub.items.data[0].price.currency if sub.items.data else 'usd',
                    'current_period_start': sub.current_period_start,
                    'current_period_end': sub.current_period_end,
                    'cancel_at_period_end': sub.cancel_at_period_end
                }
            
            # Format payment methods
            formatted_payment_methods = [
                {
                    'id': pm.id,
                    'brand': pm.card.brand,
                    'last4': pm.card.last4,
                    'exp_month': pm.card.exp_month,
                    'exp_year': pm.card.exp_year
                } for pm in payment_methods.data
            ]
            
            # Format invoices
            formatted_invoices = [
                {
                    'id': inv.id,
                    'amount_paid': inv.amount_paid / 100,
                    'amount_due': inv.amount_due / 100,
                    'currency': inv.currency,
                    'status': inv.status,
                    'created': inv.created,
                    'payment_intent_id': inv.payment_intent
                } for inv in invoices.data
            ]
            
            return jsonify({
                'success': True,
                'user': {
                    'id': user.id,
                    'name': user.name,
                    'email': user.email
                },
                'subscription': active_subscription,
                'payment_methods': formatted_payment_methods,
                'invoices': formatted_invoices
            })
            
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@admin_refunds_bp.route('/process-refund', methods=['POST'])
@admin_required
def process_refund():
    """Process a refund for a customer"""
    try:
        data = request.json
        user_id = data.get('user_id')
        amount = data.get('amount')  # Amount in cents
        reason = data.get('reason', 'requested_by_customer')
        payment_intent_id = data.get('payment_intent_id')  # Optional: specific payment to refund
        
        if not user_id:
            return jsonify({'success': False, 'error': 'User ID is required'}), 400
        
        if not amount and not payment_intent_id:
            return jsonify({'success': False, 'error': 'Either amount or payment_intent_id is required'}), 400
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'success': False, 'error': 'User not found'}), 404
        
        stripe_customer_id = getattr(user, 'stripe_customer_id', None)
        if not stripe_customer_id:
            return jsonify({'success': False, 'error': 'No billing information found for user'}), 400
        
        try:
            # If no specific payment intent provided, find the most recent successful payment
            if not payment_intent_id:
                # Get recent invoices to find payment intents
                invoices = stripe.Invoice.list(
                    customer=stripe_customer_id,
                    limit=10,
                    status='paid'
                )
                
                if not invoices.data:
                    return jsonify({'success': False, 'error': 'No paid invoices found for refund'}), 400
                
                # Use the most recent paid invoice's payment intent
                payment_intent_id = invoices.data[0].payment_intent
            
            # Create the refund
            refund_data = {
                'payment_intent': payment_intent_id,
                'reason': reason,
                'metadata': {
                    'admin_processed': 'true',
                    'user_id': str(user_id),
                    'user_email': user.email
                }
            }
            
            if amount:
                refund_data['amount'] = int(amount)
            
            refund = stripe.Refund.create(**refund_data)
            
            # Log the refund in the database (you might want to create a refunds table)
            # RefundLog.create(
            #     user_id=user_id,
            #     stripe_refund_id=refund.id,
            #     amount=refund.amount,
            #     reason=reason,
            #     processed_by='admin',
            #     created_at=datetime.utcnow()
            # )
            
            return jsonify({
                'success': True,
                'refund_id': refund.id,
                'amount': refund.amount / 100,  # Convert back to dollars
                'currency': refund.currency,
                'status': refund.status,
                'reason': refund.reason,
                'message': f'Refund of ${refund.amount / 100:.2f} processed successfully'
            })
            
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@admin_refunds_bp.route('/refunds', methods=['GET'])
@admin_required
def list_refunds():
    """List all refunds for admin review"""
    try:
        limit = request.args.get('limit', 50, type=int)
        
        # Get all refunds from Stripe
        refunds = stripe.Refund.list(limit=limit)
        
        formatted_refunds = []
        for refund in refunds.data:
            # Get payment intent details to find customer info
            payment_intent = stripe.PaymentIntent.retrieve(refund.payment_intent)
            customer_email = None
            
            if payment_intent.customer:
                customer = stripe.Customer.retrieve(payment_intent.customer)
                customer_email = customer.email
            
            formatted_refunds.append({
                'id': refund.id,
                'amount': refund.amount / 100,
                'currency': refund.currency,
                'status': refund.status,
                'reason': refund.reason,
                'created': refund.created,
                'customer_email': customer_email,
                'payment_intent_id': refund.payment_intent,
                'metadata': refund.metadata
            })
        
        return jsonify({
            'success': True,
            'refunds': formatted_refunds,
            'total_count': len(formatted_refunds)
        })
        
    except stripe.error.StripeError as e:
        return jsonify({
            'success': False,
            'error': f'Stripe error: {str(e)}'
        }), 400
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@admin_refunds_bp.route('/refund-stats', methods=['GET'])
@admin_required
def get_refund_stats():
    """Get refund statistics for admin dashboard"""
    try:
        # Get refunds from the last 30 days
        import time
        thirty_days_ago = int(time.time()) - (30 * 24 * 60 * 60)
        
        refunds = stripe.Refund.list(
            created={'gte': thirty_days_ago},
            limit=100
        )
        
        total_refunds = len(refunds.data)
        total_amount = sum(refund.amount for refund in refunds.data) / 100
        
        # Group by reason
        refund_reasons = {}
        for refund in refunds.data:
            reason = refund.reason or 'unknown'
            refund_reasons[reason] = refund_reasons.get(reason, 0) + 1
        
        return jsonify({
            'success': True,
            'stats': {
                'total_refunds_30_days': total_refunds,
                'total_amount_30_days': total_amount,
                'refund_reasons': refund_reasons,
                'average_refund_amount': total_amount / total_refunds if total_refunds > 0 else 0
            }
        })
        
    except stripe.error.StripeError as e:
        return jsonify({
            'success': False,
            'error': f'Stripe error: {str(e)}'
        }), 400
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
