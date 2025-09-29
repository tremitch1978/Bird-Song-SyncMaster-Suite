from flask import Blueprint, request, jsonify, current_app
import stripe
import os
from src.models.user import db
from src.models.inventory import Order, Customer
from datetime import datetime

payments_bp = Blueprint('payments', __name__)

# Initialize Stripe with API key from environment
stripe.api_key = os.getenv('STRIPE_SECRET_KEY', 'sk_test_mock_key_for_development')

@payments_bp.route('/create-payment-intent', methods=['POST'])
def create_payment_intent():
    """Create a Stripe payment intent for order processing"""
    try:
        data = request.json
        amount = data.get('amount')  # Amount in cents
        currency = data.get('currency', 'usd')
        order_id = data.get('order_id')
        
        if not amount:
            return jsonify({'success': False, 'error': 'Amount is required'}), 400
        
        # Create payment intent with Stripe
        try:
            intent = stripe.PaymentIntent.create(
                amount=int(amount),
                currency=currency,
                metadata={
                    'order_id': str(order_id) if order_id else None,
                    'integration': 'syncmaster_suite'
                }
            )
            
            return jsonify({
                'success': True,
                'client_secret': intent.client_secret,
                'payment_intent_id': intent.id,
                'amount': intent.amount,
                'currency': intent.currency
            })
            
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@payments_bp.route('/confirm-payment', methods=['POST'])
def confirm_payment():
    """Confirm payment and update order status"""
    try:
        data = request.json
        payment_intent_id = data.get('payment_intent_id')
        order_id = data.get('order_id')
        
        if not payment_intent_id:
            return jsonify({'success': False, 'error': 'Payment intent ID is required'}), 400
        
        # Retrieve payment intent from Stripe
        try:
            intent = stripe.PaymentIntent.retrieve(payment_intent_id)
            
            if intent.status == 'succeeded':
                # Update order status if order_id provided
                if order_id:
                    order = Order.query.get(order_id)
                    if order:
                        order.status = 'paid'
                        order.updated_at = datetime.utcnow()
                        db.session.commit()
                
                return jsonify({
                    'success': True,
                    'status': 'succeeded',
                    'amount_received': intent.amount_received,
                    'message': 'Payment confirmed successfully'
                })
            else:
                return jsonify({
                    'success': False,
                    'status': intent.status,
                    'error': 'Payment not completed'
                }), 400
                
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@payments_bp.route('/create-customer', methods=['POST'])
def create_stripe_customer():
    """Create a Stripe customer for recurring payments"""
    try:
        data = request.json
        email = data.get('email')
        name = data.get('name')
        customer_id = data.get('customer_id')
        
        if not email:
            return jsonify({'success': False, 'error': 'Email is required'}), 400
        
        try:
            # Create Stripe customer
            stripe_customer = stripe.Customer.create(
                email=email,
                name=name,
                metadata={
                    'syncmaster_customer_id': str(customer_id) if customer_id else None
                }
            )
            
            # Update local customer record with Stripe ID
            if customer_id:
                customer = Customer.query.get(customer_id)
                if customer:
                    # Add stripe_customer_id field to Customer model if needed
                    # customer.stripe_customer_id = stripe_customer.id
                    # db.session.commit()
                    pass
            
            return jsonify({
                'success': True,
                'stripe_customer_id': stripe_customer.id,
                'email': stripe_customer.email,
                'name': stripe_customer.name
            })
            
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@payments_bp.route('/create-subscription', methods=['POST'])
def create_subscription():
    """Create a recurring subscription for enterprise customers"""
    try:
        data = request.json
        customer_id = data.get('stripe_customer_id')
        price_id = data.get('price_id')  # Stripe price ID for the subscription
        
        if not customer_id or not price_id:
            return jsonify({
                'success': False, 
                'error': 'Customer ID and Price ID are required'
            }), 400
        
        try:
            # Create subscription
            subscription = stripe.Subscription.create(
                customer=customer_id,
                items=[{'price': price_id}],
                payment_behavior='default_incomplete',
                payment_settings={'save_default_payment_method': 'on_subscription'},
                expand=['latest_invoice.payment_intent'],
            )
            
            return jsonify({
                'success': True,
                'subscription_id': subscription.id,
                'client_secret': subscription.latest_invoice.payment_intent.client_secret,
                'status': subscription.status
            })
            
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@payments_bp.route('/webhook', methods=['POST'])
def stripe_webhook():
    """Handle Stripe webhook events"""
    payload = request.get_data(as_text=True)
    sig_header = request.headers.get('Stripe-Signature')
    endpoint_secret = os.getenv('STRIPE_WEBHOOK_SECRET', 'whsec_mock_secret')
    
    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, endpoint_secret
        )
    except ValueError:
        return jsonify({'error': 'Invalid payload'}), 400
    except stripe.error.SignatureVerificationError:
        return jsonify({'error': 'Invalid signature'}), 400
    
    # Handle the event
    if event['type'] == 'payment_intent.succeeded':
        payment_intent = event['data']['object']
        # Handle successful payment
        order_id = payment_intent.get('metadata', {}).get('order_id')
        if order_id:
            order = Order.query.get(order_id)
            if order:
                order.status = 'paid'
                order.updated_at = datetime.utcnow()
                db.session.commit()
    
    elif event['type'] == 'invoice.payment_succeeded':
        invoice = event['data']['object']
        # Handle successful subscription payment
        pass
    
    elif event['type'] == 'customer.subscription.deleted':
        subscription = event['data']['object']
        # Handle subscription cancellation
        pass
    
    return jsonify({'success': True})

@payments_bp.route('/payment-methods/<customer_id>', methods=['GET'])
def get_payment_methods(customer_id):
    """Get saved payment methods for a customer"""
    try:
        payment_methods = stripe.PaymentMethod.list(
            customer=customer_id,
            type='card'
        )
        
        return jsonify({
            'success': True,
            'payment_methods': [
                {
                    'id': pm.id,
                    'card': {
                        'brand': pm.card.brand,
                        'last4': pm.card.last4,
                        'exp_month': pm.card.exp_month,
                        'exp_year': pm.card.exp_year
                    }
                } for pm in payment_methods.data
            ]
        })
        
    except stripe.error.StripeError as e:
        return jsonify({
            'success': False,
            'error': f'Stripe error: {str(e)}'
        }), 400
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@payments_bp.route('/refund', methods=['POST'])
def create_refund():
    """Process a refund for a payment"""
    try:
        data = request.json
        payment_intent_id = data.get('payment_intent_id')
        amount = data.get('amount')  # Optional: partial refund amount in cents
        reason = data.get('reason', 'requested_by_customer')
        
        if not payment_intent_id:
            return jsonify({'success': False, 'error': 'Payment intent ID is required'}), 400
        
        try:
            refund_data = {
                'payment_intent': payment_intent_id,
                'reason': reason
            }
            
            if amount:
                refund_data['amount'] = int(amount)
            
            refund = stripe.Refund.create(**refund_data)
            
            return jsonify({
                'success': True,
                'refund_id': refund.id,
                'amount': refund.amount,
                'status': refund.status,
                'reason': refund.reason
            })
            
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@payments_bp.route('/billing-portal', methods=['POST'])
def create_billing_portal():
    """Create a billing portal session for customer self-service"""
    try:
        data = request.json
        customer_id = data.get('stripe_customer_id')
        return_url = data.get('return_url', 'https://your-domain.com/dashboard')
        
        if not customer_id:
            return jsonify({'success': False, 'error': 'Customer ID is required'}), 400
        
        try:
            session = stripe.billing_portal.Session.create(
                customer=customer_id,
                return_url=return_url,
            )
            
            return jsonify({
                'success': True,
                'url': session.url
            })
            
        except stripe.error.StripeError as e:
            return jsonify({
                'success': False,
                'error': f'Stripe error: {str(e)}'
            }), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
