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
from src.routes.backup import backup_bp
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
jwt.token_in_blocklist_loader(check_if_token_revoked)

app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(marketplace_bp, url_prefix='/api/marketplace')
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(payments_bp, url_prefix='/api/payments')
# app.register_blueprint(marketplace_test_bp, url_prefix='/api/marketplace/test')  # Disabled for production
app.register_blueprint(admin_bp, url_prefix='/api/admin')
app.register_blueprint(admin_refunds_bp, url_prefix='/api/admin')
app.register_blueprint(backup_bp, url_prefix='/api/backup')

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


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(host='0.0.0.0', port=5000, debug=True)
