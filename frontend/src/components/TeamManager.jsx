import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Users, 
  UserPlus, 
  Settings, 
  Shield, 
  Crown,
  Star,
  MoreVertical,
  Mail,
  Phone,
  Calendar,
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  Award,
  Target,
  TrendingUp,
  MessageSquare,
  Bell,
  Eye,
  Edit,
  Trash2,
  UserCheck,
  UserX
} from 'lucide-react';

const TeamManager = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    email: '',
    role: 'user',
    message: ''
  });

  // Mock team data
  const mockTeamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@birdsong.com',
      role: 'admin',
      status: 'active',
      avatar: null,
      joinedDate: '2025-01-15',
      lastActive: '2025-09-26T13:30:00Z',
      permissions: ['all'],
      stats: {
        ordersProcessed: 1247,
        productsManaged: 892,
        syncOperations: 156,
        lastLogin: '2025-09-26T13:30:00Z'
      },
      marketplaces: ['Amazon', 'eBay', 'Shopify'],
      department: 'Operations'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@birdsong.com',
      role: 'manager',
      status: 'active',
      avatar: null,
      joinedDate: '2025-02-20',
      lastActive: '2025-09-26T12:45:00Z',
      permissions: ['marketplace_management', 'analytics', 'team_view'],
      stats: {
        ordersProcessed: 834,
        productsManaged: 567,
        syncOperations: 89,
        lastLogin: '2025-09-26T12:45:00Z'
      },
      marketplaces: ['Amazon', 'eBay'],
      department: 'Sales'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@birdsong.com',
      role: 'user',
      status: 'active',
      avatar: null,
      joinedDate: '2025-03-10',
      lastActive: '2025-09-26T11:20:00Z',
      permissions: ['marketplace_view', 'order_management'],
      stats: {
        ordersProcessed: 456,
        productsManaged: 234,
        syncOperations: 34,
        lastLogin: '2025-09-26T11:20:00Z'
      },
      marketplaces: ['Shopify'],
      department: 'Customer Service'
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'david.kim@birdsong.com',
      role: 'user',
      status: 'inactive',
      avatar: null,
      joinedDate: '2025-04-05',
      lastActive: '2025-09-20T16:30:00Z',
      permissions: ['marketplace_view'],
      stats: {
        ordersProcessed: 123,
        productsManaged: 89,
        syncOperations: 12,
        lastLogin: '2025-09-20T16:30:00Z'
      },
      marketplaces: ['Amazon'],
      department: 'Inventory'
    }
  ];

  const mockRoles = [
    {
      id: 'admin',
      name: 'Administrator',
      description: 'Full system access and user management',
      permissions: ['all'],
      color: 'bg-red-100 text-red-800 border-red-200',
      icon: Crown
    },
    {
      id: 'manager',
      name: 'Manager',
      description: 'Marketplace management and team oversight',
      permissions: ['marketplace_management', 'analytics', 'team_view', 'order_management'],
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: Star
    },
    {
      id: 'user',
      name: 'User',
      description: 'Basic marketplace operations',
      permissions: ['marketplace_view', 'order_management'],
      color: 'bg-gray-100 text-gray-800 border-gray-200',
      icon: Users
    }
  ];

  const mockInvitations = [
    {
      id: 1,
      email: 'john.doe@company.com',
      role: 'user',
      status: 'pending',
      sentDate: '2025-09-25T10:00:00Z',
      expiresDate: '2025-10-02T10:00:00Z'
    },
    {
      id: 2,
      email: 'jane.smith@company.com',
      role: 'manager',
      status: 'pending',
      sentDate: '2025-09-24T14:30:00Z',
      expiresDate: '2025-10-01T14:30:00Z'
    }
  ];

  useEffect(() => {
    setTeamMembers(mockTeamMembers);
    setRoles(mockRoles);
    setInvitations(mockInvitations);
  }, []);

  const handleInviteUser = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const newInvitation = {
        id: invitations.length + 1,
        email: inviteForm.email,
        role: inviteForm.role,
        status: 'pending',
        sentDate: new Date().toISOString(),
        expiresDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      };
      
      setInvitations([...invitations, newInvitation]);
      setInviteForm({ email: '', role: 'user', message: '' });
      setShowInviteForm(false);
      setLoading(false);
    }, 1000);
  };

  const handleRoleChange = (userId, newRole) => {
    setTeamMembers(prev => 
      prev.map(member => 
        member.id === userId 
          ? { ...member, role: newRole }
          : member
      )
    );
  };

  const handleStatusToggle = (userId) => {
    setTeamMembers(prev => 
      prev.map(member => 
        member.id === userId 
          ? { ...member, status: member.status === 'active' ? 'inactive' : 'active' }
          : member
      )
    );
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getRoleInfo = (roleId) => {
    return roles.find(role => role.id === roleId) || roles[2];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Inactive</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Users className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold">Team Management</h1>
            <p className="text-gray-600">Manage team members, roles, and permissions</p>
          </div>
        </div>
        <Button onClick={() => setShowInviteForm(true)}>
          <UserPlus className="h-4 w-4 mr-2" />
          Invite Team Member
        </Button>
      </div>

      {/* Team Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teamMembers.length}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2 this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {teamMembers.filter(m => m.status === 'active').length}
            </div>
            <div className="flex items-center text-xs text-blue-600">
              <Activity className="h-3 w-3 mr-1" />
              Online now: 3
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Invites</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{invitations.length}</div>
            <div className="flex items-center text-xs text-yellow-600">
              <Clock className="h-3 w-3 mr-1" />
              Awaiting response
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <div className="flex items-center text-xs text-purple-600">
              <Target className="h-3 w-3 mr-1" />
              Cross-functional
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="members" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="members">Team Members</TabsTrigger>
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="invitations">Pending Invitations</TabsTrigger>
          <TabsTrigger value="analytics">Team Analytics</TabsTrigger>
        </TabsList>

        {/* Team Members Tab */}
        <TabsContent value="members" className="space-y-6">
          <div className="space-y-4">
            {teamMembers.map((member) => {
              const roleInfo = getRoleInfo(member.role);
              const RoleIcon = roleInfo.icon;
              
              return (
                <Card key={member.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback className="bg-blue-100 text-blue-700">
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold">{member.name}</h3>
                            {getStatusBadge(member.status)}
                          </div>
                          <p className="text-sm text-gray-500">{member.email}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>Joined {formatDate(member.joinedDate)}</span>
                            <span>•</span>
                            <span>{member.department}</span>
                            <span>•</span>
                            <span>Last active {formatDateTime(member.lastActive)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-1">
                            <RoleIcon className="h-4 w-4" />
                            <Badge className={roleInfo.color}>
                              {roleInfo.name}
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-500">
                            {member.marketplaces.join(', ')}
                          </div>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit User
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleStatusToggle(member.id)}>
                              {member.status === 'active' ? (
                                <>
                                  <UserX className="h-4 w-4 mr-2" />
                                  Deactivate
                                </>
                              ) : (
                                <>
                                  <UserCheck className="h-4 w-4 mr-2" />
                                  Activate
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Remove User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    {/* Member Stats */}
                    <div className="mt-4 grid grid-cols-4 gap-4 pt-4 border-t">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-blue-600">
                          {member.stats.ordersProcessed.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500">Orders Processed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-green-600">
                          {member.stats.productsManaged.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500">Products Managed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-purple-600">
                          {member.stats.syncOperations}
                        </div>
                        <div className="text-xs text-gray-500">Sync Operations</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-orange-600">
                          {formatDateTime(member.stats.lastLogin)}
                        </div>
                        <div className="text-xs text-gray-500">Last Login</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Roles & Permissions Tab */}
        <TabsContent value="roles" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((role) => {
              const RoleIcon = role.icon;
              const memberCount = teamMembers.filter(m => m.role === role.id).length;
              
              return (
                <Card key={role.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <RoleIcon className="h-5 w-5" />
                      <span>{role.name}</span>
                    </CardTitle>
                    <CardDescription>{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Team Members</span>
                      <Badge variant="outline">{memberCount}</Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Permissions</h4>
                      <div className="space-y-1">
                        {role.permissions.map((permission, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span className="text-xs capitalize">
                              {permission.replace(/_/g, ' ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button variant="outline" size="sm" className="w-full">
                      <Settings className="h-3 w-3 mr-1" />
                      Edit Role
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Pending Invitations Tab */}
        <TabsContent value="invitations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pending Invitations</CardTitle>
              <CardDescription>Manage outstanding team invitations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invitations.map((invitation) => (
                  <div key={invitation.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 text-yellow-600 rounded-full">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{invitation.email}</p>
                        <p className="text-sm text-gray-500">
                          Invited as {getRoleInfo(invitation.role).name} • 
                          Sent {formatDate(invitation.sentDate)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(invitation.status)}
                      <Button size="sm" variant="outline">
                        Resend
                      </Button>
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-yellow-600" />
                  <span>Top Performers</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamMembers
                    .filter(m => m.status === 'active')
                    .sort((a, b) => b.stats.ordersProcessed - a.stats.ordersProcessed)
                    .slice(0, 3)
                    .map((member, index) => (
                      <div key={member.id} className="flex items-center space-x-3">
                        <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                          index === 0 ? 'bg-yellow-100 text-yellow-800' :
                          index === 1 ? 'bg-gray-100 text-gray-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {index + 1}
                        </div>
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-gray-500">
                            {member.stats.ordersProcessed.toLocaleString()} orders
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-blue-600" />
                  <span>Team Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Daily Active Users</span>
                    <span className="font-semibold">3/4</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avg. Session Duration</span>
                    <span className="font-semibold">4h 32m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Orders Today</span>
                    <span className="font-semibold">247</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Team Efficiency</span>
                    <span className="font-semibold text-green-600">94%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Invite User Modal */}
      {showInviteForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Invite Team Member</CardTitle>
              <CardDescription>Send an invitation to join your team</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleInviteUser} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="colleague@company.com"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm({...inviteForm, email: e.target.value})}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={inviteForm.role} onValueChange={(value) => setInviteForm({...inviteForm, role: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Personal Message (Optional)</Label>
                  <Input
                    id="message"
                    placeholder="Welcome to the team!"
                    value={inviteForm.message}
                    onChange={(e) => setInviteForm({...inviteForm, message: e.target.value})}
                  />
                </div>
                
                <div className="flex space-x-2">
                  <Button type="submit" disabled={loading} className="flex-1">
                    {loading ? 'Sending...' : 'Send Invitation'}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowInviteForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TeamManager;
