from flask import Blueprint, jsonify, request
from werkzeug.security import generate_password_hash
from src.models.user import db, User

create_admin_bp = Blueprint('create_admin', __name__)

@create_admin_bp.route('/create-admin', methods=['POST'])
def create_admin():
    """Create admin user for production"""
    try:
        # Delete existing admin user if exists
        existing_admin = User.query.filter_by(email='admin@birdsong.com').first()
        if existing_admin:
            db.session.delete(existing_admin)
            db.session.commit()
        
        # Create new admin user
        admin_user = User(
            email='admin@birdsong.com',
            password_hash=generate_password_hash('SecurePass123'),
            name='Admin User',
            role='admin',
            is_active=True
        )
        
        db.session.add(admin_user)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Admin user created successfully',
            'user_id': admin_user.id
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
