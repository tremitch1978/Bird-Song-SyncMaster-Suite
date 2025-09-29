import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  Zap,
  Clock,
  Settings,
  Volume2,
  VolumeX,
  Smartphone,
  Mail,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  Activity,
  Globe,
  Shield,
  RefreshCw,
  X,
  Eye,
  Archive,
  Star,
  Filter
} from 'lucide-react';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);
  const [settings, setSettings] = useState({});
  const [filter, setFilter] = useState('all');
  const [unreadCount, setUnreadCount] = useState(0);

  // Mock notifications data
  const mockNotifications = [
    {
      id: 1,
      type: 'success',
      category: 'sync',
      title: 'Marketplace Sync Completed',
      message: 'Amazon marketplace sync completed successfully. 247 products updated.',
      timestamp: '2025-09-26T13:35:00Z',
      read: false,
      priority: 'normal',
      actions: [
        { label: 'View Details', action: 'view_sync_details' },
        { label: 'Download Report', action: 'download_report' }
      ]
    },
    {
      id: 2,
      type: 'warning',
      category: 'inventory',
      title: 'Low Stock Alert',
      message: '15 products are running low on inventory. Immediate attention required.',
      timestamp: '2025-09-26T13:20:00Z',
      read: false,
      priority: 'high',
      actions: [
        { label: 'View Products', action: 'view_low_stock' },
        { label: 'Reorder', action: 'create_reorder' }
      ]
    },
    {
      id: 3,
      type: 'info',
      category: 'billing',
      title: 'Payment Processed',
      message: 'Your monthly subscription payment of $299.00 has been processed successfully.',
      timestamp: '2025-09-26T12:00:00Z',
      read: true,
      priority: 'normal',
      actions: [
        { label: 'View Invoice', action: 'view_invoice' }
      ]
    },
    {
      id: 4,
      type: 'error',
      category: 'api',
      title: 'API Rate Limit Warning',
      message: 'eBay API rate limit approaching. 85% of daily quota used.',
      timestamp: '2025-09-26T11:45:00Z',
      read: false,
      priority: 'high',
      actions: [
        { label: 'View Usage', action: 'view_api_usage' },
        { label: 'Upgrade Plan', action: 'upgrade_plan' }
      ]
    },
    {
      id: 5,
      type: 'success',
      category: 'orders',
      title: 'New Orders Imported',
      message: '23 new orders imported from Shopify. Total revenue: $4,567.89',
      timestamp: '2025-09-26T11:30:00Z',
      read: true,
      priority: 'normal',
      actions: [
        { label: 'Process Orders', action: 'process_orders' }
      ]
    },
    {
      id: 6,
      type: 'info',
      category: 'team',
      title: 'New Team Member',
      message: 'Emily Rodriguez has joined your team as a User.',
      timestamp: '2025-09-26T10:15:00Z',
      read: true,
      priority: 'low',
      actions: [
        { label: 'View Profile', action: 'view_profile' }
      ]
    },
    {
      id: 7,
      type: 'warning',
      category: 'security',
      title: 'Security Alert',
      message: 'Unusual login activity detected from new location: San Francisco, CA',
      timestamp: '2025-09-26T09:30:00Z',
      read: false,
      priority: 'high',
      actions: [
        { label: 'Review Activity', action: 'review_security' },
        { label: 'Secure Account', action: 'secure_account' }
      ]
    }
  ];

  const mockSettings = {
    email: {
      enabled: true,
      categories: {
        sync: true,
        inventory: true,
        billing: true,
        api: true,
        orders: true,
        team: false,
        security: true
      }
    },
    push: {
      enabled: true,
      categories: {
        sync: false,
        inventory: true,
        billing: false,
        api: true,
        orders: true,
        team: false,
        security: true
      }
    },
    sms: {
      enabled: false,
      categories: {
        sync: false,
        inventory: true,
        billing: false,
        api: false,
        orders: false,
        team: false,
        security: true
      }
    },
    frequency: 'immediate',
    quietHours: {
      enabled: true,
      start: '22:00',
      end: '08:00'
    },
    sound: true
  };

  useEffect(() => {
    setNotifications(mockNotifications);
    setSettings(mockSettings);
    setUnreadCount(mockNotifications.filter(n => !n.read).length);
  }, []);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'info':
      default:
        return <Info className="h-5 w-5 text-blue-600" />;
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'sync':
        return <RefreshCw className="h-4 w-4" />;
      case 'inventory':
        return <Package className="h-4 w-4" />;
      case 'billing':
        return <DollarSign className="h-4 w-4" />;
      case 'api':
        return <Globe className="h-4 w-4" />;
      case 'orders':
        return <ShoppingCart className="h-4 w-4" />;
      case 'team':
        return <Users className="h-4 w-4" />;
      case 'security':
        return <Shield className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'normal':
        return 'border-l-blue-500 bg-blue-50';
      case 'low':
        return 'border-l-gray-500 bg-gray-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    setUnreadCount(0);
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    return notification.category === filter;
  });

  const updateNotificationSetting = (channel, category, enabled) => {
    setSettings(prev => ({
      ...prev,
      [channel]: {
        ...prev[channel],
        categories: {
          ...prev[channel].categories,
          [category]: enabled
        }
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Bell className="h-8 w-8 text-blue-600" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs p-0 bg-red-500">
                {unreadCount}
              </Badge>
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold">Notification Center</h1>
            <p className="text-gray-600">Stay updated with real-time alerts and system notifications</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
            <CheckCircle className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.length}</div>
            <div className="flex items-center text-xs text-blue-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12 today
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{unreadCount}</div>
            <div className="flex items-center text-xs text-gray-500">
              <Clock className="h-3 w-3 mr-1" />
              Requires attention
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {notifications.filter(n => n.priority === 'high').length}
            </div>
            <div className="flex items-center text-xs text-yellow-600">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Urgent items
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">98.5%</div>
            <div className="flex items-center text-xs text-green-600">
              <Activity className="h-3 w-3 mr-1" />
              All systems operational
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="notifications" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="settings">Notification Settings</TabsTrigger>
        </TabsList>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          {/* Filter Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Notifications</SelectItem>
                  <SelectItem value="unread">Unread Only</SelectItem>
                  <SelectItem value="sync">Sync Updates</SelectItem>
                  <SelectItem value="inventory">Inventory Alerts</SelectItem>
                  <SelectItem value="billing">Billing</SelectItem>
                  <SelectItem value="api">API Status</SelectItem>
                  <SelectItem value="orders">Orders</SelectItem>
                  <SelectItem value="team">Team Updates</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="text-sm text-gray-500">
              Showing {filteredNotifications.length} of {notifications.length} notifications
            </div>
          </div>

          {/* Notifications List */}
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`transition-all hover:shadow-md border-l-4 ${getPriorityColor(notification.priority)} ${
                  !notification.read ? 'bg-blue-50/50' : ''
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="flex items-center space-x-2">
                        {getNotificationIcon(notification.type)}
                        {getCategoryIcon(notification.category)}
                      </div>
                      
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center space-x-2">
                          <h3 className={`font-semibold ${!notification.read ? 'text-blue-900' : 'text-gray-900'}`}>
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                          <Badge variant="outline" className="text-xs">
                            {notification.category}
                          </Badge>
                          {notification.priority === 'high' && (
                            <Badge className="bg-red-100 text-red-800 text-xs">
                              High Priority
                            </Badge>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600">{notification.message}</p>
                        
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{formatTimestamp(notification.timestamp)}</span>
                          {notification.actions && notification.actions.length > 0 && (
                            <div className="flex items-center space-x-2">
                              {notification.actions.map((action, index) => (
                                <Button key={index} size="sm" variant="link" className="h-auto p-0 text-xs">
                                  {action.label}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1 ml-4">
                      {!notification.read && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => markAsRead(notification.id)}
                          className="h-8 w-8 p-0"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteNotification(notification.id)}
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredNotifications.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No notifications found</h3>
                <p className="text-gray-500">
                  {filter === 'unread' 
                    ? "You're all caught up! No unread notifications."
                    : "No notifications match your current filter."}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Notification Channels */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-blue-600" />
                  <span>Notification Channels</span>
                </CardTitle>
                <CardDescription>Configure how you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Email Notifications */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <Label htmlFor="email-enabled">Email Notifications</Label>
                    </div>
                    <Switch
                      id="email-enabled"
                      checked={settings.email?.enabled}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          email: { ...prev.email, enabled: checked }
                        }))
                      }
                    />
                  </div>
                  
                  {settings.email?.enabled && (
                    <div className="ml-6 space-y-2">
                      {Object.entries(settings.email.categories).map(([category, enabled]) => (
                        <div key={category} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getCategoryIcon(category)}
                            <span className="text-sm capitalize">{category}</span>
                          </div>
                          <Switch
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              updateNotificationSetting('email', category, checked)
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Push Notifications */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Smartphone className="h-4 w-4 text-gray-500" />
                      <Label htmlFor="push-enabled">Push Notifications</Label>
                    </div>
                    <Switch
                      id="push-enabled"
                      checked={settings.push?.enabled}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          push: { ...prev.push, enabled: checked }
                        }))
                      }
                    />
                  </div>
                  
                  {settings.push?.enabled && (
                    <div className="ml-6 space-y-2">
                      {Object.entries(settings.push.categories).map(([category, enabled]) => (
                        <div key={category} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getCategoryIcon(category)}
                            <span className="text-sm capitalize">{category}</span>
                          </div>
                          <Switch
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              updateNotificationSetting('push', category, checked)
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* SMS Notifications */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="h-4 w-4 text-gray-500" />
                      <Label htmlFor="sms-enabled">SMS Notifications</Label>
                    </div>
                    <Switch
                      id="sms-enabled"
                      checked={settings.sms?.enabled}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          sms: { ...prev.sms, enabled: checked }
                        }))
                      }
                    />
                  </div>
                  
                  {settings.sms?.enabled && (
                    <div className="ml-6 space-y-2">
                      {Object.entries(settings.sms.categories).map(([category, enabled]) => (
                        <div key={category} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getCategoryIcon(category)}
                            <span className="text-sm capitalize">{category}</span>
                          </div>
                          <Switch
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              updateNotificationSetting('sms', category, checked)
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-yellow-600" />
                  <span>Preferences</span>
                </CardTitle>
                <CardDescription>Customize your notification experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Notification Frequency */}
                <div className="space-y-2">
                  <Label>Notification Frequency</Label>
                  <Select value={settings.frequency} onValueChange={(value) => 
                    setSettings(prev => ({ ...prev, frequency: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                      <SelectItem value="weekly">Weekly Summary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Sound Notifications */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {settings.sound ? (
                      <Volume2 className="h-4 w-4 text-gray-500" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-gray-500" />
                    )}
                    <Label htmlFor="sound-enabled">Sound Notifications</Label>
                  </div>
                  <Switch
                    id="sound-enabled"
                    checked={settings.sound}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, sound: checked }))
                    }
                  />
                </div>

                {/* Quiet Hours */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <Label htmlFor="quiet-hours">Quiet Hours</Label>
                    </div>
                    <Switch
                      id="quiet-hours"
                      checked={settings.quietHours?.enabled}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          quietHours: { ...prev.quietHours, enabled: checked }
                        }))
                      }
                    />
                  </div>
                  
                  {settings.quietHours?.enabled && (
                    <div className="ml-6 grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Start Time</Label>
                        <Select value={settings.quietHours.start}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 24 }, (_, i) => (
                              <SelectItem key={i} value={`${i.toString().padStart(2, '0')}:00`}>
                                {`${i.toString().padStart(2, '0')}:00`}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>End Time</Label>
                        <Select value={settings.quietHours.end}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 24 }, (_, i) => (
                              <SelectItem key={i} value={`${i.toString().padStart(2, '0')}:00`}>
                                {`${i.toString().padStart(2, '0')}:00`}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}
                </div>

                <Button className="w-full">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NotificationCenter;
