import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  Home,
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Bell,
  Menu,
  X,
  Brain,
  CreditCard,
  HelpCircle,
  LogOut,
  User,
  Search,
  Plus,
  Filter,
  Download,
  Upload,
  Zap
} from 'lucide-react';

const MobileNavigation = ({ currentView, onViewChange, notifications = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isInstallable, setIsInstallable] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  // PWA Install functionality
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstallable(false);
      }
      setDeferredPrompt(null);
    }
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, badge: null },
    { id: 'analytics', label: 'AI Analytics', icon: Brain, badge: 'NEW' },
    { id: 'marketplace', label: 'Marketplace', icon: Package, badge: null },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, badge: '12' },
    { id: 'team', label: 'Team', icon: Users, badge: null },
    { id: 'billing', label: 'Billing', icon: CreditCard, badge: null },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: notifications > 0 ? notifications.toString() : null }
  ];

  const quickActions = [
    { id: 'add-product', label: 'Add Product', icon: Plus, color: 'bg-blue-500' },
    { id: 'sync-all', label: 'Sync All', icon: Zap, color: 'bg-green-500' },
    { id: 'export-data', label: 'Export', icon: Download, color: 'bg-purple-500' },
    { id: 'import-data', label: 'Import', icon: Upload, color: 'bg-orange-500' }
  ];

  const handleNavigation = (viewId) => {
    onViewChange(viewId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden">
        <div className="grid grid-cols-5 h-16">
          {navigationItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
                currentView === item.id 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <div className="relative">
                <item.icon className="h-5 w-5" />
                {item.badge && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-xs"
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
          
          {/* Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button className="flex flex-col items-center justify-center space-y-1 text-gray-600 hover:text-blue-600 transition-colors">
                <Menu className="h-5 w-5" />
                <span className="text-xs font-medium">More</span>
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-6 border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold">Bird Song</h2>
                      <p className="text-blue-100 text-sm">SyncMaster Suite</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="text-white hover:bg-white/20"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* PWA Install Banner */}
                {isInstallable && (
                  <div className="p-4 bg-blue-50 border-b">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-sm">Install App</h3>
                        <p className="text-xs text-gray-600">Get the full experience</p>
                      </div>
                      <Button size="sm" onClick={handleInstallClick}>
                        Install
                      </Button>
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-sm mb-3 text-gray-700">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {quickActions.map((action) => (
                      <button
                        key={action.id}
                        className="flex items-center gap-2 p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                        onClick={() => {
                          // Handle quick action
                          setIsOpen(false);
                        }}
                      >
                        <div className={`p-1.5 rounded ${action.color} text-white`}>
                          <action.icon className="h-3 w-3" />
                        </div>
                        <span className="text-xs font-medium">{action.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Navigation Items */}
                <div className="flex-1 p-4">
                  <h3 className="font-semibold text-sm mb-3 text-gray-700">Navigation</h3>
                  <div className="space-y-1">
                    {navigationItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleNavigation(item.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                          currentView === item.id
                            ? 'bg-blue-100 text-blue-700'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="h-5 w-5" />
                          <span className="font-medium">{item.label}</span>
                        </div>
                        {item.badge && (
                          <Badge 
                            variant={item.badge === 'NEW' ? 'default' : 'destructive'}
                            className="text-xs"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-4 border-t bg-gray-50">
                  <div className="space-y-2">
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
                      <User className="h-5 w-5" />
                      <span className="font-medium">Profile</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
                      <HelpCircle className="h-5 w-5" />
                      <span className="font-medium">Help & Support</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-red-600">
                      <LogOut className="h-5 w-5" />
                      <span className="font-medium">Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Top Bar */}
      <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40 md:hidden">
        <div className="flex items-center justify-between p-4">
          <div>
            <h1 className="text-lg font-bold text-gray-900">
              {navigationItems.find(item => item.id === currentView)?.label || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Filter className="h-5 w-5" />
            </Button>
            <div className="relative">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>
              {notifications > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                >
                  {notifications}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Content Padding */}
      <div className="md:hidden">
        <div className="h-16"></div> {/* Top bar spacer */}
        <div className="pb-20"></div> {/* Bottom nav spacer */}
      </div>
    </>
  );
};

export default MobileNavigation;
