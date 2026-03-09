import { Card, CardContent } from '@/components/ui/card';
import { Shield, Eye, Lock, Users } from 'lucide-react';

export function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Last Updated */}
        <div className="max-w-4xl mx-auto mb-8">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-gray-600">
                <strong>Last Updated:</strong> January 1, 2025
              </p>
              <p className="text-sm text-gray-600 mt-2">
                This Privacy Policy describes how FashionStore ("we," "our," or "us") collects, uses, and protects your personal information when you use our website and services.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Principles */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Our Privacy Principles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Data Protection</h3>
                <p className="text-sm text-gray-600">We use industry-standard security measures to protect your data.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Eye className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Transparency</h3>
                <p className="text-sm text-gray-600">We're clear about what data we collect and how we use it.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Lock className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Your Control</h3>
                <p className="text-sm text-gray-600">You have control over your personal information and privacy settings.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No Selling</h3>
                <p className="text-sm text-gray-600">We never sell your personal information to third parties.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Privacy Policy Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Information We Collect */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">1. Information We Collect</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Name, email address, and phone number</li>
                    <li>Shipping and billing addresses</li>
                    <li>Payment information (processed securely by our payment partners)</li>
                    <li>Account credentials and preferences</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Automatically Collected Information</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>IP address and device information</li>
                    <li>Browser type and version</li>
                    <li>Pages visited and time spent on our website</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Information from Third Parties</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Social media login information (if you choose to use social login)</li>
                    <li>Payment verification from payment processors</li>
                    <li>Shipping updates from delivery partners</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">2. How We Use Your Information</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3">To Provide Our Services</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Process and fulfill your orders</li>
                    <li>Manage your account and preferences</li>
                    <li>Provide customer support</li>
                    <li>Send order confirmations and shipping updates</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">To Improve Our Services</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Analyze website usage and performance</li>
                    <li>Personalize your shopping experience</li>
                    <li>Develop new features and products</li>
                    <li>Conduct research and analytics</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Marketing Communications</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Send promotional emails and newsletters (with your consent)</li>
                    <li>Show personalized advertisements</li>
                    <li>Notify you about sales and special offers</li>
                    <li>Recommend products based on your interests</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Information Sharing */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">3. How We Share Your Information</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  We do not sell, rent, or trade your personal information to third parties. We may share your information only in the following circumstances:
                </p>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Service Providers</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Payment processors to handle transactions</li>
                    <li>Shipping companies to deliver your orders</li>
                    <li>Email service providers for communications</li>
                    <li>Analytics providers to improve our services</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Legal Requirements</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>To comply with applicable laws and regulations</li>
                    <li>To respond to legal requests and court orders</li>
                    <li>To protect our rights and prevent fraud</li>
                    <li>To ensure the safety of our users and the public</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">4. Data Security</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  We implement appropriate technical and organizational measures to protect your personal information:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>SSL encryption for all data transmission</li>
                  <li>Secure servers with regular security updates</li>
                  <li>Access controls and employee training</li>
                  <li>Regular security audits and monitoring</li>
                  <li>PCI DSS compliance for payment processing</li>
                </ul>

                <p className="text-gray-700">
                  While we strive to protect your information, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but are committed to protecting your data.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">5. Your Rights and Choices</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">You have the following rights regarding your personal information:</p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                  <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                  <li><strong>Portability:</strong> Request your data in a portable format</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                  <li><strong>Restrict Processing:</strong> Limit how we use your information</li>
                </ul>

                <p className="text-gray-700">
                  To exercise these rights, please contact us at <a href="mailto:privacy@fashionstore.com" className="text-purple-600 hover:underline">privacy@fashionstore.com</a> or through your account settings.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">6. Cookies and Tracking</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  We use cookies and similar technologies to enhance your browsing experience:
                </p>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Types of Cookies We Use</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                    <li><strong>Performance Cookies:</strong> Help us analyze website usage</li>
                    <li><strong>Functional Cookies:</strong> Remember your preferences</li>
                    <li><strong>Marketing Cookies:</strong> Show relevant advertisements</li>
                  </ul>
                </div>

                <p className="text-gray-700">
                  You can control cookies through your browser settings. Note that disabling certain cookies may affect website functionality.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">7. Contact Us</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold mb-2">FashionStore Privacy Team</p>
                  <p className="text-gray-700">Email: <a href="mailto:privacy@fashionstore.com" className="text-purple-600 hover:underline">privacy@fashionstore.com</a></p>
                  <p className="text-gray-700">Phone: +91 98765 43210</p>
                  <p className="text-gray-700">Address: 123 Fashion Street, Mumbai, Maharashtra 400001, India</p>
                </div>

                <p className="text-gray-700">
                  We will respond to your inquiry within 30 days of receipt.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Updates */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">8. Policy Updates</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. When we make significant changes, we will:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Post the updated policy on our website</li>
                  <li>Update the "Last Updated" date</li>
                  <li>Notify you via email for material changes</li>
                  <li>Provide a summary of key changes</li>
                </ul>

                <p className="text-gray-700">
                  Your continued use of our services after policy updates constitutes acceptance of the revised policy.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
