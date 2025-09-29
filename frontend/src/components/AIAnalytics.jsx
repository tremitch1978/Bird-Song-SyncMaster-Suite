import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { 
  Brain,
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  Eye,
  Lightbulb,
  Rocket,
  Star,
  Award,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

const AIAnalytics = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [aiInsights, setAiInsights] = useState([]);
  const [predictiveData, setPredictiveData] = useState({});
  const [loading, setLoading] = useState(false);

  // Mock AI-powered data
  const mockPredictiveData = {
    salesForecast: [
      { month: 'Oct', actual: 45000, predicted: 48000, confidence: 85 },
      { month: 'Nov', actual: null, predicted: 52000, confidence: 82 },
      { month: 'Dec', actual: null, predicted: 58000, confidence: 78 },
      { month: 'Jan', actual: null, predicted: 55000, confidence: 75 },
      { month: 'Feb', actual: null, predicted: 60000, confidence: 72 },
      { month: 'Mar', actual: null, predicted: 65000, confidence: 70 }
    ],
    demandPrediction: [
      { product: 'Electronics', current: 1200, predicted: 1450, trend: 'up', confidence: 88 },
      { product: 'Clothing', current: 890, predicted: 920, trend: 'stable', confidence: 92 },
      { product: 'Home & Garden', current: 650, predicted: 580, trend: 'down', confidence: 85 },
      { product: 'Sports', current: 420, predicted: 510, trend: 'up', confidence: 79 },
      { product: 'Books', current: 320, predicted: 290, trend: 'down', confidence: 83 }
    ],
    customerSegments: [
      { segment: 'High Value', count: 245, revenue: 125000, growth: 15.2, color: '#8884d8' },
      { segment: 'Regular', count: 1240, revenue: 89000, growth: 8.7, color: '#82ca9d' },
      { segment: 'New', count: 890, revenue: 34000, growth: 22.1, color: '#ffc658' },
      { segment: 'At Risk', count: 156, revenue: 12000, growth: -5.3, color: '#ff7c7c' }
    ],
    marketplacePerformance: [
      { marketplace: 'Marketplace A', score: 92, revenue: 45000, orders: 1247, efficiency: 'Excellent' },
      { marketplace: 'Marketplace B', score: 87, revenue: 38000, orders: 892, efficiency: 'Very Good' },
      { marketplace: 'Marketplace C', score: 94, revenue: 52000, orders: 1456, efficiency: 'Excellent' }
    ]
  };

  const mockAIInsights = [
    {
      id: 1,
      type: 'opportunity',
      priority: 'high',
      title: 'Revenue Optimization Opportunity',
      description: 'AI detected 23% price optimization potential in Electronics category',
      impact: '+$12,400 monthly revenue',
      confidence: 89,
      action: 'Adjust pricing strategy',
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      id: 2,
      type: 'prediction',
      priority: 'medium',
      title: 'Inventory Demand Surge',
      description: 'Predicted 35% increase in Home & Garden demand next month',
      impact: 'Stock optimization needed',
      confidence: 82,
      action: 'Increase inventory levels',
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      id: 3,
      type: 'alert',
      priority: 'high',
      title: 'Customer Churn Risk',
      description: '156 high-value customers showing churn indicators',
      impact: 'Potential $45,000 revenue loss',
      confidence: 91,
      action: 'Launch retention campaign',
      icon: <AlertTriangle className="h-5 w-5" />
    },
    {
      id: 4,
      type: 'insight',
      priority: 'low',
      title: 'Seasonal Pattern Detected',
      description: 'Sports equipment shows 40% sales increase pattern in Q1',
      impact: 'Marketing opportunity',
      confidence: 76,
      action: 'Plan seasonal campaign',
      icon: <Lightbulb className="h-5 w-5" />
    }
  ];

  useEffect(() => {
    setAiInsights(mockAIInsights);
    setPredictiveData(mockPredictiveData);
  }, [selectedTimeframe]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'opportunity': return <Rocket className="h-4 w-4 text-green-600" />;
      case 'prediction': return <Brain className="h-4 w-4 text-blue-600" />;
      case 'alert': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'insight': return <Lightbulb className="h-4 w-4 text-yellow-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-semibold">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value?.toLocaleString()}
              {entry.payload?.confidence && (
                <span className="text-sm text-gray-500 ml-2">
                  ({entry.payload.confidence}% confidence)
                </span>
              )}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Brain className="h-8 w-8 text-purple-600" />
            AI-Powered Analytics
          </h2>
          <p className="text-muted-foreground">
            Advanced insights and predictive analytics powered by machine learning
          </p>
        </div>
        <div className="flex gap-2">
          {['7d', '30d', '90d', '1y'].map((period) => (
            <Button
              key={period}
              variant={selectedTimeframe === period ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedTimeframe(period)}
            >
              {period}
            </Button>
          ))}
        </div>
      </div>

      {/* AI Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {aiInsights.map((insight) => (
          <Card key={insight.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getTypeIcon(insight.type)}
                  <Badge className={getPriorityColor(insight.priority)}>
                    {insight.priority}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{insight.confidence}%</div>
                  <div className="text-xs text-muted-foreground">confidence</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-sm mb-2">{insight.title}</h3>
              <p className="text-xs text-muted-foreground mb-3">{insight.description}</p>
              <div className="space-y-2">
                <div className="text-sm font-medium text-green-600">{insight.impact}</div>
                <Button size="sm" variant="outline" className="w-full text-xs">
                  {insight.action}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="forecast" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="forecast" className="flex items-center gap-2">
            <LineChartIcon className="h-4 w-4" />
            Sales Forecast
          </TabsTrigger>
          <TabsTrigger value="demand" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Demand Prediction
          </TabsTrigger>
          <TabsTrigger value="segments" className="flex items-center gap-2">
            <PieChartIcon className="h-4 w-4" />
            Customer Segments
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Performance
          </TabsTrigger>
        </TabsList>

        {/* Sales Forecast */}
        <TabsContent value="forecast" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                AI Sales Forecast
              </CardTitle>
              <CardDescription>
                Machine learning predictions based on historical data and market trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={predictiveData.salesForecast}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="#8884d8" 
                      strokeWidth={3}
                      name="Actual Sales"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#82ca9d" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Predicted Sales"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Demand Prediction */}
        <TabsContent value="demand" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-green-600" />
                Product Demand Prediction
              </CardTitle>
              <CardDescription>
                AI-powered demand forecasting for inventory optimization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {predictiveData.demandPrediction?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-8 bg-blue-500 rounded"></div>
                      <div>
                        <h4 className="font-semibold">{item.product}</h4>
                        <p className="text-sm text-muted-foreground">
                          Current: {item.current} units
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{item.predicted}</span>
                        {item.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500" />}
                        {item.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-500" />}
                        {item.trend === 'stable' && <Activity className="h-4 w-4 text-gray-500" />}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item.confidence}% confidence
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customer Segments */}
        <TabsContent value="segments" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  Customer Segmentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={predictiveData.customerSegments}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                        label={({ segment, count }) => `${segment}: ${count}`}
                      >
                        {predictiveData.customerSegments?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Segment Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictiveData.customerSegments?.map((segment, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{segment.segment}</span>
                        <span className={`text-sm ${segment.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {segment.growth > 0 ? '+' : ''}{segment.growth}%
                        </span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>{segment.count} customers</span>
                        <span>${segment.revenue.toLocaleString()}</span>
                      </div>
                      <Progress value={Math.abs(segment.growth) * 5} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Analysis */}
        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-600" />
                Marketplace Performance Analysis
              </CardTitle>
              <CardDescription>
                AI-driven performance scoring and optimization recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {predictiveData.marketplacePerformance?.map((marketplace, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{marketplace.marketplace}</h3>
                        <Badge variant="outline" className="mt-1">
                          {marketplace.efficiency}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{marketplace.score}</div>
                        <div className="text-sm text-muted-foreground">AI Score</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Revenue</div>
                        <div className="font-semibold">${marketplace.revenue.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Orders</div>
                        <div className="font-semibold">{marketplace.orders.toLocaleString()}</div>
                      </div>
                    </div>
                    
                    <Progress value={marketplace.score} className="mt-4" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Center */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-orange-600" />
            AI Action Center
          </CardTitle>
          <CardDescription>
            Recommended actions based on AI analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-auto p-4 flex flex-col items-start gap-2">
              <div className="flex items-center gap-2 w-full">
                <DollarSign className="h-5 w-5" />
                <span className="font-semibold">Optimize Pricing</span>
              </div>
              <span className="text-sm text-left opacity-90">
                Apply AI-recommended price adjustments
              </span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
              <div className="flex items-center gap-2 w-full">
                <Package className="h-5 w-5" />
                <span className="font-semibold">Restock Inventory</span>
              </div>
              <span className="text-sm text-left opacity-90">
                Order based on demand predictions
              </span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
              <div className="flex items-center gap-2 w-full">
                <Users className="h-5 w-5" />
                <span className="font-semibold">Retention Campaign</span>
              </div>
              <span className="text-sm text-left opacity-90">
                Target at-risk customers
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIAnalytics;
