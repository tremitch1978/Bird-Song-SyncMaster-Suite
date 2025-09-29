#!/usr/bin/env python3
"""
Create admin user via direct database access
"""
import os
import sys
import sqlite3
from werkzeug.security import generate_password_hash

def create_admin_user():
    """Create admin user directly in database"""
    db_path = '/home/ubuntu/syncmaster-complete/backend/src/database/app.db'
    
    # Ensure database directory exists
    os.makedirs(os.path.dirname(db_path), exist_ok=True)
    
    # Connect to database
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Create users table if it doesn't exist
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS user (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email VARCHAR(120) UNIQUE NOT NULL,
            password_hash VARCHAR(128) NOT NULL,
            name VARCHAR(100) NOT NULL,
            role VARCHAR(20) DEFAULT 'user',
            is_active BOOLEAN DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            last_login TIMESTAMP
        )
    ''')
    
    admin_email = 'admin@birdsong.com'
    admin_password = 'SecurePass123'
    admin_name = 'Admin User'
    
    # Delete existing admin user if exists
    cursor.execute('DELETE FROM user WHERE email = ?', (admin_email,))
    
    # Create new admin user
    password_hash = generate_password_hash(admin_password)
    cursor.execute('''
        INSERT INTO user (email, password_hash, name, role, is_active)
        VALUES (?, ?, ?, ?, ?)
    ''', (admin_email, password_hash, admin_name, 'admin', True))
    
    conn.commit()
    
    # Verify user was created
    cursor.execute('SELECT id, email, name, role FROM user WHERE email = ?', (admin_email,))
    user = cursor.fetchone()
    
    if user:
        print(f"✅ Admin user created successfully:")
        print(f"   ID: {user[0]}")
        print(f"   Email: {user[1]}")
        print(f"   Name: {user[2]}")
        print(f"   Role: {user[3]}")
    else:
        print("❌ Failed to create admin user")
    
    conn.close()

if __name__ == '__main__':
    create_admin_user()
