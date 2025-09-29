import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
from flask import Flask, send_from_directory, render_template_string
from flask_cors import CORS
from flask_jwt_extended import JWTManager
import os
# Direct configuration for production
from src.models.user import db
from src.routes.user import user_bp
from src.routes.marketplace import marketplace_bp
from src.routes.auth import auth_bp, check_if_token_revoked
from src.routes.payments import payments_bp
# from src.routes.marketplace_test import marketplace_test_bp  # Disabled for production
from src.routes.admin import admin_bp
from src.routes.admin_refunds import admin_refunds_bp
from src.routes.create_admin import create_admin_bp
# from src.routes.backup import backup_bp
# Import inventory models to ensure they're registered with SQLAlchemy
from src.models.inventory import Customer, Product, Order, OrderItem, MarketplaceSync
from datetime import timedelta

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))

# Production configuration
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'bird-song-syncmaster-production-key-2025')
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'bird-song-jwt-secret-2025')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Enable CORS for all origins (configure specific domains in production)
CORS(app, origins=['*'])

# Initialize JWT
jwt = JWTManager(app)
# Configure JWT token validation
@jwt.token_in_blocklist_loader
def check_if_token_is_revoked(jwt_header, jwt_payload):
    from src.routes.auth import blacklisted_tokens
    jti = jwt_payload['jti']
    return jti in blacklisted_tokens

# Configure JWT to handle integer user IDs properly
@jwt.user_identity_loader
def user_identity_lookup(user):
    return str(user)  # Convert to string for JWT

@jwt.user_lookup_loader
def user_lookup_callback(_jwt_header, jwt_data):
    identity = jwt_data["sub"]
    # Convert back to integer for database lookup
    try:
        user_id = int(identity)
        from src.models.user import User
        return User.query.filter_by(id=user_id).one_or_none()
    except (ValueError, TypeError):
        return None

app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(marketplace_bp, url_prefix='/api/marketplace')
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(payments_bp, url_prefix='/api/payments')
# app.register_blueprint(marketplace_test_bp, url_prefix='/api/marketplace/test')  # Disabled for production
app.register_blueprint(admin_bp, url_prefix='/api/admin')
app.register_blueprint(admin_refunds_bp, url_prefix='/api/admin')
app.register_blueprint(create_admin_bp, url_prefix='/api')
# app.register_blueprint(backup_bp, url_prefix='/api/backup')

# uncomment if you need to use database
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)
with app.app_context():
    db.create_all()

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
            return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404


def create_admin_user():
    """Create admin user if it doesn't exist"""
    from models.user import User
    from werkzeug.security import generate_password_hash
    
    admin_email = 'admin@birdsong.com'
    admin_password = 'SecurePass123'
    
    # Check if admin user already exists
    existing_admin = User.query.filter_by(email=admin_email).first()
    if not existing_admin:
        # Create admin user
        admin_user = User(
            email=admin_email,
            password_hash=generate_password_hash(admin_password),
            name='Admin User',
            role='admin',
            is_active=True
        )
        db.session.add(admin_user)
        db.session.commit()
        print(f"Admin user created: {admin_email}")
    else:
        print(f"Admin user already exists: {admin_email}")

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        create_admin_user()
    app.run(host='0.0.0.0', port=5000, debug=True)
