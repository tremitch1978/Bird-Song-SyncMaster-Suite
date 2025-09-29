#!/usr/bin/env python3
"""
Direct admin user creation script for Bird Song SyncMaster Suite
"""
import os
import sys
sys.path.append('/home/ubuntu/syncmaster-complete/backend/src')

from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash

# Initialize Flask app
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize database
db = SQLAlchemy(app)

# Define User model directly
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(20), default='user')
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

def create_admin_user():
    """Create admin user directly"""
    with app.app_context():
        # Create database tables
        db.create_all()
        
        admin_email = 'admin@birdsong.com'
        admin_password = 'SecurePass123'
        
        # Check if admin user already exists
        existing_admin = User.query.filter_by(email=admin_email).first()
        if existing_admin:
            print(f"Admin user already exists: {admin_email}")
            # Update password just in case
            existing_admin.password_hash = generate_password_hash(admin_password)
            db.session.commit()
            print("Admin password updated")
        else:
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
            print(f"Admin user created successfully: {admin_email}")
        
        # Verify admin user exists
        admin_check = User.query.filter_by(email=admin_email).first()
        if admin_check:
            print(f"✅ Admin user verified in database: {admin_check.email} (Role: {admin_check.role})")
        else:
            print("❌ Admin user not found in database")

if __name__ == '__main__':
    create_admin_user()
