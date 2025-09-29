import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PremiumDashboard from './components/PremiumDashboard';
import MarketplaceManager from './components/MarketplaceManager';
import BillingManager from './components/BillingManager';
import TeamManager from './components/TeamManager';
import NotificationCenter from './components/NotificationCenter';
import AdminTroubleshooting from './components/AdminTroubleshooting';
import LandingPage from './components/LandingPage';
import SecureLogin from './components/SecureLogin';
import FAQ from './components/FAQ';
import GuestPreview from './components/GuestPreview';
import { 
  FeaturesPage, 
  PricingPage, 
  AboutPage, 
  HelpCenterPage, 
  DocumentationPage, 
  BlogPage 
} from './components/FooterPages';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Globe, 
  CreditCard, 
  Users, 
  Bell, 
  Settings,
  Crown,
  Star,
  Activity
} from 'lucide-react';
import './App.css';

const MainApp = () => {
  const [activeView, setActiveView] = useState('premium-dashboard');
  const [showLogin, setShowLogin] = useState(false);
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'faq', 'preview'
  const { user } = useAuth();

  const navigationItems = [
    {
      id: 'premium-dashboard',
      label: 'Premium Analytics',
      icon: BarChart3,
      component: PremiumDashboard,
      badge: 'Pro'
    },
    {
      id: 'marketplace',
      label: 'Marketplace Manager',
      icon: Globe,
      component: MarketplaceManager,
      badge: null
    },
    {
      id: 'billing',
      label: 'Billing & Subscription',
      icon: CreditCard,
      component: BillingManager,
      badge: null
    },
    {
      id: 'team',
      label: 'Team Management',
      icon: Users,
      component: TeamManager,
      badge: null
    },
    {
      id: 'notifications',
      label: 'Notification Center',
      icon: Bell,
      component: NotificationCenter,
      badge: '4'
    },
    {
      id: 'admin',
      label: 'Admin Tools',
      icon: Settings,
      component: AdminTroubleshooting,
      badge: 'Admin'
    }
  ];

  const ActiveComponent = navigationItems.find(item => item.id === activeView)?.component || PremiumDashboard;

  // Handle URL hash routing for guest features
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash === 'faq') setCurrentPage('faq');
      else if (hash === 'preview') setCurrentPage('preview');
      else if (hash === 'features') setCurrentPage('features');
      else if (hash === 'pricing') setCurrentPage('pricing');
      else if (hash === 'about') setCurrentPage('about');
      else if (hash === 'help') setCurrentPage('help');
      else if (hash === 'documentation') setCurrentPage('documentation');
      else if (hash === 'blog') setCurrentPage('blog');
      else setCurrentPage('home');
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Show FAQ page
  if (currentPage === 'faq') {
    return <FAQ onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }} />;
  }

  // Show guest preview
  if (currentPage === 'preview') {
    return <GuestPreview 
      onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }}
      onGetStarted={() => setShowLogin(true)}
    />;
  }

  // Show footer pages
  if (currentPage === 'features') {
    return <FeaturesPage onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }} />;
  }
  if (currentPage === 'pricing') {
    return <PricingPage onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }} />;
  }
  if (currentPage === 'about') {
    return <AboutPage onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }} />;
  }
  if (currentPage === 'help') {
    return <HelpCenterPage onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }} />;
  }
  if (currentPage === 'documentation') {
    return <DocumentationPage onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }} />;
  }
  if (currentPage === 'blog') {
    return <BlogPage onBackToHome={() => { setCurrentPage('home'); window.location.hash = ''; }} />;
  }

  // Show landing page if not authenticated
  if (!user && !showLogin) {
    return <LandingPage 
      onGetStarted={() => setShowLogin(true)}
      onShowFAQ={() => { setCurrentPage('faq'); window.location.hash = 'faq'; }}
      onShowPreview={() => { setCurrentPage('preview'); window.location.hash = 'preview'; }}
    />;
  }

  // Show login page if requested
  if (!user && showLogin) {
    return <SecureLogin />;
  }

  // Show main dashboard for authenticated users
  return (
    <div className="min-h-screen bg-gray-50">
      <ProtectedRoute>
          {/* Premium Header */}
          <div className="bg-white border-b shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Crown className="h-8 w-8 text-yellow-500" />
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Bird Song SyncMaster Suite
                    </h1>
                  </div>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white">
                    <Star className="h-3 w-3 mr-1" />
                    Enterprise Pro
                  </Badge>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Activity className="h-4 w-4 text-green-500" />
                    <span>All Systems Operational</span>
                  </div>
                  <Header />
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Bar */}
          <div className="bg-white border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex space-x-1 py-3 overflow-x-auto">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  
                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? "default" : "ghost"}
                      onClick={() => setActiveView(item.id)}
                      className={`flex items-center space-x-2 whitespace-nowrap ${
                        isActive 
                          ? 'bg-blue-600 text-white hover:bg-blue-700' 
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                      {item.badge && (
                        <Badge 
                          variant={isActive ? "secondary" : "outline"} 
                          className={`ml-1 text-xs ${
                            isActive 
                              ? 'bg-white text-blue-600' 
                              : item.badge === 'Pro' || item.badge === 'Admin'
                                ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
                                : 'bg-red-100 text-red-800 border-red-300'
                          }`}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ActiveComponent />
          </div>
        </ProtectedRoute>
      </div>
    );
};

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
