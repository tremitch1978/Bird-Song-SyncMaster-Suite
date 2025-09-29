# Bird Song SyncMaster Suite - Deployment Guide

## 🚀 Quick Start Deployment

Deploy the Bird Song SyncMaster Suite to your own domain in minutes with this comprehensive guide.

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.8+ and pip
- Domain name and hosting provider
- SSL certificate (recommended)

## 🏗️ Deployment Options

### Option 1: Full-Stack Single Server (Recommended)

**Best for:** Small to medium businesses, easy management

```bash
# 1. Clone the repository
git clone https://github.com/tremitch1978/Bird-Song-SyncMaster-Suite.git
cd Bird-Song-SyncMaster-Suite

# 2. Install dependencies
cd frontend && npm install && npm run build
cd ../backend && pip install -r requirements.txt

# 3. Configure environment
cp .env.example .env
# Edit .env with your settings

# 4. Initialize database
python src/main.py

# 5. Start the application
python src/main.py
```

Your application will be available at `http://your-domain.com`

### Option 2: Separate Frontend/Backend Hosting

**Best for:** Scalable production environments

#### Frontend (Static Hosting)
Deploy to Netlify, Vercel, or AWS S3:

```bash
cd frontend
npm install
npm run build
# Upload 'dist' folder to your static hosting provider
```

#### Backend (API Server)
Deploy to Heroku, DigitalOcean, or AWS:

```bash
cd backend
pip install -r requirements.txt
# Configure your hosting provider to run: python src/main.py
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Application Settings
SECRET_KEY=your-super-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-key-here
FLASK_ENV=production

# Database
DATABASE_URL=sqlite:///app.db

# Stripe Configuration (Required for payments)
STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_key
STRIPE_SECRET_KEY=sk_live_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Email Configuration (Optional)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@domain.com
SMTP_PASSWORD=your-app-password

# Admin Configuration
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=YourSecurePassword123
```

### Frontend Configuration

Update `frontend/src/config.js`:

```javascript
export const API_BASE_URL = 'https://api.yourdomain.com';
export const STRIPE_PUBLISHABLE_KEY = 'pk_live_your_stripe_key';
```

## 🔧 Hosting Provider Setup

### Netlify (Frontend)

1. Connect your GitHub repository
2. Build command: `cd frontend && npm run build`
3. Publish directory: `frontend/dist`
4. Add environment variables in Netlify dashboard

### Heroku (Backend)

1. Create new Heroku app
2. Connect GitHub repository
3. Add buildpack: `heroku/python`
4. Set environment variables in Heroku dashboard
5. Deploy from GitHub

### DigitalOcean App Platform

1. Create new app from GitHub
2. Configure build and run commands
3. Set environment variables
4. Deploy

### AWS (Advanced)

- **Frontend:** S3 + CloudFront
- **Backend:** EC2 or Elastic Beanstalk
- **Database:** RDS (for production scale)

## 🗄️ Database Setup

### SQLite (Default - Good for small/medium scale)
No additional setup required. Database file created automatically.

### PostgreSQL (Recommended for production)

```bash
# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Create database
sudo -u postgres createdb birdsong_syncmaster

# Update DATABASE_URL in .env
DATABASE_URL=postgresql://username:password@localhost/birdsong_syncmaster
```

### MySQL

```bash
# Install MySQL
sudo apt install mysql-server

# Create database
mysql -u root -p
CREATE DATABASE birdsong_syncmaster;

# Update DATABASE_URL in .env
DATABASE_URL=mysql://username:password@localhost/birdsong_syncmaster
```

## 💳 Stripe Integration Setup

1. **Create Stripe Account:** https://stripe.com
2. **Get API Keys:** Dashboard → Developers → API keys
3. **Create Products:** 
   - Starter Plan: $49/month
   - Professional Plan: $100/month  
   - Enterprise Plan: $299/month
4. **Set up Webhooks:** Point to `https://yourdomain.com/api/payments/webhook`

## 📧 Email Configuration

### Gmail SMTP
1. Enable 2-factor authentication
2. Generate app password
3. Use in SMTP_PASSWORD environment variable

### SendGrid
1. Create SendGrid account
2. Get API key
3. Configure SMTP settings

## 🔒 SSL Certificate Setup

### Let's Encrypt (Free)
```bash
sudo apt install certbot
sudo certbot --nginx -d yourdomain.com
```

### Cloudflare (Recommended)
1. Add domain to Cloudflare
2. Update nameservers
3. Enable SSL/TLS encryption

## 🚀 Production Deployment Checklist

- [ ] Domain name configured
- [ ] SSL certificate installed
- [ ] Environment variables set
- [ ] Database configured
- [ ] Stripe integration tested
- [ ] Email delivery tested
- [ ] Admin user created
- [ ] Backup system configured
- [ ] Monitoring setup

## 🔧 Maintenance

### Regular Backups
```bash
# Database backup
python scripts/backup_database.py

# File backup
tar -czf backup-$(date +%Y%m%d).tar.gz /path/to/application
```

### Updates
```bash
git pull origin main
cd frontend && npm install && npm run build
cd ../backend && pip install -r requirements.txt
# Restart application
```

### Monitoring
- Set up uptime monitoring (UptimeRobot, Pingdom)
- Configure error tracking (Sentry)
- Monitor server resources

## 🆘 Troubleshooting

### Common Issues

**Login not working:**
- Check JWT_SECRET_KEY is set
- Verify database connection
- Check admin user exists

**Payments failing:**
- Verify Stripe keys are correct
- Check webhook endpoint is accessible
- Test in Stripe dashboard

**Email not sending:**
- Verify SMTP credentials
- Check firewall settings
- Test with email provider

### Support

For deployment assistance:
- Check GitHub Issues
- Review documentation
- Contact support at support@birdsong.com

## 📊 Performance Optimization

### Frontend
- Enable gzip compression
- Use CDN for static assets
- Implement caching headers

### Backend
- Use production WSGI server (Gunicorn)
- Configure database connection pooling
- Implement Redis for caching

### Database
- Add database indexes
- Regular maintenance
- Monitor query performance

---

**🎉 Congratulations!** Your Bird Song SyncMaster Suite is now deployed and ready to serve customers on your own domain with no external branding or dependencies.
