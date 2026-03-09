import { Card, CardContent } from '@/components/ui/card';
import { RotateCcw, Clock, CheckCircle, XCircle, Package, CreditCard } from 'lucide-react';

export function Returns() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Return Policy</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Easy returns and exchanges. Your satisfaction is our priority.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Return Overview */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Return Overview</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <Clock className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">30-Day Returns</h3>
                <p className="text-gray-600">
                  Return most items within 30 days of delivery for a full refund or exchange.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <RotateCcw className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Easy Process</h3>
                <p className="text-gray-600">
                  Simple online return process. We'll arrange pickup or provide return labels.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <CreditCard className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Quick Refunds</h3>
                <p className="text-gray-600">
                  Refunds processed within 5-7 business days after we receive your return.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Return Policy Details */}
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Return Eligibility */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Return Eligibility</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    <h3 className="text-lg font-semibold text-green-600">Returnable Items</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Clothing and accessories in original condition</li>
                    <li>• Items with original tags and packaging</li>
                    <li>• Unused footwear in original box</li>
                    <li>• Bags and wallets (unused)</li>
                    <li>• Jewelry and watches</li>
                    <li>• Home decor items</li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center mb-4">
                    <XCircle className="w-6 h-6 text-red-600 mr-3" />
                    <h3 className="text-lg font-semibold text-red-600">Non-Returnable Items</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Undergarments and intimate wear</li>
                    <li>• Cosmetics and personal care items</li>
                    <li>• Customized or personalized items</li>
                    <li>• Items damaged by misuse</li>
                    <li>• Sale items marked "Final Sale"</li>
                    <li>• Gift cards and vouchers</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-sm">
                  <strong>Important:</strong> All returned items must be in their original condition with tags attached, 
                  unworn, unwashed, and in original packaging. Items that don't meet these criteria may be rejected.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Return Process */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">How to Return Items</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h3 className="font-semibold mb-2">Initiate Return</h3>
                    <p className="text-gray-700">
                      Log into your account, go to "My Orders", select the item you want to return, 
                      and click "Return Item". Choose your reason for return.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h3 className="font-semibold mb-2">Package Your Item</h3>
                    <p className="text-gray-700">
                      Pack the item securely in its original packaging with all tags attached. 
                      Include the return slip (printed from your account).
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h3 className="font-semibold mb-2">Schedule Pickup</h3>
                    <p className="text-gray-700">
                      We'll arrange a free pickup from your address, or you can drop it off at our 
                      partner locations. You'll receive pickup details via email/SMS.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">4</div>
                  <div>
                    <h3 className="font-semibold mb-2">Quality Check</h3>
                    <p className="text-gray-700">
                      Once we receive your return, our team will inspect the item to ensure it meets 
                      our return criteria. This usually takes 1-2 business days.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">5</div>
                  <div>
                    <h3 className="font-semibold mb-2">Refund Processing</h3>
                    <p className="text-gray-700">
                      After approval, your refund will be processed within 5-7 business days to your 
                      original payment method. You'll receive confirmation via email.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Exchange Policy */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Exchange Policy</h2>
              
              <div className="space-y-6">
                <p className="text-gray-700">
                  We offer exchanges for size and color variations of the same product, subject to availability.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Size Exchange</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Same product, different size</li>
                      <li>Subject to stock availability</li>
                      <li>No additional charges if same price</li>
                      <li>Price difference applies for different variants</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Color Exchange</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Same product, different color</li>
                      <li>Must be available in desired color</li>
                      <li>Same price category only</li>
                      <li>Original item must be in perfect condition</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-800 mb-2">Exchange Benefits:</h3>
                  <ul className="list-disc list-inside space-y-1 text-green-700 text-sm">
                    <li>Faster processing than return + new order</li>
                    <li>No additional shipping charges</li>
                    <li>Priority processing for exchanges</li>
                    <li>Same return policy applies to exchanged items</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Refund Information */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Refund Information</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Refund Timeline</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="border border-gray-300 px-4 py-3 text-left">Payment Method</th>
                          <th className="border border-gray-300 px-4 py-3 text-left">Refund Timeline</th>
                          <th className="border border-gray-300 px-4 py-3 text-left">Processing Fee</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Credit/Debit Card</td>
                          <td className="border border-gray-300 px-4 py-3">5-7 business days</td>
                          <td className="border border-gray-300 px-4 py-3">None</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">UPI/Net Banking</td>
                          <td className="border border-gray-300 px-4 py-3">3-5 business days</td>
                          <td className="border border-gray-300 px-4 py-3">None</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Wallet/Gift Card</td>
                          <td className="border border-gray-300 px-4 py-3">1-2 business days</td>
                          <td className="border border-gray-300 px-4 py-3">None</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Cash on Delivery</td>
                          <td className="border border-gray-300 px-4 py-3">7-10 business days</td>
                          <td className="border border-gray-300 px-4 py-3">₹25 processing fee</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Refund Components</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Product Cost:</strong> Full refund of item price</li>
                    <li><strong>Shipping Charges:</strong> Refunded only if item is defective/wrong</li>
                    <li><strong>Gift Wrapping:</strong> Non-refundable</li>
                    <li><strong>Convenience Fee:</strong> Non-refundable</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 text-sm">
                    <strong>Note:</strong> Refund amounts may vary slightly due to currency conversion rates 
                    for international payments. Bank charges, if any, will be deducted from the refund amount.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Damaged/Defective Items */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Damaged or Defective Items</h2>
              
              <div className="space-y-6">
                <p className="text-gray-700">
                  If you receive a damaged or defective item, we'll make it right immediately.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">What to Do</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Contact us within 48 hours of delivery</li>
                      <li>Provide photos of the damaged item</li>
                      <li>Keep all original packaging</li>
                      <li>Don't use or wash the item</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Our Response</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Immediate replacement or full refund</li>
                      <li>Free return pickup arranged</li>
                      <li>Priority processing (24-48 hours)</li>
                      <li>Shipping charges fully refunded</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-semibold text-red-800 mb-2">Quality Guarantee:</h3>
                  <p className="text-red-700 text-sm">
                    We stand behind the quality of our products. If you're not satisfied with the quality 
                    of any item, we'll provide a full refund or replacement, no questions asked.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Tracking */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Track Your Return</h2>
              
              <div className="space-y-6">
                <p className="text-gray-700">
                  Stay updated on your return status through multiple channels:
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Package className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Online Tracking</h3>
                    <p className="text-sm text-gray-600">
                      Check return status in your account under "My Returns"
                    </p>
                  </div>

                  <div className="text-center">
                    <CheckCircle className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Email Updates</h3>
                    <p className="text-sm text-gray-600">
                      Receive automatic emails at each stage of the return process
                    </p>
                  </div>

                  <div className="text-center">
                    <Clock className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">SMS Alerts</h3>
                    <p className="text-sm text-gray-600">
                      Get instant SMS notifications for pickup and refund updates
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Return Status Meanings:</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li><strong>Return Initiated:</strong> Return request created</li>
                    <li><strong>Pickup Scheduled:</strong> Pickup arranged with courier</li>
                    <li><strong>In Transit:</strong> Item on its way to our warehouse</li>
                    <li><strong>Received:</strong> Item received at our facility</li>
                    <li><strong>Quality Check:</strong> Item being inspected</li>
                    <li><strong>Approved:</strong> Return approved, refund processing</li>
                    <li><strong>Refunded:</strong> Money credited to your account</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Need Help with Returns?</h2>
              
              <div className="space-y-6">
                <p className="text-gray-700">
                  Our customer support team is here to help with any return-related questions or issues.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Return Support</h3>
                    <p className="text-gray-700 text-sm mb-3">
                      Dedicated team for return and exchange queries
                    </p>
                    <p className="text-gray-700 text-sm">
                      <strong>Email:</strong> returns@fashionstore.com<br />
                      <strong>Phone:</strong> +91 98765 43210<br />
                      <strong>Hours:</strong> Mon-Sat, 9 AM - 6 PM
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Live Chat</h3>
                    <p className="text-gray-700 text-sm mb-3">
                      Get instant help with return questions
                    </p>
                    <p className="text-gray-700 text-sm">
                      Available on our website during business hours for immediate assistance with returns and exchanges.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href="/contact" 
                    className="bg-purple-600 text-white px-6 py-3 rounded text-center font-medium hover:bg-purple-700 transition-colors"
                  >
                    Contact Support
                  </a>
                  <a 
                    href="mailto:returns@fashionstore.com" 
                    className="border border-purple-600 text-purple-600 px-6 py-3 rounded text-center font-medium hover:bg-purple-50 transition-colors"
                  >
                    Email Returns Team
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
