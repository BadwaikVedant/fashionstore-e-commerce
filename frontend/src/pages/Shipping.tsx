import { Card, CardContent } from '@/components/ui/card';
import { Truck, Clock, MapPin, Package, IndianRupee, Shield } from 'lucide-react';

export function Shipping() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Shipping Policy</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Fast, reliable, and secure shipping across India and beyond.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Shipping Overview */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Shipping Overview</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <Truck className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
                <p className="text-gray-600">
                  Standard delivery in 3-5 business days. Express delivery available for major cities.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <IndianRupee className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Free Shipping</h3>
                <p className="text-gray-600">
                  Enjoy free standard shipping on all orders above ₹999 across India.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Secure Packaging</h3>
                <p className="text-gray-600">
                  All items are carefully packaged to ensure they reach you in perfect condition.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Shipping Methods */}
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Shipping Methods & Delivery Times</h2>
              
              <div className="space-y-6">
                <div className="border rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Package className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-xl font-semibold">Standard Shipping</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-700 mb-2"><strong>Delivery Time:</strong> 3-5 business days</p>
                      <p className="text-gray-700 mb-2"><strong>Cost:</strong> ₹99 (Free on orders ₹999+)</p>
                      <p className="text-gray-700"><strong>Coverage:</strong> All over India</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Our most popular shipping option. Reliable delivery through trusted courier partners 
                        with tracking available throughout the journey.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Clock className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-xl font-semibold">Express Shipping</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-700 mb-2"><strong>Delivery Time:</strong> 1-2 business days</p>
                      <p className="text-gray-700 mb-2"><strong>Cost:</strong> ₹199</p>
                      <p className="text-gray-700"><strong>Coverage:</strong> Major cities only</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Need it fast? Express shipping is available for Mumbai, Delhi, Bangalore, Chennai, 
                        Hyderabad, Pune, and Kolkata.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-xl font-semibold">Same Day Delivery</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-700 mb-2"><strong>Delivery Time:</strong> Same day (order by 2 PM)</p>
                      <p className="text-gray-700 mb-2"><strong>Cost:</strong> ₹299</p>
                      <p className="text-gray-700"><strong>Coverage:</strong> Mumbai & Delhi NCR only</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Ultra-fast delivery for urgent orders. Available in select areas of Mumbai and Delhi NCR. 
                        Order before 2 PM for same-day delivery.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Processing Time */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Order Processing Time</h2>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  All orders are processed within 1-2 business days (Monday to Friday, excluding holidays). 
                  Orders placed on weekends will be processed on the next business day.
                </p>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-800 mb-2">Processing Timeline:</h3>
                  <ul className="list-disc list-inside space-y-1 text-blue-700 text-sm">
                    <li><strong>Order Confirmation:</strong> Immediate email confirmation</li>
                    <li><strong>Payment Verification:</strong> Within 2 hours</li>
                    <li><strong>Packaging:</strong> 1-2 business days</li>
                    <li><strong>Dispatch:</strong> Tracking number sent via email/SMS</li>
                  </ul>
                </div>

                <p className="text-gray-700">
                  <strong>Note:</strong> Custom or personalized items may require additional processing time of 3-5 business days.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Charges */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Shipping Charges</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-3 text-left">Order Value</th>
                      <th className="border border-gray-300 px-4 py-3 text-left">Standard Shipping</th>
                      <th className="border border-gray-300 px-4 py-3 text-left">Express Shipping</th>
                      <th className="border border-gray-300 px-4 py-3 text-left">Same Day</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Below ₹999</td>
                      <td className="border border-gray-300 px-4 py-3">₹99</td>
                      <td className="border border-gray-300 px-4 py-3">₹199</td>
                      <td className="border border-gray-300 px-4 py-3">₹299</td>
                    </tr>
                    <tr className="bg-green-50">
                      <td className="border border-gray-300 px-4 py-3">₹999 - ₹2,999</td>
                      <td className="border border-gray-300 px-4 py-3 text-green-600 font-semibold">FREE</td>
                      <td className="border border-gray-300 px-4 py-3">₹199</td>
                      <td className="border border-gray-300 px-4 py-3">₹299</td>
                    </tr>
                    <tr className="bg-green-50">
                      <td className="border border-gray-300 px-4 py-3">Above ₹2,999</td>
                      <td className="border border-gray-300 px-4 py-3 text-green-600 font-semibold">FREE</td>
                      <td className="border border-gray-300 px-4 py-3 text-green-600 font-semibold">FREE</td>
                      <td className="border border-gray-300 px-4 py-3">₹199</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 space-y-3">
                <p className="text-sm text-gray-600">
                  <strong>Special Offers:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  <li>Free express shipping on orders above ₹2,999</li>
                  <li>Premium members get free express shipping on all orders</li>
                  <li>Bulk orders (5+ items) qualify for free express shipping</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Areas */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Delivery Coverage</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-green-600">✓ Standard Delivery Available</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• All major cities and towns in India</li>
                    <li>• Rural areas with PIN code coverage</li>
                    <li>• Union Territories</li>
                    <li>• Hill stations (additional 1-2 days)</li>
                    <li>• Island territories (additional charges apply)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4 text-blue-600">⚡ Express Delivery Cities</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Mumbai & Mumbai Metropolitan Region</li>
                    <li>• Delhi NCR (Delhi, Gurgaon, Noida, Faridabad)</li>
                    <li>• Bangalore & Bangalore Urban</li>
                    <li>• Chennai & Chennai Metropolitan</li>
                    <li>• Hyderabad & Secunderabad</li>
                    <li>• Pune & Pimpri-Chinchwad</li>
                    <li>• Kolkata & Howrah</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800 text-sm">
                  <strong>Note:</strong> Delivery to remote areas, islands, or areas with restricted access may take additional time 
                  and incur extra charges. We'll notify you of any additional costs before processing your order.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* International Shipping */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">International Shipping</h2>
              
              <div className="space-y-6">
                <p className="text-gray-700">
                  We currently offer international shipping to select countries. International orders are subject to customs 
                  duties and taxes imposed by the destination country.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Available Countries</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• United States</li>
                      <li>• United Kingdom</li>
                      <li>• Canada</li>
                      <li>• Australia</li>
                      <li>• UAE</li>
                      <li>• Singapore</li>
                      <li>• Germany</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">International Rates</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Delivery Time: 7-14 business days</li>
                      <li>• Shipping Cost: ₹1,999 - ₹3,999</li>
                      <li>• Free shipping on orders above ₹9,999</li>
                      <li>• Tracking included</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 text-sm">
                    <strong>Important:</strong> International customers are responsible for any customs duties, taxes, 
                    or fees imposed by their country. These charges are not included in our shipping costs and 
                    must be paid directly to customs authorities.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tracking & Support */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Order Tracking & Support</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Track Your Order</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Receive tracking number via email and SMS once shipped</li>
                    <li>Track on our website or courier partner's website</li>
                    <li>Real-time updates on delivery status</li>
                    <li>Estimated delivery date and time slot</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Delivery Issues</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Contact us immediately if package is damaged or missing items</li>
                    <li>Report delivery issues within 48 hours</li>
                    <li>We'll investigate and resolve issues promptly</li>
                    <li>Replacement or refund available for damaged/lost items</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Need Help?</h3>
                  <p className="text-gray-700 text-sm mb-3">
                    Our customer support team is here to help with any shipping questions or concerns.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a 
                      href="/contact" 
                      className="bg-purple-600 text-white px-4 py-2 rounded text-center text-sm font-medium hover:bg-purple-700 transition-colors"
                    >
                      Contact Support
                    </a>
                    <a 
                      href="mailto:shipping@fashionstore.com" 
                      className="border border-purple-600 text-purple-600 px-4 py-2 rounded text-center text-sm font-medium hover:bg-purple-50 transition-colors"
                    >
                      Email Shipping Team
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
