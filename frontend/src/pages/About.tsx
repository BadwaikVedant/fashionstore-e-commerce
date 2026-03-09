import { Card, CardContent } from '@/components/ui/card';
import { Users, Award, Truck, Shield } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About FashionStore</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Your trusted partner in fashion since 2020. We bring you the latest trends with uncompromising quality and style.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Our Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                Founded in 2020, FashionStore began as a small dream to make high-quality fashion accessible to everyone. 
                What started as a passion project has grown into a trusted brand serving thousands of customers across India.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                We believe that fashion is not just about clothing—it's about expressing your unique personality and feeling 
                confident in your own skin. That's why we carefully curate every piece in our collection.
              </p>
              <p className="text-lg text-gray-700">
                Today, we're proud to offer an extensive range of clothing, accessories, and footwear for men and women, 
                all at prices that won't break the bank.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=400&fit=crop" 
                alt="Fashion Store" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Award className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Quality First</h3>
                <p className="text-gray-600">
                  We source only the finest materials and work with trusted manufacturers to ensure every product meets our high standards.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Customer Focused</h3>
                <p className="text-gray-600">
                  Your satisfaction is our priority. We listen to feedback and continuously improve our products and services.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Truck className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
                <p className="text-gray-600">
                  Quick and reliable shipping across India. Most orders are delivered within 3-5 business days.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Secure Shopping</h3>
                <p className="text-gray-600">
                  Your data and payments are protected with industry-standard security measures and encryption.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" 
                  alt="Rahul Sharma" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">Rahul Sharma</h3>
                <p className="text-purple-600 mb-3">Founder & CEO</p>
                <p className="text-gray-600 text-sm">
                  Passionate about fashion and technology, Rahul founded FashionStore to bridge the gap between style and affordability.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face" 
                  alt="Priya Patel" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">Priya Patel</h3>
                <p className="text-purple-600 mb-3">Head of Design</p>
                <p className="text-gray-600 text-sm">
                  With 8+ years in fashion design, Priya curates our collections and ensures every piece reflects current trends.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" 
                  alt="Amit Kumar" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">Amit Kumar</h3>
                <p className="text-purple-600 mb-3">Customer Success Manager</p>
                <p className="text-gray-600 text-sm">
                  Amit ensures every customer has an exceptional experience from browsing to delivery and beyond.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50,000+</div>
              <div className="text-lg">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-lg">Products Sold</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg">Fashion Items</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-lg">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
