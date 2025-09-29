import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  Star, 
  Crown,
  Globe,
  BarChart3,
  Shield,
  Users,
  Zap,
  TrendingUp,
  Package,
  ShoppingCart,
  DollarSign,
  Clock,
  Award,
  ArrowRight,
  Play
} from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
  const [selectedPlan, setSelectedPlan] = useState('professional');

  const features = [
    {
      icon: Globe,
      title: 'Multi-Marketplace Integration',
      description: 'Seamlessly connect and manage Amazon, eBay, Shopify, and more from one dashboard.'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Real-time insights, performance metrics, and detailed reporting to drive growth.'
    },
    {
      icon: Zap,
      title: 'Intelligent Automation',
      description: 'Smart rules for inventory sync, pricing updates, and order management.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption, GDPR compliance, and SOC 2 certification.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Role-based access, team management, and collaborative workflows.'
    },
    {
      icon: TrendingUp,
      title: 'Revenue Optimization',
      description: 'Dynamic pricing, competitor monitoring, and profit margin analysis.'
    }
  ];

  const plans = [
    {
      name: 'Starter',
      price: 49,
      interval: 'month',
      description: 'Perfect for small businesses',
      popular: false,
      features: [
        'Up to 2 marketplace connections',
        'Basic analytics dashboard',
        'Standard synchronization',
        'Email support',
        '10,000 API calls/month',
        '1,000 products',
        'Basic automation rules'
      ],
      limits: {
        marketplaces: 2,
        products: 1000,
        apiCalls: 10000
      }
    },
    {
      name: 'Professional',
      price: 100,
      interval: 'month',
      description: 'Ideal for growing businesses',
      popular: true,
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
      limits: {
        marketplaces: 5,
        products: 10000,
        apiCalls: 100000
      }
    },
    {
      name: 'Enterprise',
      price: 299,
      interval: 'month',
      description: 'For large-scale operations',
      popular: false,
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
      limits: {
        marketplaces: 'unlimited',
        products: 50000,
        apiCalls: 1000000
      }
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechGear Solutions',
      role: 'Operations Director',
      content: 'Bird Song SyncMaster has transformed our inventory management. We\'ve reduced manual work by 80% and increased our marketplace sales by 150%.',
      rating: 5,
      avatar: null
    },
    {
      name: 'Michael Chen',
      company: 'Global Electronics',
      role: 'E-commerce Manager',
      content: 'The real-time synchronization is incredible. No more overselling or stock discrepancies. Our customer satisfaction has improved dramatically.',
      rating: 5,
      avatar: null
    },
    {
      name: 'Emily Rodriguez',
      company: 'Fashion Forward',
      role: 'CEO',
      content: 'The analytics dashboard gives us insights we never had before. We can now make data-driven decisions that directly impact our bottom line.',
      rating: 5,
      avatar: null
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Active Users' },
    { value: '50M+', label: 'Products Managed' },
    { value: '99.9%', label: 'Uptime' },
    { value: '24/7', label: 'Support' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Crown className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Bird Song SyncMaster
              </h1>
            </div>
            <Button onClick={onGetStarted} className="bg-blue-600 hover:bg-blue-700">
              Get Started
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">
            <Star className="h-3 w-3 mr-1" />
            #1 Marketplace Management Platform
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
            Unify Your Marketplace Empire
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your multi-marketplace operations with intelligent automation, 
            real-time analytics, and enterprise-grade security. Scale your business 
            across Amazon, eBay, Shopify, and beyond.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
            >
              Get Started Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3" onClick={() => window.open('#preview', '_self')}>
              Preview Features
              <Play className="h-5 w-5 ml-2" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features for Modern Commerce</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage, optimize, and scale your marketplace operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow border-0 shadow-md">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">
              Choose the plan that fits your business needs. Upgrade or downgrade anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative hover:shadow-xl transition-all ${
                  plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-gray-600">{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{formatCurrency(plan.price)}</span>
                    <span className="text-gray-600">/{plan.interval}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-gray-800 hover:bg-gray-900'
                    }`}
                    onClick={onGetStarted}
                  >
                    Get Started with {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
            <p className="text-xl text-gray-600">
              See what our customers are saying about Bird Song SyncMaster
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                      <p className="text-sm text-gray-500">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of businesses already using Bird Song SyncMaster to scale their operations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
            >
              Get Started Today
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3"
            >
              Contact Sales
            </Button>
          </div>
          
          <p className="text-blue-100 text-sm mt-6">
            Professional marketplace management • Enterprise security • 24/7 support
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold">Bird Song SyncMaster</span>
              </div>
              <p className="text-gray-400">
                The ultimate marketplace management platform for modern commerce.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors cursor-pointer">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors cursor-pointer">Pricing</a></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Integrations</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">API</span></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors cursor-pointer">About</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors cursor-pointer">Blog</a></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Careers</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Contact</span></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#help" className="hover:text-white transition-colors cursor-pointer">Help Center</a></li>
                <li><a href="#documentation" className="hover:text-white transition-colors cursor-pointer">Documentation</a></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Status</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Security</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Bird Song SyncMaster. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
