import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  // Orders & Payment
  {
    id: 1,
    question: "How do I place an order?",
    answer: "Simply browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or log in, then provide shipping details and payment information.",
    category: "Orders & Payment"
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, UPI, net banking, and cash on delivery for eligible orders.",
    category: "Orders & Payment"
  },
  {
    id: 3,
    question: "Can I modify or cancel my order?",
    answer: "You can modify or cancel your order within 1 hour of placing it. After that, please contact our customer service team for assistance.",
    category: "Orders & Payment"
  },
  {
    id: 4,
    question: "Is it safe to use my credit card on your website?",
    answer: "Yes, absolutely! We use industry-standard SSL encryption to protect your payment information. Your card details are processed securely through our payment partners.",
    category: "Orders & Payment"
  },

  // Shipping & Delivery
  {
    id: 5,
    question: "How long does shipping take?",
    answer: "Standard shipping takes 3-5 business days within India. Express shipping (1-2 days) is available for major cities. International shipping takes 7-14 business days.",
    category: "Shipping & Delivery"
  },
  {
    id: 6,
    question: "Do you offer free shipping?",
    answer: "Yes! We offer free standard shipping on orders above ₹999. For orders below this amount, shipping charges of ₹99 apply.",
    category: "Shipping & Delivery"
  },
  {
    id: 7,
    question: "Can I track my order?",
    answer: "Yes, once your order is shipped, you'll receive a tracking number via email and SMS. You can track your package on our website or the courier's website.",
    category: "Shipping & Delivery"
  },
  {
    id: 8,
    question: "What if I'm not available for delivery?",
    answer: "Our delivery partners will attempt delivery 3 times. If unsuccessful, the package will be held at the local facility for 7 days before being returned to us.",
    category: "Shipping & Delivery"
  },

  // Returns & Exchanges
  {
    id: 9,
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for most items. Products must be unused, in original packaging, and with tags attached. Some items like undergarments and cosmetics are non-returnable.",
    category: "Returns & Exchanges"
  },
  {
    id: 10,
    question: "How do I return an item?",
    answer: "Log into your account, go to 'My Orders', select the item you want to return, and follow the return process. We'll arrange a pickup or provide a return shipping label.",
    category: "Returns & Exchanges"
  },
  {
    id: 11,
    question: "When will I get my refund?",
    answer: "Refunds are processed within 5-7 business days after we receive and inspect the returned item. The amount will be credited to your original payment method.",
    category: "Returns & Exchanges"
  },
  {
    id: 12,
    question: "Can I exchange an item for a different size or color?",
    answer: "Yes, exchanges are available for size and color variations of the same product, subject to availability. The exchange process is similar to returns.",
    category: "Returns & Exchanges"
  },

  // Products & Sizing
  {
    id: 13,
    question: "How do I find the right size?",
    answer: "Each product page has a detailed size chart. Measure yourself according to our sizing guide and compare with the chart. When in doubt, contact our customer service for personalized advice.",
    category: "Products & Sizing"
  },
  {
    id: 14,
    question: "Are the colors accurate in photos?",
    answer: "We strive to show accurate colors, but slight variations may occur due to different screen settings. If you're not satisfied with the color, you can return the item within our return policy.",
    category: "Products & Sizing"
  },
  {
    id: 15,
    question: "Do you restock sold-out items?",
    answer: "Popular items are usually restocked, but we can't guarantee availability. Sign up for restock notifications on the product page to be notified when items are back in stock.",
    category: "Products & Sizing"
  },

  // Account & General
  {
    id: 16,
    question: "Do I need to create an account to shop?",
    answer: "While you can browse without an account, you'll need to create one to place orders, track shipments, and access exclusive member benefits.",
    category: "Account & General"
  },
  {
    id: 17,
    question: "How do I reset my password?",
    answer: "Click 'Forgot Password' on the login page, enter your email address, and we'll send you a password reset link. Follow the instructions in the email to create a new password.",
    category: "Account & General"
  },
  {
    id: 18,
    question: "Do you have a loyalty program?",
    answer: "Yes! Our FashionStore Rewards program gives you points for every purchase, which can be redeemed for discounts on future orders. Members also get early access to sales.",
    category: "Account & General"
  }
];

const categories = ["All", "Orders & Payment", "Shipping & Delivery", "Returns & Exchanges", "Products & Sizing", "Account & General"];

export function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQs = faqData.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Find answers to common questions about shopping, shipping, returns, and more.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-600">No FAQs found matching your search criteria.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                              {item.category}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {item.question}
                          </h3>
                        </div>
                        {openItems.includes(item.id) ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                    </button>
                    
                    {openItems.includes(item.id) && (
                      <div className="px-6 pb-6">
                        <div className="border-t pt-4">
                          <p className="text-gray-700 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
              <p className="text-lg mb-6">
                Can't find what you're looking for? Our customer support team is here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="bg-white text-purple-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  Contact Support
                </a>
                <a
                  href="mailto:support@fashionstore.com"
                  className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
                >
                  Email Us
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
