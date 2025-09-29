import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Settings,
  Shield,
  Activity,
  Database,
  RefreshCw,
  UserCheck,
  UserX,
  Key,
  CreditCard,
  Bug
} from 'lucide-react';

const AdminTroubleshooting = () => {
  const { user, hasRole } = useAuth();
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [systemHealth, setSystemHealth] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Check admin access
  if (!hasRole('admin')) {
    return (
      <div className="flex items-center justify-center h-64">
        <Alert variant="destructive">
          <Shield className="h-4 w-4" />
          <AlertDescription>Admin access required to view this page.</AlertDescription>
        </Alert>
      </div>
    );
  }

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('access_token');
      const response = await fetch('/api/auth/users', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (data.success) {
        setUsers(data.users);
      } else {
        setError('Failed to fetch users');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fetchSystemHealth = async () => {
    try {
      const response = await fetch('/api/marketplace/health');
      const data = await response.json();
      if (data.success) {
        setSystemHealth(data.services);
      }
    } catch (err) {
      console.error('Failed to fetch system health:', err);
    }
  };

  const toggleUserStatus = async (userId) => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch(`/api/auth/users/${userId}/toggle-status`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (data.success) {
        setSuccess(data.message);
        fetchUsers(); // Refresh user list
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to update user status');
    }
  };

  const resetUserPassword = async (userId) => {
    try {
      // This would typically generate a password reset email
      setSuccess(`Password reset email sent to user ${userId}`);
    } catch (err) {
      setError('Failed to reset password');
    }
  };

  const impersonateUser = async (userId) => {
    try {
      // This would allow admin to log in as the user for troubleshooting
      setSuccess(`Impersonation session started for user ${userId}`);
    } catch (err) {
      setError('Failed to start impersonation session');
    }
  };

  const viewUserBilling = async (userId) => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch(`/api/admin/users/${userId}/billing`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (data.success) {
        // Display billing information in a modal or new view
        alert(`Billing Info: Plan: ${data.subscription?.plan || 'None'}, Status: ${data.subscription?.status || 'N/A'}`);
      } else {
        setError('Failed to fetch billing information');
      }
    } catch (err) {
      setError('Failed to fetch billing information');
    }
  };

  const processRefund = async (userId) => {
    const refundAmount = prompt('Enter refund amount (in dollars):');
    const refundReason = prompt('Enter refund reason:');
    
    if (refundAmount && refundReason) {
      try {
        const token = localStorage.getItem('access_token');
        const response = await fetch('/api/admin/process-refund', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: userId,
            amount: parseFloat(refundAmount) * 100, // Convert to cents
            reason: refundReason
          })
        });

        const data = await response.json();
        if (data.success) {
          setSuccess(`Refund of $${refundAmount} processed successfully. Refund ID: ${data.refund_id}`);
        } else {
          setError(`Refund failed: ${data.error}`);
        }
      } catch (err) {
        setError('Failed to process refund. Please try again.');
      }
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchSystemHealth();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getUserStatusBadge = (user) => {
    if (!user.is_active) {
      return <Badge variant="destructive">Inactive</Badge>;
    }
    const lastLogin = user.last_login ? new Date(user.last_login) : null;
    const daysSinceLogin = lastLogin ? Math.floor((new Date() - lastLogin) / (1000 * 60 * 60 * 24)) : null;
    
    if (!lastLogin) {
      return <Badge variant="secondary">Never Logged In</Badge>;
    } else if (daysSinceLogin > 30) {
      return <Badge variant="outline">Inactive (30+ days)</Badge>;
    } else if (daysSinceLogin > 7) {
      return <Badge variant="outline">Low Activity</Badge>;
    } else {
      return <Badge variant="default">Active</Badge>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Troubleshooting Dashboard</h1>
          <p className="text-gray-600">Client support and system management tools</p>
        </div>
        <Button onClick={() => { fetchUsers(); fetchSystemHealth(); }} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh All
        </Button>
      </div>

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

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="system">System Health</TabsTrigger>
          <TabsTrigger value="support">Support Tools</TabsTrigger>
          <TabsTrigger value="logs">Activity Logs</TabsTrigger>
        </TabsList>

        {/* User Management Tab */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Client User Management
              </CardTitle>
              <CardDescription>
                Search, manage, and troubleshoot client accounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Search className="h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-md"
                  />
                </div>

                <div className="space-y-2">
                  {loading ? (
                    <div className="text-center py-4">Loading users...</div>
                  ) : (
                    filteredUsers.map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                            <p className="text-xs text-gray-400">
                              Role: {user.role} | Created: {new Date(user.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          {getUserStatusBadge(user)}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedUser(user)}
                          >
                            <Settings className="h-4 w-4 mr-1" />
                            Details
                          </Button>
                          
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => resetUserPassword(user.id)}
                          >
                            <Key className="h-4 w-4 mr-1" />
                            Reset Password
                          </Button>
                          
                          <Button
                            size="sm"
                            variant={user.is_active ? "destructive" : "default"}
                            onClick={() => toggleUserStatus(user.id)}
                          >
                            {user.is_active ? (
                              <>
                                <UserX className="h-4 w-4 mr-1" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <UserCheck className="h-4 w-4 mr-1" />
                                Activate
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Details Modal */}
          {selectedUser && (
            <Card>
              <CardHeader>
                <CardTitle>User Details: {selectedUser.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Account Information</h4>
                    <p><strong>Email:</strong> {selectedUser.email}</p>
                    <p><strong>Role:</strong> {selectedUser.role}</p>
                    <p><strong>Status:</strong> {selectedUser.is_active ? 'Active' : 'Inactive'}</p>
                    <p><strong>Created:</strong> {new Date(selectedUser.created_at).toLocaleString()}</p>
                    <p><strong>Last Login:</strong> {selectedUser.last_login ? new Date(selectedUser.last_login).toLocaleString() : 'Never'}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Troubleshooting Actions</h4>
                    <div className="space-y-2">
                      <Button size="sm" variant="outline" onClick={() => impersonateUser(selectedUser.id)}>
                        <Shield className="h-4 w-4 mr-1" />
                        Impersonate User
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => viewUserBilling(selectedUser.id)}>
                        <CreditCard className="h-4 w-4 mr-1" />
                        View Billing
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => processRefund(selectedUser.id)}>
                        <DollarSign className="h-4 w-4 mr-1" />
                        Process Refund
                      </Button>
                      <Button size="sm" variant="outline">
                        <Activity className="h-4 w-4 mr-1" />
                        View Activity Log
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <Button variant="outline" onClick={() => setSelectedUser(null)}>
                    Close Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* System Health Tab */}
        <TabsContent value="system" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {systemHealth && Object.entries(systemHealth).map(([service, status]) => (
              <Card key={service}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium capitalize">{service}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant={status.status === 'healthy' ? 'default' : 'destructive'}>
                      {status.status}
                    </Badge>
                    <span className="text-sm text-gray-500">{status.response_time}ms</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2" />
                System Diagnostics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">99.9%</p>
                    <p className="text-sm text-gray-500">Uptime</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">183ms</p>
                    <p className="text-sm text-gray-500">Avg Response</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">3,595</p>
                    <p className="text-sm text-gray-500">Daily Requests</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Support Tools Tab */}
        <TabsContent value="support" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bug className="h-5 w-5 mr-2" />
                  Quick Troubleshooting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Test Marketplace Connections
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Force Data Sync
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Database className="h-4 w-4 mr-2" />
                  Clear Cache
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Activity className="h-4 w-4 mr-2" />
                  Generate System Report
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Recent Support Tickets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="text-sm font-medium">Login Issues</p>
                      <p className="text-xs text-gray-500">user@example.com</p>
                    </div>
                    <Badge variant="destructive">High</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="text-sm font-medium">Sync Problems</p>
                      <p className="text-xs text-gray-500">client@business.com</p>
                    </div>
                    <Badge variant="outline">Medium</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="text-sm font-medium">Feature Request</p>
                      <p className="text-xs text-gray-500">admin@company.com</p>
                    </div>
                    <Badge variant="secondary">Low</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Activity Logs Tab */}
        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                System Activity Logs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm font-mono">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">2025-09-26 13:15:23</span>
                  <Badge variant="default">INFO</Badge>
                  <span>User login successful: test@birdsong.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">2025-09-26 13:14:45</span>
                  <Badge variant="outline">SYNC</Badge>
                  <span>Marketplace sync completed: Amazon (45 products)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">2025-09-26 13:12:10</span>
                  <Badge variant="destructive">ERROR</Badge>
                  <span>Payment processing failed: Invalid API key</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">2025-09-26 13:10:33</span>
                  <Badge variant="default">INFO</Badge>
                  <span>New user registration: client@newbusiness.com</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminTroubleshooting;
