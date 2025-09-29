import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  MessageSquare,
  Users,
  Video,
  Phone,
  Share2,
  Bell,
  Settings,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Send,
  Paperclip,
  Smile,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2,
  Pin,
  Star,
  Reply,
  Forward,
  Download,
  Upload,
  FileText,
  Image,
  Zap,
  Activity,
  UserPlus,
  Crown,
  Shield,
  Mic,
  MicOff,
  VideoOff,
  ScreenShare,
  PhoneOff
} from 'lucide-react';

const CollaborationHub = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const messagesEndRef = useRef(null);

  // Mock data
  const mockUsers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@birdsong.com',
      role: 'Manager',
      avatar: '/api/placeholder/32/32',
      status: 'online',
      lastSeen: new Date(),
      department: 'Operations'
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'mike@birdsong.com',
      role: 'Analyst',
      avatar: '/api/placeholder/32/32',
      status: 'online',
      lastSeen: new Date(),
      department: 'Analytics'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily@birdsong.com',
      role: 'Coordinator',
      avatar: '/api/placeholder/32/32',
      status: 'away',
      lastSeen: new Date(Date.now() - 15 * 60 * 1000),
      department: 'Inventory'
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'david@birdsong.com',
      role: 'Developer',
      avatar: '/api/placeholder/32/32',
      status: 'busy',
      lastSeen: new Date(Date.now() - 5 * 60 * 1000),
      department: 'Technology'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      email: 'lisa@birdsong.com',
      role: 'Admin',
      avatar: '/api/placeholder/32/32',
      status: 'offline',
      lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000),
      department: 'Administration'
    }
  ];

  const mockChats = [
    {
      id: 1,
      type: 'direct',
      name: 'Sarah Johnson',
      participants: [1],
      lastMessage: 'The inventory sync completed successfully!',
      lastMessageTime: new Date(Date.now() - 5 * 60 * 1000),
      unreadCount: 2,
      avatar: '/api/placeholder/32/32'
    },
    {
      id: 2,
      type: 'group',
      name: 'Operations Team',
      participants: [1, 2, 3],
      lastMessage: 'Mike: Let me check the analytics dashboard',
      lastMessageTime: new Date(Date.now() - 15 * 60 * 1000),
      unreadCount: 0,
      avatar: null
    },
    {
      id: 3,
      type: 'direct',
      name: 'Emily Rodriguez',
      participants: [3],
      lastMessage: 'Can you review the low stock alerts?',
      lastMessageTime: new Date(Date.now() - 30 * 60 * 1000),
      unreadCount: 1,
      avatar: '/api/placeholder/32/32'
    },
    {
      id: 4,
      type: 'group',
      name: 'Product Updates',
      participants: [1, 2, 3, 4, 5],
      lastMessage: 'David: New automation features are ready for testing',
      lastMessageTime: new Date(Date.now() - 60 * 60 * 1000),
      unreadCount: 5,
      avatar: null
    }
  ];

  const mockMessages = [
    {
      id: 1,
      chatId: 1,
      senderId: 1,
      senderName: 'Sarah Johnson',
      content: 'Hey! I noticed the inventory levels for Electronics category are looking good.',
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      type: 'text',
      reactions: [{ emoji: '👍', count: 2, users: ['You', 'Mike'] }]
    },
    {
      id: 2,
      chatId: 1,
      senderId: 'current_user',
      senderName: 'You',
      content: 'Yes! The automation workflow is working perfectly. We\'ve reduced manual work by 80%.',
      timestamp: new Date(Date.now() - 55 * 60 * 1000),
      type: 'text'
    },
    {
      id: 3,
      chatId: 1,
      senderId: 1,
      senderName: 'Sarah Johnson',
      content: 'That\'s amazing! Can you share the latest performance report?',
      timestamp: new Date(Date.now() - 50 * 60 * 1000),
      type: 'text'
    },
    {
      id: 4,
      chatId: 1,
      senderId: 'current_user',
      senderName: 'You',
      content: 'Sure! Here\'s the Q3 performance summary.',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      type: 'file',
      fileData: {
        name: 'Q3_Performance_Report.pdf',
        size: '2.4 MB',
        type: 'pdf'
      }
    },
    {
      id: 5,
      chatId: 1,
      senderId: 1,
      senderName: 'Sarah Johnson',
      content: 'Perfect! I\'ll review this and get back to you with feedback.',
      timestamp: new Date(Date.now() - 40 * 60 * 1000),
      type: 'text'
    },
    {
      id: 6,
      chatId: 1,
      senderId: 1,
      senderName: 'Sarah Johnson',
      content: 'The inventory sync completed successfully!',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: 'text',
      isNew: true
    }
  ];

  const mockActivities = [
    {
      id: 1,
      type: 'message',
      user: 'Sarah Johnson',
      action: 'sent a message in Operations Team',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      icon: MessageSquare
    },
    {
      id: 2,
      type: 'join',
      user: 'Mike Chen',
      action: 'joined the Product Updates channel',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      icon: UserPlus
    },
    {
      id: 3,
      type: 'file',
      user: 'Emily Rodriguez',
      action: 'shared Inventory_Report.xlsx',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      icon: FileText
    },
    {
      id: 4,
      type: 'call',
      user: 'David Kim',
      action: 'started a video call in Technology Team',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      icon: Video
    }
  ];

  useEffect(() => {
    setOnlineUsers(mockUsers.filter(user => user.status === 'online'));
    if (selectedChat) {
      setMessages(mockMessages.filter(msg => msg.chatId === selectedChat.id));
    }
  }, [selectedChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    return `${Math.floor(diffInMinutes / 1440)}d`;
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const message = {
      id: Date.now(),
      chatId: selectedChat.id,
      senderId: 'current_user',
      senderName: 'You',
      content: newMessage,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Users className="h-6 w-6 text-blue-600" />
              Collaboration Hub
            </h2>
            <p className="text-sm text-muted-foreground">
              Real-time communication and teamwork
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Video className="h-4 w-4 mr-2" />
              Start Meeting
            </Button>
            <Button variant="outline" size="sm">
              <UserPlus className="h-4 w-4 mr-2" />
              Invite
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r bg-gray-50 flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-3 m-4">
              <TabsTrigger value="messages">Messages</TabsTrigger>
              <TabsTrigger value="people">People</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="messages" className="flex-1 flex flex-col m-0">
              <div className="p-4 pb-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search conversations..." className="pl-10" />
                </div>
              </div>
              
              <ScrollArea className="flex-1">
                <div className="space-y-1 p-2">
                  {mockChats.map((chat) => (
                    <div
                      key={chat.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedChat?.id === chat.id ? 'bg-blue-100 border-blue-200' : 'hover:bg-white'
                      }`}
                      onClick={() => setSelectedChat(chat)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          {chat.avatar ? (
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={chat.avatar} />
                              <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Users className="h-5 w-5 text-blue-600" />
                            </div>
                          )}
                          {chat.type === 'direct' && (
                            <div className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white ${getStatusColor('online')}`}></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm truncate">{chat.name}</h4>
                            <span className="text-xs text-gray-500">{formatTime(chat.lastMessageTime)}</span>
                          </div>
                          <p className="text-xs text-gray-600 truncate">{chat.lastMessage}</p>
                        </div>
                        {chat.unreadCount > 0 && (
                          <Badge variant="destructive" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                            {chat.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="people" className="flex-1 flex flex-col m-0">
              <div className="p-4 pb-2">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-sm">Team Members</h3>
                  <Badge variant="outline">{mockUsers.length}</Badge>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search people..." className="pl-10" />
                </div>
              </div>

              <ScrollArea className="flex-1">
                <div className="space-y-1 p-2">
                  {mockUsers.map((user) => (
                    <div key={user.id} className="p-3 rounded-lg hover:bg-white cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white ${getStatusColor(user.status)}`}></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-sm truncate">{user.name}</h4>
                            {user.role === 'Admin' && <Crown className="h-3 w-3 text-yellow-500" />}
                            {user.role === 'Manager' && <Shield className="h-3 w-3 text-blue-500" />}
                          </div>
                          <p className="text-xs text-gray-600">{user.department} • {user.role}</p>
                          <p className="text-xs text-gray-500 capitalize">{user.status}</p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem>
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Video className="h-4 w-4 mr-2" />
                              Video Call
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Phone className="h-4 w-4 mr-2" />
                              Voice Call
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="activity" className="flex-1 flex flex-col m-0">
              <div className="p-4 pb-2">
                <h3 className="font-semibold text-sm mb-3">Recent Activity</h3>
              </div>

              <ScrollArea className="flex-1">
                <div className="space-y-3 p-2">
                  {mockActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-2">
                      <div className="p-1.5 bg-blue-100 rounded-lg">
                        <activity.icon className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span>{' '}
                          {activity.action}
                        </p>
                        <p className="text-xs text-gray-500">{formatTime(activity.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="border-b bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      {selectedChat.avatar ? (
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={selectedChat.avatar} />
                          <AvatarFallback>{selectedChat.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                      )}
                      {selectedChat.type === 'direct' && (
                        <div className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white ${getStatusColor('online')}`}></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold">{selectedChat.name}</h3>
                      <p className="text-sm text-gray-600">
                        {selectedChat.type === 'group' 
                          ? `${selectedChat.participants.length} members`
                          : 'Online'
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setShowVideoCall(true)}>
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.senderId === 'current_user' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      {message.senderId !== 'current_user' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{message.senderName.charAt(0)}</AvatarFallback>
                        </Avatar>
                      )}
                      <div className={`max-w-xs lg:max-w-md ${
                        message.senderId === 'current_user' ? 'text-right' : ''
                      }`}>
                        {message.senderId !== 'current_user' && (
                          <p className="text-xs text-gray-600 mb-1">{message.senderName}</p>
                        )}
                        <div className={`rounded-lg p-3 ${
                          message.senderId === 'current_user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        } ${message.isNew ? 'ring-2 ring-blue-200' : ''}`}>
                          {message.type === 'text' ? (
                            <p className="text-sm">{message.content}</p>
                          ) : message.type === 'file' ? (
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4" />
                              <div>
                                <p className="text-sm font-medium">{message.fileData.name}</p>
                                <p className="text-xs opacity-75">{message.fileData.size}</p>
                              </div>
                              <Button size="sm" variant="ghost" className="ml-auto">
                                <Download className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : null}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-gray-500">{formatTime(message.timestamp)}</p>
                          {message.reactions && (
                            <div className="flex items-center gap-1">
                              {message.reactions.map((reaction, index) => (
                                <Badge key={index} variant="outline" className="text-xs px-1 py-0">
                                  {reaction.emoji} {reaction.count}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t bg-white p-4">
                <div className="flex items-end gap-2">
                  <Button variant="ghost" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <div className="flex-1">
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="resize-none"
                    />
                  </div>
                  <Button variant="ghost" size="sm">
                    <Smile className="h-4 w-4" />
                  </Button>
                  <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a conversation</h3>
                <p className="text-gray-600">Choose a chat from the sidebar to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video Call Modal */}
      <Dialog open={showVideoCall} onOpenChange={setShowVideoCall}>
        <DialogContent className="max-w-4xl h-[600px]">
          <DialogHeader>
            <DialogTitle>Video Call with {selectedChat?.name}</DialogTitle>
          </DialogHeader>
          <div className="flex-1 bg-gray-900 rounded-lg relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white text-center">
                <Video className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Video call simulation</p>
                <p className="text-sm opacity-75">This would be the video call interface</p>
              </div>
            </div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
              <Button variant="ghost" size="sm" className="bg-white/20 text-white hover:bg-white/30">
                <Mic className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="bg-white/20 text-white hover:bg-white/30">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="bg-white/20 text-white hover:bg-white/30">
                <ScreenShare className="h-4 w-4" />
              </Button>
              <Button variant="destructive" size="sm" onClick={() => setShowVideoCall(false)}>
                <PhoneOff className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CollaborationHub;
