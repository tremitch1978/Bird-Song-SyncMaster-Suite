import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Bird Song SyncMaster Suite - Privacy Policy
          </CardTitle>
          <p className="text-center text-gray-600">
            Effective Date: October 5, 2025 | Last Updated: September 26, 2025
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
            <p className="text-center text-blue-700 text-sm">
              <strong>Data Controller:</strong> Bird Song LLC - Your privacy is protected by a registered Limited Liability Company
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96 w-full">
            <div className="space-y-6 text-sm">
              <section>
                <h3 className="text-lg font-semibold mb-3">1. Information We Collect</h3>
                <p className="mb-3">
                  <strong>Account Information:</strong> When you create an account, we collect your name, email address, 
                  company information, and payment details necessary for service provision.
                </p>
                <p className="mb-3">
                  <strong>Business Data:</strong> We collect and process inventory data, customer information, order details, 
                  and marketplace integration data that you input into our system.
                </p>
                <p className="mb-3">
                  <strong>Usage Information:</strong> We automatically collect information about how you use our Service, 
                  including log data, device information, and interaction patterns.
                </p>
                <p>
                  <strong>Marketplace Data:</strong> When you connect marketplace accounts, we access and store data 
                  necessary for synchronization, including product listings, orders, and inventory levels.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">2. How We Use Your Information</h3>
                <p className="mb-3">We use collected information to:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Provide, maintain, and improve our Service</li>
                  <li>Process transactions and manage subscriptions</li>
                  <li>Synchronize data across marketplace platforms</li>
                  <li>Provide customer support and technical assistance</li>
                  <li>Send service-related communications and updates</li>
                  <li>Analyze usage patterns to enhance user experience</li>
                  <li>Detect and prevent fraud or security breaches</li>
                  <li>Comply with legal obligations and enforce our Terms</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">3. Information Sharing and Disclosure</h3>
                <p className="mb-3">
                  <strong>We do not sell your personal information.</strong> We may share information in the following circumstances:
                </p>
                <p className="mb-3">
                  <strong>Service Providers:</strong> We share data with trusted third-party service providers who assist in 
                  operating our Service, including payment processors (Stripe), cloud hosting providers, and analytics services.
                </p>
                <p className="mb-3">
                  <strong>Marketplace APIs:</strong> We share necessary data with marketplace platforms (Amazon, eBay, Shopify) 
                  to enable synchronization features as authorized by you.
                </p>
                <p className="mb-3">
                  <strong>Legal Requirements:</strong> We may disclose information if required by law, court order, or 
                  government request, or to protect our rights and safety.
                </p>
                <p>
                  <strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, 
                  user information may be transferred as part of the transaction.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">4. Data Security</h3>
                <p className="mb-3">
                  We implement industry-standard security measures to protect your information:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Encryption in transit and at rest using AES-256 standards</li>
                  <li>JWT-based authentication with secure token management</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>Access controls and role-based permissions</li>
                  <li>Secure data centers with 24/7 monitoring</li>
                  <li>Regular backups and disaster recovery procedures</li>
                </ul>
                <p className="mt-3">
                  While we strive to protect your information, no method of transmission over the internet 
                  or electronic storage is 100% secure.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">5. Data Retention</h3>
                <p className="mb-3">
                  We retain your information for as long as necessary to provide the Service and fulfill 
                  the purposes outlined in this Privacy Policy.
                </p>
                <p className="mb-3">
                  <strong>Account Data:</strong> Retained while your account is active and for a reasonable 
                  period after account closure for legal and business purposes.
                </p>
                <p className="mb-3">
                  <strong>Business Data:</strong> Retained according to your subscription terms and data 
                  retention preferences, with options for immediate deletion upon request.
                </p>
                <p>
                  <strong>Legal Requirements:</strong> Some data may be retained longer to comply with 
                  legal obligations, resolve disputes, or enforce agreements.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">6. Your Rights and Choices</h3>
                <p className="mb-3">
                  <strong>Access and Portability:</strong> You can access, download, and export your data 
                  through our API or data export features.
                </p>
                <p className="mb-3">
                  <strong>Correction and Updates:</strong> You can update your account information and 
                  business data through the Service interface.
                </p>
                <p className="mb-3">
                  <strong>Deletion:</strong> You can request deletion of your account and associated data, 
                  subject to legal retention requirements.
                </p>
                <p className="mb-3">
                  <strong>Communication Preferences:</strong> You can opt out of non-essential communications 
                  while maintaining service-related notifications.
                </p>
                <p>
                  <strong>Data Processing Objection:</strong> You can object to certain data processing 
                  activities, though this may limit Service functionality.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">7. International Data Transfers</h3>
                <p className="mb-3">
                  Your information may be transferred to and processed in countries other than your own. 
                  We ensure appropriate safeguards are in place for international transfers.
                </p>
                <p>
                  For users in the European Economic Area (EEA), we comply with GDPR requirements and 
                  use approved transfer mechanisms such as Standard Contractual Clauses.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">8. Cookies and Tracking Technologies</h3>
                <p className="mb-3">
                  We use cookies and similar technologies to:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Maintain user sessions and authentication</li>
                  <li>Remember user preferences and settings</li>
                  <li>Analyze Service usage and performance</li>
                  <li>Provide personalized user experience</li>
                </ul>
                <p className="mt-3">
                  You can control cookie settings through your browser, though disabling cookies may 
                  affect Service functionality.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">9. Children's Privacy</h3>
                <p>
                  Our Service is not intended for children under 13 years of age. We do not knowingly 
                  collect personal information from children under 13. If we become aware of such collection, 
                  we will take steps to delete the information promptly.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">10. California Privacy Rights</h3>
                <p className="mb-3">
                  California residents have additional rights under the California Consumer Privacy Act (CCPA):
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Right to know what personal information is collected and how it's used</li>
                  <li>Right to delete personal information</li>
                  <li>Right to opt-out of the sale of personal information (we do not sell data)</li>
                  <li>Right to non-discrimination for exercising privacy rights</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">11. Changes to This Privacy Policy</h3>
                <p className="mb-3">
                  We may update this Privacy Policy periodically to reflect changes in our practices or 
                  applicable laws. We will notify you of material changes via email or Service notification.
                </p>
                <p>
                  Your continued use of the Service after changes become effective constitutes acceptance 
                  of the updated Privacy Policy.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">12. Contact Us</h3>
                <p className="mb-3">
                  If you have questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Bird Song SyncMaster Suite - Privacy Officer</strong></p>
                  <p>Email: privacy@birdsong.com</p>
                  <p>Support: support@birdsong.com</p>
                  <p>Phone: 1-800-BIRDSONG</p>
                  <p>Address: [Your Business Address]</p>
                </div>
              </section>

              <section className="border-t pt-4">
                <p className="text-xs text-gray-500">
                  This Privacy Policy is designed to help you understand how we collect, use, and protect 
                  your information when using the Bird Song SyncMaster Suite.
                </p>
              </section>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrivacyPolicy;
