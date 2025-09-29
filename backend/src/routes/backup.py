from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user import db
from src.models.inventory import Customer, Product, Order, OrderItem, MarketplaceSync
from datetime import datetime, timedelta
import os
import json
import sqlite3
import shutil
import boto3
from botocore.exceptions import ClientError
import logging

backup_bp = Blueprint('backup', __name__)

class BackupManager:
    def __init__(self):
        self.backup_dir = os.path.join(os.path.dirname(__file__), '..', 'backups')
        self.ensure_backup_directory()
        
        # AWS S3 Configuration (set these environment variables in production)
        self.aws_access_key = os.environ.get('AWS_ACCESS_KEY_ID')
        self.aws_secret_key = os.environ.get('AWS_SECRET_ACCESS_KEY')
        self.s3_bucket = os.environ.get('S3_BACKUP_BUCKET', 'bird-song-backups')
        self.s3_region = os.environ.get('AWS_REGION', 'us-east-1')
        
        # Initialize S3 client if credentials are available
        self.s3_client = None
        if self.aws_access_key and self.aws_secret_key:
            try:
                self.s3_client = boto3.client(
                    's3',
                    aws_access_key_id=self.aws_access_key,
                    aws_secret_access_key=self.aws_secret_key,
                    region_name=self.s3_region
                )
            except Exception as e:
                logging.error(f"Failed to initialize S3 client: {str(e)}")
    
    def ensure_backup_directory(self):
        """Ensure backup directory exists"""
        if not os.path.exists(self.backup_dir):
            os.makedirs(self.backup_dir)
    
    def create_database_backup(self):
        """Create a full database backup"""
        try:
            timestamp = datetime.utcnow().strftime('%Y%m%d_%H%M%S')
            backup_filename = f"database_backup_{timestamp}.db"
            backup_path = os.path.join(self.backup_dir, backup_filename)
            
            # Get database path
            db_path = os.path.join(os.path.dirname(__file__), '..', 'database', 'app.db')
            
            # Create backup copy
            shutil.copy2(db_path, backup_path)
            
            # Upload to S3 if configured
            s3_url = None
            if self.s3_client:
                s3_url = self.upload_to_s3(backup_path, f"database_backups/{backup_filename}")
            
            return {
                'success': True,
                'backup_file': backup_filename,
                'local_path': backup_path,
                's3_url': s3_url,
                'timestamp': timestamp,
                'size': os.path.getsize(backup_path)
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }
    
    def create_data_export(self):
        """Create JSON export of all customer data"""
        try:
            timestamp = datetime.utcnow().strftime('%Y%m%d_%H%M%S')
            export_filename = f"data_export_{timestamp}.json"
            export_path = os.path.join(self.backup_dir, export_filename)
            
            # Export all data
            export_data = {
                'export_timestamp': datetime.utcnow().isoformat(),
                'customers': [customer.to_dict() for customer in Customer.query.all()],
                'products': [product.to_dict() for product in Product.query.all()],
                'orders': [order.to_dict() for order in Order.query.all()],
                'marketplace_syncs': [sync.to_dict() for sync in MarketplaceSync.query.all()]
            }
            
            # Write to file
            with open(export_path, 'w') as f:
                json.dump(export_data, f, indent=2, default=str)
            
            # Upload to S3 if configured
            s3_url = None
            if self.s3_client:
                s3_url = self.upload_to_s3(export_path, f"data_exports/{export_filename}")
            
            return {
                'success': True,
                'export_file': export_filename,
                'local_path': export_path,
                's3_url': s3_url,
                'timestamp': timestamp,
                'size': os.path.getsize(export_path),
                'record_counts': {
                    'customers': len(export_data['customers']),
                    'products': len(export_data['products']),
                    'orders': len(export_data['orders']),
                    'marketplace_syncs': len(export_data['marketplace_syncs'])
                }
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }
    
    def upload_to_s3(self, local_path, s3_key):
        """Upload file to S3 bucket"""
        try:
            self.s3_client.upload_file(local_path, self.s3_bucket, s3_key)
            return f"s3://{self.s3_bucket}/{s3_key}"
        except ClientError as e:
            logging.error(f"Failed to upload to S3: {str(e)}")
            return None
    
    def list_backups(self):
        """List all available backups"""
        try:
            local_backups = []
            if os.path.exists(self.backup_dir):
                for filename in os.listdir(self.backup_dir):
                    if filename.endswith(('.db', '.json')):
                        file_path = os.path.join(self.backup_dir, filename)
                        local_backups.append({
                            'filename': filename,
                            'size': os.path.getsize(file_path),
                            'created': datetime.fromtimestamp(os.path.getctime(file_path)).isoformat(),
                            'type': 'database' if filename.endswith('.db') else 'export'
                        })
            
            # List S3 backups if configured
            s3_backups = []
            if self.s3_client:
                try:
                    response = self.s3_client.list_objects_v2(Bucket=self.s3_bucket)
                    if 'Contents' in response:
                        for obj in response['Contents']:
                            s3_backups.append({
                                'filename': obj['Key'].split('/')[-1],
                                'size': obj['Size'],
                                'created': obj['LastModified'].isoformat(),
                                'type': 'database' if obj['Key'].endswith('.db') else 'export',
                                's3_key': obj['Key']
                            })
                except ClientError:
                    pass  # S3 bucket might not exist yet
            
            return {
                'success': True,
                'local_backups': sorted(local_backups, key=lambda x: x['created'], reverse=True),
                's3_backups': sorted(s3_backups, key=lambda x: x['created'], reverse=True)
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }
    
    def cleanup_old_backups(self, days_to_keep=30):
        """Clean up backups older than specified days"""
        try:
            cutoff_date = datetime.utcnow() - timedelta(days=days_to_keep)
            deleted_files = []
            
            # Clean up local backups
            if os.path.exists(self.backup_dir):
                for filename in os.listdir(self.backup_dir):
                    file_path = os.path.join(self.backup_dir, filename)
                    if os.path.getctime(file_path) < cutoff_date.timestamp():
                        os.remove(file_path)
                        deleted_files.append(filename)
            
            return {
                'success': True,
                'deleted_files': deleted_files,
                'cutoff_date': cutoff_date.isoformat()
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

# Initialize backup manager
backup_manager = BackupManager()

@backup_bp.route('/create', methods=['POST'])
@jwt_required()
def create_backup():
    """Create a full backup of the database and data"""
    try:
        # Check if user is admin
        current_user_id = get_jwt_identity()
        # In production, add proper admin check here
        
        backup_type = request.json.get('type', 'full')  # full, database, export
        
        results = {}
        
        if backup_type in ['full', 'database']:
            results['database_backup'] = backup_manager.create_database_backup()
        
        if backup_type in ['full', 'export']:
            results['data_export'] = backup_manager.create_data_export()
        
        return jsonify({
            'success': True,
            'message': 'Backup created successfully',
            'results': results,
            'timestamp': datetime.utcnow().isoformat()
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@backup_bp.route('/list', methods=['GET'])
@jwt_required()
def list_backups():
    """List all available backups"""
    try:
        result = backup_manager.list_backups()
        return jsonify(result)
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@backup_bp.route('/cleanup', methods=['POST'])
@jwt_required()
def cleanup_backups():
    """Clean up old backups"""
    try:
        days_to_keep = request.json.get('days_to_keep', 30)
        result = backup_manager.cleanup_old_backups(days_to_keep)
        return jsonify(result)
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@backup_bp.route('/status', methods=['GET'])
@jwt_required()
def backup_status():
    """Get backup system status"""
    try:
        # Check S3 connectivity
        s3_status = 'not_configured'
        if backup_manager.s3_client:
            try:
                backup_manager.s3_client.head_bucket(Bucket=backup_manager.s3_bucket)
                s3_status = 'connected'
            except ClientError:
                s3_status = 'error'
        
        # Get backup statistics
        backups = backup_manager.list_backups()
        
        return jsonify({
            'success': True,
            'status': {
                's3_configured': backup_manager.s3_client is not None,
                's3_status': s3_status,
                's3_bucket': backup_manager.s3_bucket,
                'local_backup_dir': backup_manager.backup_dir,
                'total_local_backups': len(backups.get('local_backups', [])) if backups['success'] else 0,
                'total_s3_backups': len(backups.get('s3_backups', [])) if backups['success'] else 0
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@backup_bp.route('/schedule', methods=['POST'])
@jwt_required()
def schedule_backup():
    """Schedule automatic backups (placeholder for cron job setup)"""
    try:
        schedule_config = request.json
        
        # In production, this would integrate with a task scheduler like Celery
        # For now, return configuration that can be used to set up cron jobs
        
        cron_commands = []
        
        if schedule_config.get('daily_backup', False):
            cron_commands.append({
                'schedule': '0 2 * * *',  # Daily at 2 AM
                'command': 'curl -X POST http://localhost:5000/api/backup/create -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d \'{"type": "full"}\'',
                'description': 'Daily full backup at 2 AM'
            })
        
        if schedule_config.get('weekly_cleanup', False):
            cron_commands.append({
                'schedule': '0 3 * * 0',  # Weekly on Sunday at 3 AM
                'command': 'curl -X POST http://localhost:5000/api/backup/cleanup -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d \'{"days_to_keep": 30}\'',
                'description': 'Weekly cleanup of old backups'
            })
        
        return jsonify({
            'success': True,
            'message': 'Backup schedule configured',
            'cron_commands': cron_commands,
            'instructions': 'Add these cron jobs to your system crontab for automatic backups'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
