#!/bin/bash

# Bird Song SyncMaster Suite - Easy Installation Script
# This script automates the installation process for your marketplace management platform

set -e  # Exit on any error

echo "🎵 Bird Song SyncMaster Suite - Installation Script"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   print_error "This script should not be run as root for security reasons"
   exit 1
fi

# Check prerequisites
print_status "Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18+ is required. Current version: $(node --version)"
    exit 1
fi

# Check Python
if ! command -v python3 &> /dev/null; then
    print_error "Python 3 is not installed. Please install Python 3.8+ from https://python.org/"
    exit 1
fi

PYTHON_VERSION=$(python3 --version | cut -d' ' -f2 | cut -d'.' -f1-2)
if ! python3 -c "import sys; exit(0 if sys.version_info >= (3, 8) else 1)"; then
    print_error "Python 3.8+ is required. Current version: $(python3 --version)"
    exit 1
fi

# Check pip
if ! command -v pip3 &> /dev/null; then
    print_error "pip3 is not installed. Please install pip3"
    exit 1
fi

print_success "All prerequisites are satisfied!"
echo ""

# Installation options
echo "Choose installation type:"
echo "1) Development (with hot reload)"
echo "2) Production (optimized build)"
echo ""
read -p "Enter your choice (1 or 2): " INSTALL_TYPE

case $INSTALL_TYPE in
    1)
        INSTALL_MODE="development"
        ;;
    2)
        INSTALL_MODE="production"
        ;;
    *)
        print_error "Invalid choice. Please run the script again."
        exit 1
        ;;
esac

print_status "Installing in $INSTALL_MODE mode..."
echo ""

# Install frontend dependencies
print_status "Installing frontend dependencies..."
cd frontend
if npm install; then
    print_success "Frontend dependencies installed successfully"
else
    print_error "Failed to install frontend dependencies"
    exit 1
fi

# Build frontend for production
if [ "$INSTALL_MODE" = "production" ]; then
    print_status "Building frontend for production..."
    if npm run build; then
        print_success "Frontend built successfully"
    else
        print_error "Failed to build frontend"
        exit 1
    fi
fi

cd ..

# Install backend dependencies
print_status "Installing backend dependencies..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    print_status "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install Python dependencies
if pip install -r requirements.txt; then
    print_success "Backend dependencies installed successfully"
else
    print_error "Failed to install backend dependencies"
    exit 1
fi

# Create environment file if it doesn't exist
if [ ! -f ".env" ]; then
    print_status "Creating environment configuration file..."
    cp .env.example .env
    print_warning "Please edit backend/.env file with your configuration before starting the application"
fi

# Create database directory
mkdir -p database

# Initialize database and create admin user
print_status "Initializing database..."
if python src/main.py --init-db; then
    print_success "Database initialized successfully"
else
    print_warning "Database initialization completed (may have been already initialized)"
fi

cd ..

# Create startup scripts
print_status "Creating startup scripts..."

# Development startup script
cat > start-dev.sh << 'EOF'
#!/bin/bash
echo "🎵 Starting Bird Song SyncMaster Suite (Development Mode)"
echo "======================================================="

# Start backend
cd backend
source venv/bin/activate
echo "Starting backend server..."
python src/main.py &
BACKEND_PID=$!

# Start frontend
cd ../frontend
echo "Starting frontend development server..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Application started successfully!"
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000"
echo "👤 Admin Login: admin@birdsong.com / SecurePass123"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for Ctrl+C
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
EOF

# Production startup script
cat > start-prod.sh << 'EOF'
#!/bin/bash
echo "🎵 Starting Bird Song SyncMaster Suite (Production Mode)"
echo "======================================================="

cd backend
source venv/bin/activate
echo "Starting production server..."
python src/main.py

echo ""
echo "✅ Application started successfully!"
echo "🌐 Application: http://localhost:5000"
echo "👤 Admin Login: admin@birdsong.com / SecurePass123"
EOF

# Make scripts executable
chmod +x start-dev.sh start-prod.sh

print_success "Startup scripts created successfully"

# Installation complete
echo ""
echo "🎉 Installation Complete!"
echo "========================"
echo ""
print_success "Bird Song SyncMaster Suite has been installed successfully!"
echo ""
echo "📋 Next Steps:"
echo "1. Edit backend/.env with your configuration (Stripe keys, domain, etc.)"
echo "2. Start the application:"
if [ "$INSTALL_MODE" = "development" ]; then
    echo "   ./start-dev.sh"
    echo ""
    echo "🌐 Your application will be available at:"
    echo "   Frontend: http://localhost:3000"
    echo "   Backend API: http://localhost:5000"
else
    echo "   ./start-prod.sh"
    echo ""
    echo "🌐 Your application will be available at:"
    echo "   http://localhost:5000"
fi
echo ""
echo "👤 Default Admin Login:"
echo "   Email: admin@birdsong.com"
echo "   Password: SecurePass123"
echo ""
echo "📚 Documentation:"
echo "   README.md - Overview and features"
echo "   DEPLOYMENT.md - Production deployment guide"
echo ""
echo "🆘 Support:"
echo "   GitHub: https://github.com/tremitch1978/Bird-Song-SyncMaster-Suite"
echo "   Email: support@birdsong.com"
echo ""
print_warning "Remember to change the default admin password after first login!"
echo ""
print_success "Happy selling! 🚀"
