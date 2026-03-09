import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Spring Fashion Trends 2025: What's Hot This Season",
    excerpt: "Discover the latest spring fashion trends that are taking the fashion world by storm. From vibrant colors to sustainable fabrics.",
    content: "Spring 2025 brings a fresh wave of fashion trends that blend sustainability with style...",
    author: "Priya Sharma",
    date: "2025-01-05",
    category: "Trends",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=250&fit=crop",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Sustainable Fashion: Building an Eco-Friendly Wardrobe",
    excerpt: "Learn how to create a sustainable wardrobe without compromising on style. Tips for ethical fashion choices.",
    content: "Sustainable fashion is more than just a trend—it's a movement towards responsible consumption...",
    author: "Rahul Kumar",
    date: "2025-01-03",
    category: "Sustainability",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=250&fit=crop",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "The Art of Layering: Master the Perfect Winter Look",
    excerpt: "Master the art of layering with our comprehensive guide. Stay warm and stylish throughout the winter season.",
    content: "Layering is an essential skill for creating versatile and stylish winter outfits...",
    author: "Anita Desai",
    date: "2024-12-28",
    category: "Style Tips",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=250&fit=crop",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "Color Psychology in Fashion: What Your Outfit Says About You",
    excerpt: "Explore how colors in fashion affect perception and mood. Learn to use color psychology to your advantage.",
    content: "Colors have a profound impact on how we feel and how others perceive us...",
    author: "Dr. Meera Patel",
    date: "2024-12-25",
    category: "Psychology",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=250&fit=crop",
    readTime: "8 min read"
  },
  {
    id: 5,
    title: "Accessorizing 101: Transform Any Outfit with the Right Accessories",
    excerpt: "Discover how the right accessories can completely transform your look. From statement jewelry to perfect bags.",
    content: "Accessories are the secret weapon of fashion-forward individuals...",
    author: "Kavya Singh",
    date: "2024-12-20",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=250&fit=crop",
    readTime: "4 min read"
  },
  {
    id: 6,
    title: "Fashion Week Highlights: Key Takeaways from Global Runways",
    excerpt: "Get the inside scoop on the latest fashion week highlights from Paris, Milan, New York, and Mumbai.",
    content: "Fashion weeks around the world have concluded, and the trends are clear...",
    author: "Fashion Team",
    date: "2024-12-15",
    category: "Fashion Week",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=250&fit=crop",
    readTime: "10 min read"
  }
];

const categories = ["All", "Trends", "Style Tips", "Sustainability", "Accessories", "Psychology", "Fashion Week"];

export function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Fashion Blog</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Stay updated with the latest fashion trends, style tips, and industry insights.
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
                placeholder="Search blog posts..."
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

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <div className="max-w-6xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-8">Featured Post</h2>
            <Card className="overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={filteredPosts[0].image} 
                    alt={filteredPosts[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <Badge variant="outline">{filteredPosts[0].category}</Badge>
                    <span className="text-sm text-gray-500">{filteredPosts[0].readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{filteredPosts[0].title}</h3>
                  <p className="text-gray-600 mb-6">{filteredPosts[0].excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <User className="w-4 h-4" />
                        {filteredPosts[0].author}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        {formatDate(filteredPosts[0].date)}
                      </div>
                    </div>
                    <button className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium">
                      Read More <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Blog Posts Grid */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Latest Posts</h2>
          
          {filteredPosts.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-600">No blog posts found matching your criteria.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.slice(1).map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-3">
                      <Badge variant="outline" className="text-xs">{post.category}</Badge>
                      <span className="text-xs text-gray-500">{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <User className="w-3 h-3" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {formatDate(post.date)}
                        </div>
                      </div>
                      <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                        Read More
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Newsletter Signup */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
              <p className="text-lg mb-6">
                Subscribe to our newsletter and never miss the latest fashion trends and style tips.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white text-gray-900"
                />
                <button className="bg-white text-purple-600 px-6 py-2 rounded font-medium hover:bg-gray-100 transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
