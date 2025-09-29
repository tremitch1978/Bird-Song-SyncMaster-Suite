import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  ShoppingCart, 
  Users,
  Target,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Zap,
  Globe,
  Star,
  Award,
  Crown
} from 'lucide-react';

const PremiumDashboard = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [loading, setLoading] = useState(false);
  const [analyticsData, setAnalyticsData] = useState(null);

  // Premium color palette
  const colors = {
    primary: '#2563eb',
    secondary: '#7c3aed',
    success: '#059669',
    warning: '#d97706',
    danger: '#dc2626',
    accent: '#0891b2'
  };

  // Mock premium analytics data
  const mockAnalyticsData = {
    kpis: {
      revenue: { value: 847250, change: 23.5, trend: 'up' },
      orders: { value: 12847, change: 18.2, trend: 'up' },
      customers: { value: 3421, change: 12.8, trend: 'up' },
      conversion: { value: 4.2, change: -2.1, trend: 'down' }
    },
    revenueData: [
      { month: 'Jan', revenue: 65000, orders: 890, customers: 245 },
      { month: 'Feb', revenue: 72000, orders: 1020, customers: 289 },
      { month: 'Mar', revenue: 68000, orders: 950, customers: 267 },
      { month: 'Apr', revenue: 78000, orders: 1150, customers: 312 },
      { month: 'May', revenue: 85000, orders: 1280, customers: 356 },
      { month: 'Jun', revenue: 92000, orders: 1420, customers: 398 }
    ],
    marketplaceData: [
      { name: 'Amazon', value: 45, revenue: 380250, color: '#ff9500' },
      { name: 'eBay', value: 28, revenue: 237100, color: '#0064d2' },
      { name: 'Shopify', value: 27, revenue: 229900, color: '#95bf47' }
    ],
    performanceMetrics: [
      { metric: 'Sync Speed', value: 98, target: 95, status: 'excellent' },
      { metric: 'API Uptime', value: 99.9, target: 99.5, status: 'excellent' },
      { metric: 'Order Processing', value: 94, target: 90, status: 'good' },
      { metric: 'Customer Satisfaction', value: 87, target: 85, status: 'good' },
      { metric: 'Error Rate', value: 0.8, target: 2.0, status: 'excellent' }
    ],
    topProducts: [
      { name: 'Premium Wireless Headphones', sales: 1247, revenue: 124700, margin: 35 },
      { name: 'Smart Home Security System', sales: 892, revenue: 178400, margin: 42 },
      { name: 'Professional Camera Lens', sales: 634, revenue: 190200, margin: 38 },
      { name: 'Gaming Mechanical Keyboard', sales: 1156, revenue: 92480, margin: 28 },
      { name: 'Fitness Tracking Watch', sales: 2341, revenue: 468200, margin: 31 }
    ]
  };

  useEffect(() => {
    setAnalyticsData(mockAnalyticsData);
  }, [timeRange]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-50 border-green-200';
      case 'good': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const KPICard = ({ title, value, change, trend, icon: Icon, format = 'number' }) => (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className="h-4 w-4 text-gray-400" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {format === 'currency' ? formatCurrency(value) : 
           format === 'percentage' ? `${value}%` : formatNumber(value)}
        </div>
        <div className="flex items-center space-x-1 text-xs">
          {trend === 'up' ? (
            <TrendingUp className="h-3 w-3 text-green-500" />
          ) : (
            <TrendingDown className="h-3 w-3 text-red-500" />
          )}
          <span className={trend === 'up' ? 'text-green-600' : 'text-red-600'}>
            {Math.abs(change)}%
          </span>
          <span className="text-gray-500">vs last period</span>
        </div>
      </CardContent>
      <div className={`absolute top-0 right-0 w-1 h-full ${trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`} />
    </Card>
  );

  if (!analyticsData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Activity className="h-8 w-8 animate-spin mx-auto mb-2 text-blue-600" />
          <p>Loading premium analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Premium Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Crown className="h-6 w-6 text-yellow-500" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Premium Analytics Dashboard
            </h1>
          </div>
          <Badge variant="outline" className="bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-800 border-yellow-300">
            <Star className="h-3 w-3 mr-1" />
            Enterprise
          </Badge>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant={timeRange === '7d' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setTimeRange('7d')}
          >
            7 Days
          </Button>
          <Button 
            variant={timeRange === '30d' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setTimeRange('30d')}
          >
            30 Days
          </Button>
          <Button 
            variant={timeRange === '90d' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setTimeRange('90d')}
          >
            90 Days
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Revenue"
          value={analyticsData.kpis.revenue.value}
          change={analyticsData.kpis.revenue.change}
          trend={analyticsData.kpis.revenue.trend}
          icon={DollarSign}
          format="currency"
        />
        <KPICard
          title="Total Orders"
          value={analyticsData.kpis.orders.value}
          change={analyticsData.kpis.orders.change}
          trend={analyticsData.kpis.orders.trend}
          icon={ShoppingCart}
        />
        <KPICard
          title="Active Customers"
          value={analyticsData.kpis.customers.value}
          change={analyticsData.kpis.customers.change}
          trend={analyticsData.kpis.customers.trend}
          icon={Users}
        />
        <KPICard
          title="Conversion Rate"
          value={analyticsData.kpis.conversion.value}
          change={analyticsData.kpis.conversion.change}
          trend={analyticsData.kpis.conversion.trend}
          icon={Target}
          format="percentage"
        />
      </div>

      {/* Advanced Analytics Tabs */}
      <Tabs defaultValue="revenue" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="revenue" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Revenue Analytics</span>
          </TabsTrigger>
          <TabsTrigger value="marketplace" className="flex items-center space-x-2">
            <Globe className="h-4 w-4" />
            <span>Marketplace Performance</span>
          </TabsTrigger>
          <TabsTrigger value="products" className="flex items-center space-x-2">
            <Package className="h-4 w-4" />
            <span>Product Intelligence</span>
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center space-x-2">
            <Zap className="h-4 w-4" />
            <span>System Performance</span>
          </TabsTrigger>
        </TabsList>

        {/* Revenue Analytics Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <span>Revenue Trend</span>
                </CardTitle>
                <CardDescription>Monthly revenue performance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={analyticsData.revenueData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.primary} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={colors.primary} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      formatter={(value) => [formatCurrency(value), 'Revenue']}
                      labelStyle={{ color: '#333' }}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke={colors.primary} 
                      strokeWidth={3}
                      fill="url(#revenueGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-green-600" />
                  <span>Orders & Customers</span>
                </CardTitle>
                <CardDescription>Order volume and customer acquisition</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analyticsData.revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="orders" 
                      stroke={colors.success} 
                      strokeWidth={3}
                      dot={{ fill: colors.success, strokeWidth: 2, r: 4 }}
                      name="Orders"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="customers" 
                      stroke={colors.secondary} 
                      strokeWidth={3}
                      dot={{ fill: colors.secondary, strokeWidth: 2, r: 4 }}
                      name="New Customers"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Marketplace Performance Tab */}
        <TabsContent value="marketplace" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PieChartIcon className="h-5 w-5 text-purple-600" />
                  <span>Revenue Distribution</span>
                </CardTitle>
                <CardDescription>Revenue breakdown by marketplace</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={analyticsData.marketplaceData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {analyticsData.marketplaceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name, props) => [
                        `${value}% (${formatCurrency(props.payload.revenue)})`, 
                        'Market Share'
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-orange-600" />
                  <span>Marketplace Revenue</span>
                </CardTitle>
                <CardDescription>Revenue performance by platform</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analyticsData.marketplaceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      formatter={(value) => [formatCurrency(value), 'Revenue']}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                      {analyticsData.marketplaceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Product Intelligence Tab */}
        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-yellow-600" />
                <span>Top Performing Products</span>
              </CardTitle>
              <CardDescription>Best selling products with revenue and margin analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-semibold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-500">{formatNumber(product.sales)} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(product.revenue)}</p>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">Margin:</span>
                        <Badge variant={product.margin > 35 ? 'default' : product.margin > 25 ? 'secondary' : 'outline'}>
                          {product.margin}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analyticsData.performanceMetrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">{metric.metric}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{metric.value}%</span>
                      <Badge className={getStatusColor(metric.status)}>
                        {metric.status}
                      </Badge>
                    </div>
                    <Progress value={metric.value} className="h-2" />
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Target: {metric.target}%</span>
                      <span className={metric.value >= metric.target ? 'text-green-600' : 'text-red-600'}>
                        {metric.value >= metric.target ? '✓ On Target' : '⚠ Below Target'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PremiumDashboard;
