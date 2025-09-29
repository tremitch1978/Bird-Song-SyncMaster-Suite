import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Globe, 
  Settings, 
  Zap, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  RefreshCw,
  Play,
  Pause,
  BarChart3,
  TrendingUp,
  Package,
  ShoppingCart,
  DollarSign,
  Users,

  Database,
  Shield,
  Key,
  Activity
} from 'lucide-react';

const MarketplaceManager = () => {
  const [marketplaces, setMarketplaces] = useState([]);
  const [syncStatus, setSyncStatus] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Mock marketplace data
  const mockMarketplaces = [
    {
      id: 'amazon',
      name: 'Amazon',
      icon: '🛒',
      status: 'connected',
      lastSync: '2025-09-26T13:30:00Z',
      products: 1247,
      orders: 89,
      revenue: 45780,
      syncFrequency: 'hourly',
      autoSync: true,
      health: 98.5,
      apiCalls: 2847,
      errorRate: 0.8,
      config: {
        sellerId: 'A1EXAMPLE123456',
        marketplaceId: 'ATVPDKIKX0DER',
        region: 'us-east-1'
      }
    },
    {
      id: 'ebay',
      name: 'eBay',
      icon: '🏪',
      status: 'connected',
      lastSync: '2025-09-26T13:25:00Z',
      products: 892,
      orders: 34,
      revenue: 23450,
      syncFrequency: 'every-2-hours',
      autoSync: true,
      health: 96.2,
      apiCalls: 1923,
      errorRate: 2.1,
      config: {
        appId: 'YourAppI-d123-4567-8901-234567890123',
        siteId: '0'
      }
    },
    {
      id: 'shopify',
      name: 'Shopify',
      icon: '🛍️',
      status: 'connected',
      lastSync: '2025-09-26T13:35:00Z',
      products: 634,
      orders: 67,
      revenue: 34290,
      syncFrequency: '30-minutes',
      autoSync: true,
      health: 99.1,
      apiCalls: 3421,
      errorRate: 0.3,
      config: {
        shopName: 'your-shop-name',
        apiVersion: '2023-10'
      }
    }
  ];

  useEffect(() => {
    setMarketplaces(mockMarketplaces);
    fetchSyncStatus();
  }, []);

  const fetchSyncStatus = async () => {
    try {
      const response = await fetch('/api/marketplace/test/performance/metrics');
      const data = await response.json();
      if (data.success) {
        setSyncStatus(data.metrics.marketplaces);
      }
    } catch (err) {
      console.error('Failed to fetch sync status:', err);
    }
  };

  const handleSync = async (marketplaceId) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`/api/marketplace/test/sync/simulate/${marketplaceId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sync_type: 'all' }),
      });

      const data = await response.json();
      if (data.success) {
        setSuccess(`${marketplaceId} synchronization completed successfully`);
        fetchSyncStatus();
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Synchronization failed');
    } finally {
      setLoading(false);
    }
  };

  const toggleAutoSync = (marketplaceId, enabled) => {
    setMarketplaces(prev => 
      prev.map(mp => 
        mp.id === marketplaceId 
          ? { ...mp, autoSync: enabled }
          : mp
      )
    );
    setSuccess(`Auto-sync ${enabled ? 'enabled' : 'disabled'} for ${marketplaceId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'bg-green-100 text-green-800 border-green-200';
      case 'syncing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'error': return 'bg-red-100 text-red-800 border-red-200';
      case 'disconnected': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getHealthColor = (health) => {
    if (health >= 98) return 'text-green-600';
    if (health >= 95) return 'text-blue-600';
    if (health >= 90) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-3">
            <Globe className="h-8 w-8 text-blue-600" />
            <span>Marketplace Management</span>
          </h1>
          <p className="text-gray-600">Advanced marketplace integration and automation</p>
        </div>
        <Button onClick={fetchSyncStatus} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Status
        </Button>
      </div>

      {/* Status Messages */}
      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">{success}</AlertDescription>
        </Alert>
      )}

      {/* Marketplace Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {marketplaces.map((marketplace) => (
          <Card key={marketplace.id} className="relative overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{marketplace.icon}</span>
                  <div>
                    <CardTitle className="text-lg">{marketplace.name}</CardTitle>
                    <CardDescription>
                      Last sync: {formatTime(marketplace.lastSync)}
                    </CardDescription>
                  </div>
                </div>
                <Badge className={getStatusColor(marketplace.status)}>
                  {marketplace.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{formatNumber(marketplace.products)}</div>
                  <div className="text-xs text-gray-500">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{marketplace.orders}</div>
                  <div className="text-xs text-gray-500">Orders Today</div>
                </div>
              </div>

              {/* Revenue */}
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-xl font-bold">{formatCurrency(marketplace.revenue)}</div>
                <div className="text-sm text-gray-600">Revenue (30 days)</div>
              </div>

              {/* Health Score */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Health Score</span>
                  <span className={`text-sm font-bold ${getHealthColor(marketplace.health)}`}>
                    {marketplace.health}%
                  </span>
                </div>
                <Progress value={marketplace.health} className="h-2" />
              </div>

              {/* Auto Sync Toggle */}
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Auto Sync</span>
                </div>
                <Switch
                  checked={marketplace.autoSync}
                  onCheckedChange={(checked) => toggleAutoSync(marketplace.id, checked)}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => handleSync(marketplace.id)}
                  disabled={loading}
                  className="flex-1"
                >
                  <Play className="h-3 w-3 mr-1" />
                  Sync Now
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <Settings className="h-3 w-3 mr-1" />
                  Configure
                </Button>
              </div>
            </CardContent>
            
            {/* Status Indicator */}
            <div className={`absolute top-0 right-0 w-2 h-full ${
              marketplace.status === 'connected' ? 'bg-green-500' :
              marketplace.status === 'syncing' ? 'bg-blue-500' :
              marketplace.status === 'error' ? 'bg-red-500' : 'bg-gray-500'
            }`} />
          </Card>
        ))}
      </div>

      {/* Advanced Management Tabs */}
      <Tabs defaultValue="automation" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="automation">Automation Rules</TabsTrigger>
          <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
          <TabsTrigger value="configuration">API Configuration</TabsTrigger>
          <TabsTrigger value="monitoring">Real-time Monitoring</TabsTrigger>
        </TabsList>

        {/* Automation Rules Tab */}
        <TabsContent value="automation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-yellow-600" />
                <span>Intelligent Automation Rules</span>
              </CardTitle>
              <CardDescription>
                Configure automated actions based on marketplace events and conditions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Sync Frequency Settings */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {marketplaces.map((marketplace) => (
                  <div key={marketplace.id} className="space-y-4 p-4 border rounded-lg">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{marketplace.icon}</span>
                      <h3 className="font-semibold">{marketplace.name}</h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor={`sync-freq-${marketplace.id}`}>Sync Frequency</Label>
                        <Select defaultValue={marketplace.syncFrequency}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15-minutes">Every 15 minutes</SelectItem>
                            <SelectItem value="30-minutes">Every 30 minutes</SelectItem>
                            <SelectItem value="hourly">Every hour</SelectItem>
                            <SelectItem value="every-2-hours">Every 2 hours</SelectItem>
                            <SelectItem value="every-6-hours">Every 6 hours</SelectItem>
                            <SelectItem value="daily">Daily</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor={`auto-price-${marketplace.id}`}>Auto Price Updates</Label>
                        <Switch id={`auto-price-${marketplace.id}`} />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor={`auto-inventory-${marketplace.id}`}>Auto Inventory Sync</Label>
                        <Switch id={`auto-inventory-${marketplace.id}`} defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor={`auto-orders-${marketplace.id}`}>Auto Order Import</Label>
                        <Switch id={`auto-orders-${marketplace.id}`} defaultChecked />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Smart Rules */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Smart Automation Rules</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Low Stock Alert</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Enable alerts when stock &lt; 10</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Auto-pause listings</span>
                        <Switch />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Price Optimization</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Dynamic pricing</span>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Competitor monitoring</span>
                        <Switch defaultChecked />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total API Calls</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">7,191</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% from yesterday
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">98.1%</div>
                <div className="flex items-center text-xs text-green-600">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Excellent performance
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">183ms</div>
                <div className="flex items-center text-xs text-blue-600">
                  <Activity className="h-3 w-3 mr-1" />
                  Within target
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.9%</div>
                <div className="flex items-center text-xs text-yellow-600">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Monitor closely
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Marketplace Performance Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketplaces.map((marketplace) => (
                  <div key={marketplace.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <span className="text-xl">{marketplace.icon}</span>
                      <div>
                        <p className="font-medium">{marketplace.name}</p>
                        <p className="text-sm text-gray-500">
                          {formatNumber(marketplace.apiCalls)} API calls • {marketplace.errorRate}% error rate
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${getHealthColor(marketplace.health)}`}>
                        {marketplace.health}%
                      </div>
                      <div className="text-sm text-gray-500">Health Score</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Configuration Tab */}
        <TabsContent value="configuration" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketplaces.map((marketplace) => (
              <Card key={marketplace.id}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span className="text-lg">{marketplace.icon}</span>
                    <span>{marketplace.name} Configuration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(marketplace.config).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <Label htmlFor={`${marketplace.id}-${key}`}>
                        {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                      </Label>
                      <Input
                        id={`${marketplace.id}-${key}`}
                        value={value}
                        type={key.includes('key') || key.includes('token') ? 'password' : 'text'}
                        placeholder={`Enter ${key}`}
                      />
                    </div>
                  ))}
                  
                  <div className="flex space-x-2 pt-4">
                    <Button size="sm" className="flex-1">
                      <Key className="h-3 w-3 mr-1" />
                      Test Connection
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Shield className="h-3 w-3 mr-1" />
                      Save Config
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Real-time Monitoring Tab */}
        <TabsContent value="monitoring" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-green-600" />
                <span>Live Activity Monitor</span>
              </CardTitle>
              <CardDescription>Real-time marketplace activity and system events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {[
                  { time: '13:35:42', marketplace: 'Shopify', action: 'Product sync completed', status: 'success', details: '67 products updated' },
                  { time: '13:34:15', marketplace: 'Amazon', action: 'Order imported', status: 'success', details: 'Order #AMZ-789456123' },
                  { time: '13:33:28', marketplace: 'eBay', action: 'Inventory updated', status: 'success', details: '23 items synchronized' },
                  { time: '13:32:45', marketplace: 'Amazon', action: 'Price update', status: 'warning', details: 'API rate limit approached' },
                  { time: '13:31:12', marketplace: 'Shopify', action: 'Webhook received', status: 'success', details: 'New order notification' },
                  { time: '13:30:33', marketplace: 'eBay', action: 'Listing updated', status: 'success', details: 'Product #EB-456789' },
                  { time: '13:29:58', marketplace: 'Amazon', action: 'Sync initiated', status: 'info', details: 'Full catalog synchronization' },
                  { time: '13:28:21', marketplace: 'Shopify', action: 'Customer data sync', status: 'success', details: '12 customer records updated' }
                ].map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="text-xs text-gray-500 font-mono">{event.time}</div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {event.marketplace}
                        </Badge>
                        <span className="text-sm font-medium">{event.action}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">{event.details}</span>
                      <div className={`w-2 h-2 rounded-full ${
                        event.status === 'success' ? 'bg-green-500' :
                        event.status === 'warning' ? 'bg-yellow-500' :
                        event.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MarketplaceManager;
