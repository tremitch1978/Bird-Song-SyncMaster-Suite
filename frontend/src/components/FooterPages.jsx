import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  CheckCircle,
  Star,
  Globe,
  Shield,
  Zap,
  Users,
  BarChart3,
  CreditCard,
  Bell,
  Settings,
  Crown,
  Phone,
  Mail,
  MessageSquare,
  FileText,
  BookOpen,
  HelpCircle,
  Search
} from 'lucide-react';

// Features Page Component
export const FeaturesPage = ({ onBackToHome }) => {
  const features = [
    {
      icon: Globe,
      title: 'Multi-Marketplace Integration',
      description: 'Connect Amazon, eBay, Shopify, Etsy, and 50+ other marketplaces from one unified dashboard.',
      benefits: ['Real-time synchronization', 'Bulk operations', 'Unified inventory management']
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics & Reporting',
      description: 'Get deep insights into your business performance with AI-powered analytics and predictive forecasting.',
      benefits: ['Revenue tracking', 'Performance metrics', 'Predictive insights', 'Custom reports']
    },
    {
      icon: Zap,
      title: 'Intelligent Automation',
      description: 'Automate repetitive tasks with smart rules and workflows that adapt to your business needs.',
      benefits: ['Price optimization', 'Inventory alerts', 'Order processing', 'Customer communications']
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption, GDPR compliance, and SOC 2 certification ensure your data is always protected.',
      benefits: ['256-bit encryption', 'GDPR compliant', 'SOC 2 certified', 'Regular security audits']
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Work together seamlessly with role-based access, team management, and real-time collaboration tools.',
      benefits: ['Role-based permissions', 'Team chat', 'Activity tracking', 'Collaborative workflows']
    },
    {
      icon: CreditCard,
      title: 'Revenue Optimization',
      description: 'Maximize profits with dynamic pricing, competitor monitoring, and margin analysis tools.',
      benefits: ['Dynamic pricing', 'Competitor tracking', 'Profit analysis', 'Revenue forecasting']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBackToHome}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Platform Features</h1>
              <p className="text-gray-600">Everything you need to manage and scale your marketplace operations</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8">Join thousands of businesses already using Bird Song SyncMaster</p>
          <Button size="lg" onClick={onBackToHome}>
            Start Your Journey
          </Button>
        </div>
      </div>
    </div>
  );
};

// Pricing Page Component
export const PricingPage = ({ onBackToHome }) => {
  const plans = [
    {
      name: 'Starter',
      price: 49,
      description: 'Perfect for small businesses',
      features: [
        'Up to 2 marketplace connections',
        'Basic analytics dashboard',
        'Standard synchronization',
        'Email support',
        '10,000 API calls/month',
        '1,000 products',
        'Basic automation rules'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: 100,
      description: 'Ideal for growing businesses',
      features: [
        'Up to 5 marketplace connections',
        'Advanced analytics & reporting',
        'Real-time synchronization',
        'Priority email support',
        '100,000 API calls/month',
        '10,000 products',
        'Advanced automation rules',
        'Team collaboration tools'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 299,
      description: 'For large-scale operations',
      features: [
        'Unlimited marketplace connections',
        'Premium analytics & insights',
        'Real-time synchronization',
        'Priority phone & chat support',
        '1,000,000 API calls/month',
        '50,000 products',
        'Custom automation workflows',
        'Advanced team management',
        'White-label solutions',
        'Custom integrations'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBackToHome}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Pricing Plans</h1>
              <p className="text-gray-600">Choose the plan that fits your business needs</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-500 text-white">Most Popular</Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-gray-600">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  className={`w-full mt-6 ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Get Started with {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// About Page Component
export const AboutPage = ({ onBackToHome }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBackToHome}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">About Bird Song</h1>
              <p className="text-gray-600">Empowering businesses to scale their marketplace operations</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <div className="text-center mb-12">
            <Crown className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600">
              To provide businesses with the most advanced, user-friendly, and reliable marketplace management platform available.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  We envision a world where businesses of all sizes can effortlessly manage their marketplace operations, 
                  focusing on growth and customer satisfaction rather than technical complexities.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-500" />
                  Our Values
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Innovation and continuous improvement</li>
                  <li>• Customer success and satisfaction</li>
                  <li>• Security and data protection</li>
                  <li>• Transparency and reliability</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Bird Song SyncMaster?</h3>
            <p className="text-gray-700 mb-8">
              Built by e-commerce experts who understand the challenges of managing multiple marketplaces, 
              our platform combines cutting-edge technology with intuitive design to deliver unmatched performance and reliability.
            </p>
            <Button size="lg" onClick={onBackToHome}>
              Experience the Difference
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Help Center Page Component
export const HelpCenterPage = ({ onBackToHome }) => {
  const helpCategories = [
    {
      icon: HelpCircle,
      title: 'Getting Started',
      description: 'Learn the basics of setting up your account and connecting marketplaces',
      articles: ['Account Setup', 'First Marketplace Connection', 'Dashboard Overview', 'Basic Settings']
    },
    {
      icon: Globe,
      title: 'Marketplace Integration',
      description: 'Connect and manage your various marketplace accounts',
      articles: ['Amazon Integration', 'eBay Setup', 'Shopify Connection', 'Troubleshooting Connections']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Understand your data and generate meaningful reports',
      articles: ['Dashboard Metrics', 'Custom Reports', 'Performance Analysis', 'Data Export']
    },
    {
      icon: Settings,
      title: 'Account Management',
      description: 'Manage your subscription, billing, and account settings',
      articles: ['Billing Information', 'Plan Changes', 'User Management', 'Security Settings']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBackToHome}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Help Center</h1>
              <p className="text-gray-600">Find answers to your questions and get support</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help articles..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {helpCategories.map((category, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <category.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle>{category.title}</CardTitle>
                </div>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category.articles.map((article, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{article}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Still Need Help?</h3>
          <p className="text-gray-600 mb-6">Our support team is here to help you succeed</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email Support
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Live Chat
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Phone Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Documentation Page Component
export const DocumentationPage = ({ onBackToHome }) => {
  const docSections = [
    {
      title: 'API Reference',
      description: 'Complete API documentation for developers',
      icon: BookOpen,
      items: ['Authentication', 'Endpoints', 'Rate Limits', 'Error Codes']
    },
    {
      title: 'Integration Guides',
      description: 'Step-by-step integration tutorials',
      icon: Globe,
      items: ['Webhook Setup', 'Third-party Apps', 'Custom Integrations', 'SDK Usage']
    },
    {
      title: 'User Guides',
      description: 'Comprehensive user documentation',
      icon: Users,
      items: ['Platform Overview', 'Feature Guides', 'Best Practices', 'Troubleshooting']
    },
    {
      title: 'Developer Tools',
      description: 'Resources for developers and technical users',
      icon: Settings,
      items: ['Code Examples', 'SDKs & Libraries', 'Testing Tools', 'Sandbox Environment']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBackToHome}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Documentation</h1>
              <p className="text-gray-600">Technical documentation and developer resources</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {docSections.map((section, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <section.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {section.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Start</h3>
          <div className="prose max-w-none">
            <p className="text-gray-700 mb-4">
              Get started with the Bird Song SyncMaster API in just a few steps:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Sign up for an account and get your API key</li>
              <li>Make your first API call to test connectivity</li>
              <li>Connect your first marketplace</li>
              <li>Start syncing your inventory data</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

// Blog Page Component
export const BlogPage = ({ onBackToHome }) => {
  const blogPosts = [
    {
      title: 'The Future of Multi-Marketplace Management',
      excerpt: 'Discover how AI and automation are transforming the way businesses manage their marketplace operations.',
      date: 'September 25, 2025',
      category: 'Industry Insights',
      readTime: '5 min read'
    },
    {
      title: '10 Tips for Optimizing Your Marketplace Performance',
      excerpt: 'Learn proven strategies to increase your sales and improve your marketplace rankings.',
      date: 'September 20, 2025',
      category: 'Best Practices',
      readTime: '8 min read'
    },
    {
      title: 'New Feature: Advanced Analytics Dashboard',
      excerpt: 'Introducing our most powerful analytics tools yet, with AI-powered insights and predictive forecasting.',
      date: 'September 15, 2025',
      category: 'Product Updates',
      readTime: '3 min read'
    },
    {
      title: 'Case Study: How TechGear Solutions Scaled to $10M',
      excerpt: 'Learn how one of our customers used Bird Song SyncMaster to achieve remarkable growth.',
      date: 'September 10, 2025',
      category: 'Case Studies',
      readTime: '6 min read'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBackToHome}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Blog</h1>
              <p className="text-gray-600">Insights, tips, and updates from the Bird Song team</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Badge variant="outline">{post.category}</Badge>
                  <span>•</span>
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <CardTitle className="text-2xl hover:text-blue-600 transition-colors">
                  {post.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Want to stay updated with our latest posts?</p>
          <Button>Subscribe to Our Newsletter</Button>
        </div>
      </div>
    </div>
  );
};
