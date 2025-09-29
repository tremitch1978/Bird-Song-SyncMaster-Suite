import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

const TermsOfService = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Bird Song SyncMaster Suite - Terms of Service
          </CardTitle>
          <p className="text-center text-gray-600">
            Effective Date: October 5, 2025 | Last Updated: September 26, 2025
          </p>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96 w-full">
            <div className="space-y-6 text-sm">
              <section>
                <h3 className="text-lg font-semibold mb-3">1. Company Information and Acceptance of Terms</h3>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Service Provider</h4>
                  <p className="text-blue-700">
                    <strong>Bird Song SyncMaster Suite</strong> is operated by <strong>Bird Song LLC</strong>, 
                    a Limited Liability Company organized and existing under the laws of the United States.
                  </p>
                  <p className="text-blue-700 mt-2">
                    By using this service, you acknowledge that you are entering into a contractual agreement with Bird Song LLC.
                  </p>
                </div>
                <p className="mb-3">
                  By accessing or using the Bird Song SyncMaster Suite ("Service"), you agree to be bound by these Terms of Service ("Terms"). 
                  If you disagree with any part of these terms, you may not access the Service.
                </p>
                <p>
                  These Terms apply to all visitors, users, and others who access or use the Service, including enterprise customers, 
                  individual users, and administrative personnel.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">2. Description of Service</h3>
                <p className="mb-3">
                  Bird Song SyncMaster Suite is an enterprise-grade inventory management platform that provides:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Multi-marketplace inventory synchronization (Amazon, eBay, Shopify)</li>
                  <li>Real-time order management and processing</li>
                  <li>Customer relationship management tools</li>
                  <li>Payment processing and subscription management</li>
                  <li>Analytics and reporting capabilities</li>
                  <li>API access for third-party integrations</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">3. User Accounts and Security</h3>
                <p className="mb-3">
                  <strong>Account Creation:</strong> You must provide accurate, complete, and current information when creating an account. 
                  You are responsible for safeguarding your password and all activities under your account.
                </p>
                <p className="mb-3">
                  <strong>Security:</strong> You agree to immediately notify Bird Song of any unauthorized use of your account. 
                  We implement industry-standard security measures including JWT authentication and encrypted data transmission.
                </p>
                <p>
                  <strong>Account Termination:</strong> We reserve the right to terminate accounts that violate these Terms or 
                  engage in fraudulent, abusive, or illegal activities.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">4. Subscription and Payment Terms</h3>
                <p className="mb-3">
                  <strong>Subscription Plans:</strong> The Service is offered through various subscription tiers with different 
                  features and usage limits. Current pricing is available on our website.
                </p>
                <p className="mb-3">
                  <strong>Payment Processing:</strong> Payments are processed securely through Stripe. By providing payment information, 
                  you authorize us to charge the applicable fees to your payment method.
                </p>
                <p className="mb-3">
                  <strong>Billing Cycle:</strong> Subscriptions are billed monthly or annually in advance. 
                  Fees are non-refundable except as required by law or as specified in our refund policy.
                </p>
                <p>
                  <strong>Price Changes:</strong> We reserve the right to modify subscription prices with 30 days' notice to existing customers.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">5. Data Privacy and Protection</h3>
                <p className="mb-3">
                  <strong>Data Collection:</strong> We collect and process data necessary to provide the Service, including 
                  inventory data, customer information, and usage analytics.
                </p>
                <p className="mb-3">
                  <strong>Data Security:</strong> We implement appropriate technical and organizational measures to protect your data 
                  against unauthorized access, alteration, disclosure, or destruction.
                </p>
                <p className="mb-3">
                  <strong>Data Ownership:</strong> You retain ownership of all data you input into the Service. 
                  We do not claim ownership of your business data or customer information.
                </p>
                <p>
                  <strong>Data Portability:</strong> You may export your data at any time through our API or data export features.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">6. Marketplace Integration Terms</h3>
                <p className="mb-3">
                  <strong>Third-Party APIs:</strong> The Service integrates with third-party marketplaces (Amazon, eBay, Shopify). 
                  You are responsible for complying with their respective terms of service and API usage policies.
                </p>
                <p className="mb-3">
                  <strong>API Credentials:</strong> You must provide valid API credentials for marketplace integrations. 
                  We are not responsible for issues arising from invalid or expired credentials.
                </p>
                <p>
                  <strong>Data Synchronization:</strong> While we strive for real-time synchronization, we cannot guarantee 
                  100% accuracy due to third-party API limitations and network conditions.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">7. Acceptable Use Policy</h3>
                <p className="mb-3">You agree not to:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Use the Service for any illegal or unauthorized purpose</li>
                  <li>Violate any laws in your jurisdiction</li>
                  <li>Transmit malicious code, viruses, or harmful content</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Use the Service to compete with Bird Song</li>
                  <li>Reverse engineer or attempt to extract source code</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">8. Service Availability and Support</h3>
                <p className="mb-3">
                  <strong>Uptime:</strong> We strive to maintain 99.9% uptime but do not guarantee uninterrupted service. 
                  Scheduled maintenance will be announced in advance when possible.
                </p>
                <p className="mb-3">
                  <strong>Support:</strong> Technical support is provided based on your subscription tier. 
                  Enterprise customers receive priority support with dedicated account management.
                </p>
                <p>
                  <strong>Service Modifications:</strong> We reserve the right to modify, suspend, or discontinue 
                  any part of the Service with reasonable notice.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">9. Intellectual Property</h3>
                <p className="mb-3">
                  The Service and its original content, features, and functionality are owned by Bird Song and are protected by 
                  international copyright, trademark, patent, trade secret, and other intellectual property laws.
                </p>
                <p>
                  You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, 
                  republish, download, store, or transmit any of the material on our Service without prior written consent.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">10. Limitation of Liability</h3>
                <p className="mb-3">
                  In no event shall Bird Song, its directors, employees, partners, agents, suppliers, or affiliates be liable for any 
                  indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, 
                  data, use, goodwill, or other intangible losses.
                </p>
                <p>
                  Our total liability to you for all claims arising from or relating to the Service shall not exceed the amount 
                  you paid us in the twelve (12) months preceding the claim.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">11. Indemnification</h3>
                <p>
                  You agree to defend, indemnify, and hold harmless Bird Song from and against any and all claims, damages, 
                  obligations, losses, liabilities, costs, or debt, and expenses (including but not limited to attorney's fees) 
                  arising from your use of the Service or violation of these Terms.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">12. Governing Law and Dispute Resolution</h3>
                <p className="mb-3">
                  These Terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], 
                  without regard to its conflict of law provisions.
                </p>
                <p>
                  Any disputes arising from these Terms or the Service shall be resolved through binding arbitration 
                  in accordance with the rules of the American Arbitration Association.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">13. Changes to Terms</h3>
                <p className="mb-3">
                  We reserve the right to modify these Terms at any time. We will notify users of any material changes 
                  via email or through the Service interface.
                </p>
                <p>
                  Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">14. Contact Information</h3>
                <p className="mb-3">
                  If you have any questions about these Terms, please contact us at:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Bird Song SyncMaster Suite</strong></p>
                  <p>Email: legal@birdsong.com</p>
                  <p>Support: support@birdsong.com</p>
                  <p>Phone: 1-800-BIRDSONG</p>
                  <p>Address: [Your Business Address]</p>
                </div>
              </section>

              <section className="border-t pt-4">
                <p className="text-xs text-gray-500">
                  By using the Bird Song SyncMaster Suite, you acknowledge that you have read, understood, 
                  and agree to be bound by these Terms of Service.
                </p>
              </section>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default TermsOfService;
