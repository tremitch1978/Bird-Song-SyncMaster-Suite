import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Package, 
  ShoppingCart, 
  Users, 
  AlertTriangle, 
  RefreshCw,
  TrendingUp,
  Activity
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [health, setHealth] = useState(null);
  const [syncs, setSyncs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch dashboard stats
      const statsResponse = await fetch('/api/marketplace/dashboard/stats');
      const statsData = await statsResponse.json();
      
      // Fetch health status
      const healthResponse = await fetch('/api/marketplace/health');
      const healthData = await healthResponse.json();
      
      // Fetch sync status
      const syncResponse = await fetch('/api/marketplace/sync/status');
      const syncData = await syncResponse.json();

      if (statsData.success) setStats(statsData.stats);
      if (healthData.success) setHealth(healthData.services);
      if (syncData.success) setSyncs(syncData.syncs);

    } catch (err) {
      setError('Failed to fetch dashboard data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const triggerSync = async (marketplace) => {
    try {
      const response = await fetch(`/api/marketplace/sync/${marketplace}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sync_type: 'all' }),
      });
      
      const data = await response.json();
      if (data.success) {
        fetchData(); // Refresh data after sync
      }
    } catch (err) {
      setError('Failed to trigger sync: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading dashboard...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Dashboard Overview</h2>
            <p className="text-gray-600">Real-time inventory and marketplace insights</p>
          </div>
          <Button onClick={fetchData} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.total_products || 0}</div>
            <p className="text-xs text-muted-foreground">
              {stats?.low_stock_products || 0} low stock items
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.total_orders || 0}</div>
            <p className="text-xs text-muted-foreground">
              {stats?.recent_orders || 0} today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.total_customers || 0}</div>
            <p className="text-xs text-muted-foreground">
              Active customer base
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {health ? Object.values(health).every(s => s.status === 'healthy') ? '100%' : '75%' : 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              All systems operational
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Marketplace Integration Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Marketplace Integrations</CardTitle>
            <CardDescription>API health and sync status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {health && Object.entries(health).map(([service, status]) => (
              <div key={service} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Badge variant={status.status === 'healthy' ? 'default' : 'destructive'}>
                    {service.charAt(0).toUpperCase() + service.slice(1)}
                  </Badge>
                  <span className="text-sm text-gray-600">
                    {status.response_time}ms
                  </span>
                </div>
                {service !== 'database' && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => triggerSync(service)}
                  >
                    Sync Now
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Sync Activity</CardTitle>
            <CardDescription>Latest marketplace synchronizations</CardDescription>
          </CardHeader>
          <CardContent>
            {syncs.length === 0 ? (
              <p className="text-sm text-gray-500">No sync activity yet</p>
            ) : (
              <div className="space-y-2">
                {syncs.slice(0, 5).map((sync) => (
                  <div key={sync.id} className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">{sync.marketplace}</span>
                      <span className="text-sm text-gray-500 ml-2">
                        {sync.sync_type}
                      </span>
                    </div>
                    <Badge variant={
                      sync.status === 'completed' ? 'default' : 
                      sync.status === 'failed' ? 'destructive' : 'secondary'
                    }>
                      {sync.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Marketplace Distribution */}
      {stats?.marketplace_distribution && stats.marketplace_distribution.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Order Distribution by Marketplace</CardTitle>
            <CardDescription>Revenue sources breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.marketplace_distribution.map((item) => (
                <div key={item.marketplace} className="flex items-center justify-between">
                  <span className="font-medium capitalize">{item.marketplace}</span>
                  <span className="text-sm">{item.count} orders</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      </div>
    </div>
  );
};

export default Dashboard;
