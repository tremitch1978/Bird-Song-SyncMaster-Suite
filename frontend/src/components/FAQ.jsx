import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Shield,
  Globe,
  CreditCard,
  Users,
  Settings,
  Zap,
  BarChart3
} from 'lucide-react';

const FAQ = ({ onBackToHome }) => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const faqCategories = [
    {
      title: 'Getting Started',
      icon: HelpCircle,
      color: 'blue',
      questions: [
        {
          id: 'setup-1',
          question: 'How do I get started with Bird Song SyncMaster?',
          answer: 'Getting started is simple! Visit our platform, click "Get Started Now," create your account with your business information, and you\'ll be guided through the initial setup process. You can connect your first marketplace within minutes of registration.'
        },
        {
          id: 'setup-2',
          question: 'What information do I need to register?',
          answer: 'You\'ll need your business name, email address, and basic company information. For marketplace connections, you\'ll also need your API credentials from each platform (Amazon Seller Central, eBay Developer Account, Shopify Admin, etc.).'
        },
        {
          id: 'setup-3',
          question: 'How long does the initial setup take?',
          answer: 'Account creation takes less than 5 minutes. Connecting your first marketplace typically takes 10-15 minutes, depending on your familiarity with API credentials. Our step-by-step guides make the process straightforward.'
        },
        {
          id: 'setup-4',
          question: 'Do I need technical knowledge to use the platform?',
          answer: 'No technical expertise required! Our platform is designed for business users. We provide clear instructions for obtaining API credentials, and our support team is available to help with any setup questions.'
        }
      ]
    },
    {
      title: 'Marketplace Integration',
      icon: Globe,
      color: 'green',
      questions: [
        {
          id: 'marketplace-1',
          question: 'Which marketplaces does Bird Song SyncMaster support?',
          answer: 'We currently support Amazon (all major regions), eBay (global), and Shopify. We\'re continuously adding new marketplace integrations based on customer demand. Enterprise customers can request custom integrations.'
        },
        {
          id: 'marketplace-2',
          question: 'How often does inventory sync between marketplaces?',
          answer: 'Synchronization frequency depends on your subscription plan. Professional plans offer real-time sync (every 15 minutes), while Starter plans sync every hour. Enterprise plans can configure custom sync intervals down to 5 minutes.'
        },
        {
          id: 'marketplace-3',
          question: 'What happens if there\'s a sync error?',
          answer: 'Our system automatically detects sync errors and attempts to resolve them. You\'ll receive immediate notifications about any issues, with detailed error descriptions and suggested solutions. Our support team monitors all sync operations.'
        },
        {
          id: 'marketplace-4',
          question: 'Can I manage pricing across different marketplaces?',
          answer: 'Yes! Our intelligent pricing system allows you to set different pricing strategies for each marketplace, including percentage markups, fixed price differences, and competitive pricing rules based on market conditions.'
        }
      ]
    },
    {
      title: 'Subscription & Billing',
      icon: CreditCard,
      color: 'purple',
      questions: [
        {
          id: 'billing-1',
          question: 'What subscription plans are available?',
          answer: 'We offer three plans: Starter ($49/month) for small businesses, Professional ($100/month) for growing companies, and Enterprise ($299/month) for large operations. Each plan includes different limits for marketplaces, products, and API calls.'
        },
        {
          id: 'billing-2',
          question: 'Can I change my subscription plan?',
          answer: 'Absolutely! You can upgrade or downgrade your plan at any time through the billing section. Upgrades take effect immediately, while downgrades take effect at your next billing cycle. No setup fees for plan changes.'
        },
        {
          id: 'billing-3',
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover) and ACH bank transfers for Enterprise customers. All payments are processed securely through Stripe with enterprise-grade encryption.'
        },
        {
          id: 'billing-4',
          question: 'What happens if I exceed my plan limits?',
          answer: 'We\'ll notify you when you approach your limits. If you exceed API call limits, we\'ll temporarily throttle requests but won\'t interrupt service. You can upgrade your plan immediately to restore full functionality.'
        },
        {
          id: 'billing-5',
          question: 'Do you offer refunds?',
          answer: 'We offer a 30-day money-back guarantee for new customers. If you\'re not satisfied within the first 30 days, contact our support team for a full refund. Partial refunds may be available for annual subscriptions.'
        }
      ]
    },
    {
      title: 'Features & Functionality',
      icon: BarChart3,
      color: 'orange',
      questions: [
        {
          id: 'features-1',
          question: 'What analytics and reporting features are included?',
          answer: 'Our analytics dashboard provides real-time insights including revenue tracking, order analytics, inventory performance, marketplace comparison, profit margin analysis, and custom reporting. Professional and Enterprise plans include advanced forecasting and trend analysis.'
        },
        {
          id: 'features-2',
          question: 'Can I automate inventory management tasks?',
          answer: 'Yes! Our automation engine handles inventory synchronization, price updates, low stock alerts, order processing, and listing management. You can create custom rules for different products, categories, or marketplaces.'
        },
        {
          id: 'features-3',
          question: 'How does team collaboration work?',
          answer: 'Professional and Enterprise plans include team management features with role-based access control. You can invite team members as Admins, Managers, or Users, each with specific permissions for different platform areas.'
        },
        {
          id: 'features-4',
          question: 'What notification options are available?',
          answer: 'Our notification system supports email, push notifications, and SMS alerts. You can customize notifications for inventory levels, sync errors, order updates, performance milestones, and system maintenance.'
        }
      ]
    },
    {
      title: 'Security & Compliance',
      icon: Shield,
      color: 'red',
      questions: [
        {
          id: 'security-1',
          question: 'How secure is my data?',
          answer: 'We use enterprise-grade security including 256-bit SSL encryption, SOC 2 compliance, regular security audits, and secure data centers. All API credentials are encrypted and stored securely. We never store your marketplace passwords.'
        },
        {
          id: 'security-2',
          question: 'Are you GDPR compliant?',
          answer: 'Yes, we are fully GDPR and CCPA compliant. We provide comprehensive data protection, user consent management, data portability, and the right to deletion. Our privacy policy details all data handling practices.'
        },
        {
          id: 'security-3',
          question: 'Who has access to my business data?',
          answer: 'Only you and your authorized team members have access to your business data. Our support team can only access your account with explicit permission for troubleshooting. We never share or sell customer data.'
        },
        {
          id: 'security-4',
          question: 'What happens to my data if I cancel?',
          answer: 'You can export all your data at any time. After cancellation, we retain your data for 90 days to allow for reactivation, then permanently delete it. You can request immediate deletion upon cancellation.'
        }
      ]
    },
    {
      title: 'Support & Training',
      icon: Users,
      color: 'teal',
      questions: [
        {
          id: 'support-1',
          question: 'What support options are available?',
          answer: 'All plans include email support with response times under 24 hours. Professional plans get priority email support (4-hour response). Enterprise customers receive phone and chat support with dedicated account managers.'
        },
        {
          id: 'support-2',
          question: 'Do you provide training for new users?',
          answer: 'Yes! We offer comprehensive onboarding including video tutorials, step-by-step guides, and live training sessions for Enterprise customers. Our knowledge base contains detailed documentation for all features.'
        },
        {
          id: 'support-3',
          question: 'Can you help with marketplace API setup?',
          answer: 'Absolutely! Our support team specializes in marketplace integrations and can guide you through obtaining and configuring API credentials for all supported platforms. We provide detailed setup guides and personal assistance.'
        },
        {
          id: 'support-4',
          question: 'Do you offer custom integrations?',
          answer: 'Enterprise customers can request custom marketplace integrations and API connections. Our development team evaluates each request and provides timeline and pricing for custom development work.'
        }
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 border-blue-200 text-blue-800',
      green: 'bg-green-50 border-green-200 text-green-800',
      purple: 'bg-purple-50 border-purple-200 text-purple-800',
      orange: 'bg-orange-50 border-orange-200 text-orange-800',
      red: 'bg-red-50 border-red-200 text-red-800',
      teal: 'bg-teal-50 border-teal-200 text-teal-800'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <HelpCircle className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Bird Song SyncMaster FAQ
              </h1>
            </div>
            <Button onClick={onBackToHome} variant="outline">
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 mb-8">
            Find answers to common questions about Bird Song SyncMaster. 
            Can't find what you're looking for? Contact our support team.
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {faqCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <Card key={categoryIndex} className="overflow-hidden">
                <CardHeader className={`${getColorClasses(category.color)} border-b`}>
                  <div className="flex items-center space-x-3">
                    <Icon className="h-6 w-6" />
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <Badge variant="secondary" className="ml-auto">
                      {category.questions.length} questions
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  {category.questions.map((item, index) => (
                    <div key={item.id} className="border-b last:border-b-0">
                      <button
                        onClick={() => toggleItem(item.id)}
                        className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                      >
                        <span className="font-medium text-gray-900 pr-4">
                          {item.question}
                        </span>
                        {openItems[item.id] ? (
                          <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      {openItems[item.id] && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-700 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Our support team is here to help you succeed with Bird Song SyncMaster.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Email Support</h3>
              <p className="text-blue-100 text-sm">
                Get detailed help via email<br />
                Response within 24 hours
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Priority Support</h3>
              <p className="text-blue-100 text-sm">
                Professional plan customers<br />
                Response within 4 hours
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Phone & Chat</h3>
              <p className="text-blue-100 text-sm">
                Enterprise customers<br />
                Immediate assistance available
              </p>
            </div>
          </div>
          
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100"
            onClick={onBackToHome}
          >
            Contact Support Team
          </Button>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
