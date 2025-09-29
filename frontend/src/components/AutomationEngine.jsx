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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Zap,
  Play,
  Pause,
  Settings,
  Plus,
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  AlertTriangle,
  Activity,
  Target,
  ArrowRight,
  ArrowDown,
  Filter,
  Mail,
  Bell,
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  BarChart3,
  RefreshCw,
  Calendar,
  Workflow,
  Bot,
  Lightbulb,
  TrendingUp,
  AlertCircle,
  Save,
  Copy,
  Eye
} from 'lucide-react';

const AutomationEngine = () => {
  const [workflows, setWorkflows] = useState([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [workflowStats, setWorkflowStats] = useState({});

  // Mock workflow data
  const mockWorkflows = [
    {
      id: 1,
      name: 'Low Stock Alert & Reorder',
      description: 'Automatically alert and create purchase orders when inventory falls below threshold',
      status: 'active',
      trigger: 'inventory.low_stock',
      actions: [
        { type: 'notification', config: { email: 'manager@birdsong.com', message: 'Low stock alert for {{product_name}}' }},
        { type: 'create_purchase_order', config: { quantity: '{{reorder_quantity}}', supplier: 'default' }},
        { type: 'update_status', config: { status: 'reordering' }}
      ],
      conditions: [
        { field: 'quantity', operator: '<=', value: 'min_stock_level' },
        { field: 'category', operator: '!=', value: 'discontinued' }
      ],
      executions: 156,
      success_rate: 98.7,
      last_run: '2025-09-26T14:30:00Z',
      created_at: '2025-08-15T10:00:00Z'
    },
    {
      id: 2,
      name: 'High-Value Customer VIP Treatment',
      description: 'Automatically upgrade shipping and send personalized messages for high-value customers',
      status: 'active',
      trigger: 'order.created',
      actions: [
        { type: 'upgrade_shipping', config: { method: 'express' }},
        { type: 'send_email', config: { template: 'vip_welcome', personalized: true }},
        { type: 'assign_priority', config: { priority: 'high' }}
      ],
      conditions: [
        { field: 'customer.lifetime_value', operator: '>', value: 5000 },
        { field: 'order.total', operator: '>', value: 500 }
      ],
      executions: 89,
      success_rate: 100,
      last_run: '2025-09-26T13:45:00Z',
      created_at: '2025-08-20T15:30:00Z'
    },
    {
      id: 3,
      name: 'Price Optimization Engine',
      description: 'Automatically adjust prices based on competitor analysis and demand patterns',
      status: 'active',
      trigger: 'schedule.daily',
      actions: [
        { type: 'analyze_competitors', config: { marketplaces: ['marketplace_a', 'marketplace_b'] }},
        { type: 'calculate_optimal_price', config: { margin_min: 15, margin_target: 25 }},
        { type: 'update_prices', config: { max_change: 10 }},
        { type: 'log_changes', config: { include_reasoning: true }}
      ],
      conditions: [
        { field: 'product.status', operator: '=', value: 'active' },
        { field: 'product.auto_pricing', operator: '=', value: true }
      ],
      executions: 30,
      success_rate: 95.2,
      last_run: '2025-09-26T02:00:00Z',
      created_at: '2025-09-01T08:00:00Z'
    },
    {
      id: 4,
      name: 'Customer Retention Campaign',
      description: 'Identify at-risk customers and automatically launch retention campaigns',
      status: 'paused',
      trigger: 'schedule.weekly',
      actions: [
        { type: 'identify_at_risk', config: { days_since_purchase: 90, min_orders: 3 }},
        { type: 'create_discount_code', config: { percentage: 15, expiry_days: 30 }},
        { type: 'send_campaign', config: { template: 'win_back', channel: 'email' }},
        { type: 'track_engagement', config: { metrics: ['open_rate', 'click_rate', 'conversion'] }}
      ],
      conditions: [
        { field: 'customer.status', operator: '=', value: 'active' },
        { field: 'customer.segment', operator: '!=', value: 'new' }
      ],
      executions: 12,
      success_rate: 87.5,
      last_run: '2025-09-19T10:00:00Z',
      created_at: '2025-09-05T12:00:00Z'
    },
    {
      id: 5,
      name: 'Marketplace Sync Optimizer',
      description: 'Intelligently sync products to marketplaces based on performance metrics',
      status: 'active',
      trigger: 'product.updated',
      actions: [
        { type: 'analyze_performance', config: { metrics: ['conversion_rate', 'profit_margin'] }},
        { type: 'determine_marketplaces', config: { min_score: 7.5 }},
        { type: 'sync_to_marketplaces', config: { batch_size: 50 }},
        { type: 'monitor_results', config: { tracking_period: 7 }}
      ],
      conditions: [
        { field: 'product.status', operator: '=', value: 'active' },
        { field: 'product.quality_score', operator: '>', value: 8.0 }
      ],
      executions: 234,
      success_rate: 92.8,
      last_run: '2025-09-26T16:15:00Z',
      created_at: '2025-08-10T14:20:00Z'
    }
  ];

  const triggerTypes = [
    { value: 'order.created', label: 'Order Created', icon: ShoppingCart },
    { value: 'order.updated', label: 'Order Updated', icon: Edit },
    { value: 'product.created', label: 'Product Created', icon: Package },
    { value: 'product.updated', label: 'Product Updated', icon: Edit },
    { value: 'inventory.low_stock', label: 'Low Stock Alert', icon: AlertTriangle },
    { value: 'customer.created', label: 'New Customer', icon: Users },
    { value: 'payment.completed', label: 'Payment Completed', icon: DollarSign },
    { value: 'schedule.daily', label: 'Daily Schedule', icon: Calendar },
    { value: 'schedule.weekly', label: 'Weekly Schedule', icon: Calendar },
    { value: 'manual', label: 'Manual Trigger', icon: Play }
  ];

  const actionTypes = [
    { value: 'send_email', label: 'Send Email', icon: Mail },
    { value: 'send_notification', label: 'Send Notification', icon: Bell },
    { value: 'update_inventory', label: 'Update Inventory', icon: Package },
    { value: 'create_order', label: 'Create Order', icon: ShoppingCart },
    { value: 'update_price', label: 'Update Price', icon: DollarSign },
    { value: 'sync_marketplace', label: 'Sync to Marketplace', icon: RefreshCw },
    { value: 'generate_report', label: 'Generate Report', icon: BarChart3 },
    { value: 'webhook', label: 'Call Webhook', icon: Zap }
  ];

  useEffect(() => {
    setWorkflows(mockWorkflows);
    
    // Calculate stats
    const stats = {
      total: mockWorkflows.length,
      active: mockWorkflows.filter(w => w.status === 'active').length,
      paused: mockWorkflows.filter(w => w.status === 'paused').length,
      total_executions: mockWorkflows.reduce((sum, w) => sum + w.executions, 0),
      avg_success_rate: mockWorkflows.reduce((sum, w) => sum + w.success_rate, 0) / mockWorkflows.length
    };
    setWorkflowStats(stats);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <Play className="h-4 w-4" />;
      case 'paused': return <Pause className="h-4 w-4" />;
      case 'error': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const toggleWorkflowStatus = (workflowId) => {
    setWorkflows(workflows.map(w => 
      w.id === workflowId 
        ? { ...w, status: w.status === 'active' ? 'paused' : 'active' }
        : w
    ));
  };

  const formatLastRun = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Bot className="h-8 w-8 text-blue-600" />
            Automation Engine
          </h2>
          <p className="text-muted-foreground">
            Intelligent workflows that automate your business processes
          </p>
        </div>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Create Workflow
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Workflow</DialogTitle>
              <DialogDescription>
                Build an automated workflow to streamline your business processes
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Workflow Name</Label>
                  <Input placeholder="Enter workflow name" />
                </div>
                <div className="space-y-2">
                  <Label>Trigger</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select trigger" />
                    </SelectTrigger>
                    <SelectContent>
                      {triggerTypes.map((trigger) => (
                        <SelectItem key={trigger.value} value={trigger.value}>
                          <div className="flex items-center gap-2">
                            <trigger.icon className="h-4 w-4" />
                            {trigger.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input placeholder="Describe what this workflow does" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
                <Button>Create Workflow</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Workflows</p>
                <p className="text-2xl font-bold">{workflowStats.total}</p>
              </div>
              <Workflow className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-green-600">{workflowStats.active}</p>
              </div>
              <Play className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Paused</p>
                <p className="text-2xl font-bold text-yellow-600">{workflowStats.paused}</p>
              </div>
              <Pause className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Executions</p>
                <p className="text-2xl font-bold">{workflowStats.total_executions}</p>
              </div>
              <Activity className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold text-green-600">
                  {workflowStats.avg_success_rate?.toFixed(1)}%
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Workflows List */}
      <div className="grid grid-cols-1 gap-4">
        {workflows.map((workflow) => (
          <Card key={workflow.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{workflow.name}</h3>
                    <Badge className={getStatusColor(workflow.status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(workflow.status)}
                        {workflow.status}
                      </div>
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {workflow.description}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Trigger</div>
                      <div className="font-medium text-sm">{workflow.trigger}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Executions</div>
                      <div className="font-medium text-sm">{workflow.executions}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Success Rate</div>
                      <div className="font-medium text-sm text-green-600">
                        {workflow.success_rate}%
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Last Run</div>
                      <div className="font-medium text-sm">{formatLastRun(workflow.last_run)}</div>
                    </div>
                  </div>

                  {/* Workflow Steps Preview */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="text-sm font-medium">Steps:</div>
                    <div className="flex items-center gap-1">
                      <Badge variant="outline" className="text-xs">
                        {workflow.conditions.length} conditions
                      </Badge>
                      <ArrowRight className="h-3 w-3 text-gray-400" />
                      <Badge variant="outline" className="text-xs">
                        {workflow.actions.length} actions
                      </Badge>
                    </div>
                  </div>

                  <Progress value={workflow.success_rate} className="h-2" />
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <Switch
                    checked={workflow.status === 'active'}
                    onCheckedChange={() => toggleWorkflowStatus(workflow.id)}
                  />
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Templates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-yellow-600" />
            Workflow Templates
          </CardTitle>
          <CardDescription>
            Get started quickly with pre-built workflow templates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Package className="h-5 w-5 text-blue-600" />
                </div>
                <h4 className="font-semibold">Inventory Management</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Automate stock alerts, reordering, and inventory updates
              </p>
              <Button size="sm" variant="outline" className="w-full">
                Use Template
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
                <h4 className="font-semibold">Customer Engagement</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Automated welcome emails, follow-ups, and retention campaigns
              </p>
              <Button size="sm" variant="outline" className="w-full">
                Use Template
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                </div>
                <h4 className="font-semibold">Price Optimization</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Dynamic pricing based on market conditions and competition
              </p>
              <Button size="sm" variant="outline" className="w-full">
                Use Template
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            Automation Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">2.5x</div>
              <div className="text-sm text-muted-foreground">Faster Processing</div>
              <div className="text-xs text-muted-foreground mt-1">
                vs manual operations
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">94%</div>
              <div className="text-sm text-muted-foreground">Error Reduction</div>
              <div className="text-xs text-muted-foreground mt-1">
                compared to manual tasks
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">$12.4K</div>
              <div className="text-sm text-muted-foreground">Monthly Savings</div>
              <div className="text-xs text-muted-foreground mt-1">
                in operational costs
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AutomationEngine;
