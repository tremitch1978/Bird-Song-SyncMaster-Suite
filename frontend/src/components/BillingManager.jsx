import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  CreditCard, 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  AlertTriangle,
  Crown,
  Star,
  Zap,
  Shield,
  TrendingUp,
  Download,
  Receipt,
  Settings,
  Users,
  Package,
  Globe,
  Activity,
  Award
} from 'lucide-react';

const BillingManager = () => {
  const [subscription, setSubscription] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock subscription data
  const mockSubscription = {
    plan: 'Enterprise Pro',
    status: 'active',
    amount: 299,
    currency: 'USD',
    interval: 'month',
    currentPeriodStart: '2025-09-01',
    currentPeriodEnd: '2025-10-01',
    nextBillingDate: '2025-10-01',
    paymentMethod: {
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expMonth: 12,
      expYear: 2027
    },
    features: [
      'Unlimited marketplace connections',
      'Advanced analytics & reporting',
      'Real-time synchronization',
      'Priority customer support',
      'Custom API integrations',
      'White-label solutions',
      'Advanced automation rules',
      'Enterprise security features'
    ]
  };

  const mockUsage = {
    apiCalls: { current: 847250, limit: 1000000, percentage: 84.7 },
    marketplaces: { current: 3, limit: 10, percentage: 30 },
    products: { current: 12847, limit: 50000, percentage: 25.7 },
    orders: { current: 3421, limit: 25000, percentage: 13.7 },
    storage: { current: 2.3, limit: 10, percentage: 23, unit: 'GB' }
  };

  const mockInvoices = [
    {
      id: 'inv_2025_09_001',
      date: '2025-09-01',
      amount: 299,
      status: 'paid',
      description: 'Enterprise Pro - September 2025',
      downloadUrl: '#'
    },
    {
      id: 'inv_2025_08_001',
      date: '2025-08-01',
      amount: 299,
      status: 'paid',
      description: 'Enterprise Pro - August 2025',
      downloadUrl: '#'
    },
    {
      id: 'inv_2025_07_001',
      date: '2025-07-01',
      amount: 299,
      status: 'paid',
      description: 'Enterprise Pro - July 2025',
      downloadUrl: '#'
    }
  ];

  const plans = [
    {
      name: 'Starter',
      price: 49,
      interval: 'month',
      description: 'Perfect for small businesses',
      features: [
        'Up to 2 marketplace connections',
        'Basic analytics',
        'Standard synchronization',
        'Email support',
        '10,000 API calls/month',
        '1,000 products'
      ],
      limits: {
        marketplaces: 2,
        apiCalls: 10000,
        products: 1000
      },
      popular: false
    },
    {
      name: 'Professional',
      price: 149,
      interval: 'month',
      description: 'Ideal for growing businesses',
      features: [
        'Up to 5 marketplace connections',
        'Advanced analytics',
        'Real-time synchronization',
        'Priority email support',
        '100,000 API calls/month',
        '10,000 products',
        'Automation rules'
      ],
      limits: {
        marketplaces: 5,
        apiCalls: 100000,
        products: 10000
      },
      popular: true
    },
    {
      name: 'Enterprise Pro',
      price: 299,
      interval: 'month',
      description: 'For large-scale operations',
      features: [
        'Unlimited marketplace connections',
        'Premium analytics & reporting',
        'Real-time synchronization',
        'Priority phone & chat support',
        '1,000,000 API calls/month',
        '50,000 products',
        'Advanced automation',
        'Custom integrations'
      ],
      limits: {
        marketplaces: 'unlimited',
        apiCalls: 1000000,
        products: 50000
      },
      popular: false,
      current: true
    }
  ];

  useEffect(() => {
    setSubscription(mockSubscription);
    setInvoices(mockInvoices);
    setUsage(mockUsage);
  }, []);

  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>;
      case 'past_due':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Past Due</Badge>;
      case 'canceled':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Canceled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (!subscription) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Activity className="h-8 w-8 animate-spin mx-auto mb-2 text-blue-600" />
          <p>Loading billing information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CreditCard className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold">Billing & Subscription</h1>
            <p className="text-gray-600">Manage your subscription and billing preferences</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Crown className="h-5 w-5 text-yellow-500" />
          <span className="font-semibold text-lg">{subscription.plan}</span>
          {getStatusBadge(subscription.status)}
        </div>
      </div>

      {/* Current Subscription Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-500" />
              <span>Current Subscription</span>
            </CardTitle>
            <CardDescription>Your active plan and billing details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
              <div>
                <h3 className="text-xl font-bold">{subscription.plan}</h3>
                <p className="text-gray-600">
                  {formatCurrency(subscription.amount)} per {subscription.interval}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Next billing date</p>
                <p className="font-semibold">{formatDate(subscription.nextBillingDate)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Current period</p>
                <p className="font-medium">
                  {formatDate(subscription.currentPeriodStart)} - {formatDate(subscription.currentPeriodEnd)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment method</p>
                <div className="flex items-center space-x-2">
                  <CreditCard className="h-4 w-4" />
                  <span className="font-medium">
                    **** **** **** {subscription.paymentMethod.last4}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Plan Features</h4>
              <div className="grid grid-cols-2 gap-2">
                {subscription.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Manage Subscription
              </Button>
              <Button variant="outline">
                <CreditCard className="h-4 w-4 mr-2" />
                Update Payment Method
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span>Usage Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(usage).map(([key, data]) => (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span className={`text-sm font-bold ${getUsageColor(data.percentage)}`}>
                    {data.percentage}%
                  </span>
                </div>
                <Progress value={data.percentage} className="h-2" />
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>
                    {formatNumber(data.current)} {data.unit || ''}
                  </span>
                  <span>
                    of {data.limit === 'unlimited' ? '∞' : formatNumber(data.limit)} {data.unit || ''}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Billing Tabs */}
      <Tabs defaultValue="plans" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="plans">Available Plans</TabsTrigger>
          <TabsTrigger value="invoices">Billing History</TabsTrigger>
          <TabsTrigger value="usage">Usage Analytics</TabsTrigger>
        </TabsList>

        {/* Available Plans Tab */}
        <TabsContent value="plans" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.current ? 'ring-2 ring-blue-500' : ''} ${plan.popular ? 'border-blue-200' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600 text-white">Most Popular</Badge>
                  </div>
                )}
                {plan.current && (
                  <div className="absolute -top-3 right-4">
                    <Badge className="bg-green-600 text-white">Current Plan</Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="text-3xl font-bold">
                    {formatCurrency(plan.price)}
                    <span className="text-base font-normal text-gray-500">/{plan.interval}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className="w-full" 
                    variant={plan.current ? "outline" : "default"}
                    disabled={plan.current}
                  >
                    {plan.current ? 'Current Plan' : 'Upgrade to ' + plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Billing History Tab */}
        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Receipt className="h-5 w-5 text-blue-600" />
                <span>Invoice History</span>
              </CardTitle>
              <CardDescription>Download and view your billing history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-full">
                        <Receipt className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{invoice.description}</p>
                        <p className="text-sm text-gray-500">
                          Invoice #{invoice.id} • {formatDate(invoice.date)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(invoice.amount)}</p>
                        <Badge className={invoice.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {invoice.status}
                        </Badge>
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Usage Analytics Tab */}
        <TabsContent value="usage" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(usage).map(([key, data]) => (
              <Card key={key}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">
                        {formatNumber(data.current)} {data.unit || ''}
                      </span>
                      <Badge className={getUsageColor(data.percentage).includes('red') ? 'bg-red-100 text-red-800' : 
                                      getUsageColor(data.percentage).includes('yellow') ? 'bg-yellow-100 text-yellow-800' : 
                                      'bg-green-100 text-green-800'}>
                        {data.percentage}%
                      </Badge>
                    </div>
                    <Progress value={data.percentage} className="h-3" />
                    <div className="text-sm text-gray-500">
                      of {data.limit === 'unlimited' ? 'unlimited' : formatNumber(data.limit)} {data.unit || ''} limit
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-purple-600" />
                <span>Usage Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Great usage patterns!</strong> You're efficiently using your API calls and staying well within limits.
                  </AlertDescription>
                </Alert>
                
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>API Usage Alert:</strong> You've used 84.7% of your monthly API calls. Consider upgrading if you need more capacity.
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Optimization Tips</h4>
                    <ul className="text-sm space-y-1 text-gray-600">
                      <li>• Use batch API calls when possible</li>
                      <li>• Implement caching for frequently accessed data</li>
                      <li>• Schedule syncs during off-peak hours</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Upgrade Benefits</h4>
                    <ul className="text-sm space-y-1 text-gray-600">
                      <li>• 10x more API calls</li>
                      <li>• Unlimited marketplace connections</li>
                      <li>• Priority support</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default BillingManager;
