import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  BarChart3,
  Globe,
  CreditCard,
  Users,
  Bell,
  Settings,
  Crown,
  Star,
  Activity,
  TrendingUp,
  Package,
  ShoppingCart,
  DollarSign,
  Eye,
  Lock,
  Play
} from 'lucide-react';

const GuestPreview = ({ onBackToHome, onGetStarted }) => {
  const [activeDemo, setActiveDemo] = useState('analytics');

  const demoSections = [
    {
      id: 'analytics',
      title: 'Premium Analytics Dashboard',
      icon: BarChart3,
      description: 'Real-time business insights and performance metrics',
      features: [
        'Revenue tracking across all marketplaces',
        'Interactive charts and trend analysis',
        'Product performance insights',
        'Profit margin calculations',
        'Custom date range reporting'
      ]
    },
    {
      id: 'marketplace',
      title: 'Marketplace Manager',
      icon: Globe,
      description: 'Centralized control of all your marketplace operations',
      features: [
        'Amazon, eBay, Shopify integration',
        'Real-time inventory synchronization',
        'Automated pricing rules',
        'Bulk listing management',
        'Performance monitoring'
      ]
    },
    {
      id: 'billing',
      title: 'Billing & Subscription',
      icon: CreditCard,
      description: 'Enterprise-grade billing and subscription management',
      features: [
        'Flexible subscription plans',
        'Usage analytics and limits',
        'Automated invoice generation',
        'Payment method management',
        'Billing history and reports'
      ]
    },
    {
      id: 'team',
      title: 'Team Management',
      icon: Users,
      description: 'Collaborative tools with role-based access control',
      features: [
        'Role-based permissions (Admin, Manager, User)',
        'Team member invitations',
        'Activity tracking and analytics',
        'Collaborative workflows',
        'Performance monitoring'
      ]
    },
    {
      id: 'notifications',
      title: 'Notification Center',
      icon: Bell,
      description: 'Smart alerts and real-time system notifications',
      features: [
        'Multi-channel notifications (Email, SMS, Push)',
        'Customizable alert categories',
        'Smart filtering and prioritization',
        'Quiet hours configuration',
        'Actionable notification insights'
      ]
    }
  ];

  const mockData = {
    analytics: {
      revenue: '$127,450',
      orders: '2,847',
      customers: '1,234',
      conversion: '3.2%',
      growth: '+23.5%'
    },
    marketplace: {
      amazon: { status: 'Connected', health: 98, orders: 1247 },
      ebay: { status: 'Connected', health: 95, orders: 892 },
      shopify: { status: 'Connected', health: 100, orders: 708 }
    },
    team: {
      members: 8,
      activeUsers: 6,
      totalOrders: 2847,
      avgPerformance: 94
    }
  };

  const renderDemoContent = () => {
    switch (activeDemo) {
      case 'analytics':
        return (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-600 font-medium">Total Revenue</p>
                      <p className="text-2xl font-bold text-blue-900">{mockData.analytics.revenue}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-blue-600" />
                  </div>
                  <p className="text-xs text-blue-700 mt-2">+23.5% from last month</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600 font-medium">Total Orders</p>
                      <p className="text-2xl font-bold text-green-900">{mockData.analytics.orders}</p>
                    </div>
                    <ShoppingCart className="h-8 w-8 text-green-600" />
                  </div>
                  <p className="text-xs text-green-700 mt-2">+18.2% from last month</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-600 font-medium">Customers</p>
                      <p className="text-2xl font-bold text-purple-900">{mockData.analytics.customers}</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <p className="text-xs text-purple-700 mt-2">+12.8% from last month</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-orange-600 font-medium">Conversion</p>
                      <p className="text-2xl font-bold text-orange-900">{mockData.analytics.conversion}</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-orange-600" />
                  </div>
                  <p className="text-xs text-orange-700 mt-2">+0.4% from last month</p>
                </CardContent>
              </Card>
            </div>

            {/* Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>30-day revenue performance across all marketplaces</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-16 w-16 text-blue-500 mx-auto mb-4" />
                    <p className="text-lg font-semibold text-gray-700">Interactive Analytics Charts</p>
                    <p className="text-sm text-gray-500">Real-time data visualization and insights</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'marketplace':
        return (
          <div className="space-y-6">
            {/* Marketplace Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(mockData.marketplace).map(([platform, data]) => (
                <Card key={platform} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="capitalize text-lg">{platform}</CardTitle>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        {data.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Health Score</span>
                      <span className="font-semibold text-green-600">{data.health}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Orders Today</span>
                      <span className="font-semibold">{data.orders}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${data.health}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Automation Settings Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Automation Settings</CardTitle>
                <CardDescription>Configure intelligent automation rules for your marketplaces</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium">Auto Inventory Sync</p>
                      <p className="text-sm text-gray-600">Sync every 15 minutes</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium">Smart Pricing Rules</p>
                      <p className="text-sm text-gray-600">Competitive pricing enabled</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Low Stock Alerts</p>
                      <p className="text-sm text-gray-600">Alert when stock &lt; 10</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Configured</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'team':
        return (
          <div className="space-y-6">
            {/* Team Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="text-center">
                <CardContent className="p-4">
                  <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{mockData.team.members}</p>
                  <p className="text-sm text-gray-600">Team Members</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{mockData.team.activeUsers}</p>
                  <p className="text-sm text-gray-600">Active Today</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <ShoppingCart className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{mockData.team.totalOrders}</p>
                  <p className="text-sm text-gray-600">Orders Processed</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{mockData.team.avgPerformance}%</p>
                  <p className="text-sm text-gray-600">Avg Performance</p>
                </CardContent>
              </Card>
            </div>

            {/* Team Members List */}
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>Manage your team with role-based access control</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Sarah Johnson', role: 'Admin', status: 'Active', performance: 98 },
                    { name: 'Mike Chen', role: 'Manager', status: 'Active', performance: 95 },
                    { name: 'Emily Davis', role: 'User', status: 'Active', performance: 92 },
                    { name: 'John Smith', role: 'User', status: 'Offline', performance: 88 }
                  ].map((member, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-semibold text-sm">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-gray-600">{member.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium">{member.performance}%</span>
                        <Badge variant={member.status === 'Active' ? 'default' : 'secondary'}>
                          {member.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <Card>
            <CardContent className="p-8 text-center">
              <Eye className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Feature Preview</h3>
              <p className="text-gray-600">Select a feature from the navigation to see it in action.</p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBackToHome} className="p-2">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <Crown className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Bird Song SyncMaster
                </h1>
              </div>
              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">
                <Eye className="h-3 w-3 mr-1" />
                Guest Preview
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button onClick={onGetStarted} className="bg-blue-600 hover:bg-blue-700">
                Get Started Now
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 py-3 overflow-x-auto">
            {demoSections.map((section) => {
              const Icon = section.icon;
              const isActive = activeDemo === section.id;
              
              return (
                <Button
                  key={section.id}
                  variant={isActive ? "default" : "ghost"}
                  onClick={() => setActiveDemo(section.id)}
                  className={`flex items-center space-x-2 whitespace-nowrap ${
                    isActive 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{section.title}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Feature Info Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  {demoSections.find(s => s.id === activeDemo)?.icon && 
                    React.createElement(demoSections.find(s => s.id === activeDemo).icon, { 
                      className: "h-5 w-5 text-blue-600" 
                    })
                  }
                  <CardTitle className="text-lg">
                    {demoSections.find(s => s.id === activeDemo)?.title || 'Select Feature'}
                  </CardTitle>
                </div>
                <CardDescription>
                  {demoSections.find(s => s.id === activeDemo)?.description || 'Choose a feature to preview'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {demoSections.find(s => s.id === activeDemo)?.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Lock className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Preview Mode</span>
                  </div>
                  <p className="text-xs text-blue-700">
                    This is a demonstration of the actual platform features. 
                    Sign up to access the full functionality.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Demo Content */}
          <div className="lg:col-span-3">
            {renderDemoContent()}
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-12">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Experience the Full Platform?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            This preview shows just a glimpse of what Bird Song SyncMaster can do for your business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
            >
              Get Started Now
              <Play className="h-5 w-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={onBackToHome}
              className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestPreview;
