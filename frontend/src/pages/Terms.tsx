import { Card, CardContent } from '@/components/ui/card';
import { FileText, Scale, Shield, AlertTriangle } from 'lucide-react';

export function Terms() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Terms & Conditions</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Please read these terms carefully before using our services.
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
                These Terms and Conditions ("Terms") govern your use of the FashionStore website and services. By accessing or using our services, you agree to be bound by these Terms.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Points */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Key Points</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <FileText className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Agreement</h3>
                <p className="text-sm text-gray-600">By using our services, you agree to these terms.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Scale className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Fair Use</h3>
                <p className="text-sm text-gray-600">Use our services responsibly and lawfully.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Protection</h3>
                <p className="text-sm text-gray-600">We protect both customer and business interests.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <AlertTriangle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Limitations</h3>
                <p className="text-sm text-gray-600">Understand your rights and our limitations.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Terms Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Acceptance of Terms */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">1. Acceptance of Terms</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  By accessing and using the FashionStore website ("Service"), you accept and agree to be bound by the terms and provision of this agreement.
                </p>

                <p className="text-gray-700">
                  If you do not agree to abide by the above, please do not use this service. We reserve the right to change these terms at any time without prior notice.
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>You must be at least 18 years old to use our services</li>
                  <li>You must provide accurate and complete information</li>
                  <li>You are responsible for maintaining account security</li>
                  <li>You agree to use our services lawfully and responsibly</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Use License */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">2. Use License</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  Permission is granted to temporarily download one copy of the materials on FashionStore's website for personal, non-commercial transitory viewing only.
                </p>

                <div>
                  <h3 className="text-lg font-semibold mb-3">This license shall automatically terminate if you violate any of these restrictions:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for commercial purposes or public display</li>
                    <li>Attempt to reverse engineer any software on our website</li>
                    <li>Remove any copyright or proprietary notations</li>
                  </ul>
                </div>

                <p className="text-gray-700">
                  This license terminates upon termination of your account or if you violate any of these restrictions.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Account Terms */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">3. Account Terms</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Account Registration</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>You must provide accurate, current, and complete information</li>
                    <li>You must maintain and update your information</li>
                    <li>You are responsible for all activities under your account</li>
                    <li>You must notify us immediately of any unauthorized use</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Account Security</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Choose a strong, unique password</li>
                    <li>Do not share your account credentials</li>
                    <li>Log out from shared or public computers</li>
                    <li>Report suspicious activity immediately</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Account Termination</h3>
                  <p className="text-gray-700">
                    We reserve the right to terminate accounts that violate these terms, engage in fraudulent activity, or pose a risk to our platform or other users.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Orders and Payments */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">4. Orders and Payments</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Order Acceptance</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>All orders are subject to acceptance and availability</li>
                    <li>We reserve the right to refuse or cancel orders</li>
                    <li>Prices are subject to change without notice</li>
                    <li>We may limit quantities on certain products</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Payment Terms</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Payment is due at the time of order placement</li>
                    <li>We accept major credit cards, debit cards, and other specified methods</li>
                    <li>All prices are in Indian Rupees (INR) unless otherwise stated</li>
                    <li>You authorize us to charge your payment method for all purchases</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Pricing and Taxes</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>All prices include applicable taxes unless otherwise stated</li>
                    <li>Shipping charges are additional and calculated at checkout</li>
                    <li>We reserve the right to correct pricing errors</li>
                    <li>Promotional prices are valid for limited time periods</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping and Delivery */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">5. Shipping and Delivery</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Delivery Terms</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Delivery times are estimates and not guaranteed</li>
                    <li>Risk of loss passes to you upon delivery</li>
                    <li>You must provide accurate delivery information</li>
                    <li>Additional charges may apply for remote locations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Delivery Issues</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Report missing or damaged items within 48 hours</li>
                    <li>We are not responsible for delays due to weather or other factors beyond our control</li>
                    <li>Failed delivery attempts may result in return to sender</li>
                    <li>Additional delivery charges may apply for redelivery</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Returns and Refunds */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">6. Returns and Refunds</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Return Policy</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Returns must be initiated within 30 days of delivery</li>
                    <li>Items must be unused and in original packaging</li>
                    <li>Some items are non-returnable (undergarments, cosmetics, etc.)</li>
                    <li>Return shipping costs may apply</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Refund Process</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Refunds are processed within 5-7 business days after return receipt</li>
                    <li>Refunds are issued to the original payment method</li>
                    <li>Shipping charges are non-refundable unless item is defective</li>
                    <li>We reserve the right to inspect returned items</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Prohibited Uses */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">7. Prohibited Uses</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">You may not use our service:</p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                  <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                  <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                  <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                  <li>To submit false or misleading information</li>
                  <li>To upload or transmit viruses or any other type of malicious code</li>
                  <li>To collect or track the personal information of others</li>
                  <li>To spam, phish, pharm, pretext, spider, crawl, or scrape</li>
                  <li>For any obscene or immoral purpose</li>
                  <li>To interfere with or circumvent the security features of the service</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">8. Disclaimer</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, this Company:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Excludes all representations and warranties relating to this website and its contents</li>
                  <li>Excludes all liability for damages arising out of or in connection with your use of this website</li>
                  <li>Does not guarantee the accuracy, completeness, or timeliness of information</li>
                  <li>Makes no warranties about the availability or functionality of the service</li>
                </ul>

                <p className="text-gray-700">
                  Nothing in these terms shall exclude or limit our liability for death or personal injury caused by negligence, fraud, or any other liability that cannot be excluded by law.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">9. Governing Law</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
                </p>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Dispute Resolution</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>We encourage resolving disputes through direct communication</li>
                    <li>Formal disputes will be subject to binding arbitration</li>
                    <li>Arbitration will be conducted in Mumbai, Maharashtra</li>
                    <li>The arbitration will be conducted in English</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">10. Contact Information</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  If you have any questions about these Terms and Conditions, please contact us:
                </p>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold mb-2">FashionStore Legal Team</p>
                  <p className="text-gray-700">Email: <a href="mailto:legal@fashionstore.com" className="text-purple-600 hover:underline">legal@fashionstore.com</a></p>
                  <p className="text-gray-700">Phone: +91 98765 43210</p>
                  <p className="text-gray-700">Address: 123 Fashion Street, Mumbai, Maharashtra 400001, India</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
