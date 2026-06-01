import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, TrendingUp, Star, Truck, Shield, HeadphonesIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ProductImage } from '@/components/ProductImage';
import { Fashion3DModel } from '@/components/Fashion3DModel';

export function Home() {
  const [gradientIndex, setGradientIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  
  const vibrantGradients = [
    'from-purple-600 via-pink-500 to-red-500',
    'from-blue-600 via-cyan-500 to-teal-500',
    'from-green-600 via-emerald-500 to-lime-500',
    'from-orange-600 via-amber-500 to-yellow-500',
    'from-indigo-600 via-purple-500 to-pink-500',
    'from-rose-600 via-fuchsia-500 to-purple-500',
    'from-sky-600 via-blue-500 to-indigo-500',
    'from-emerald-600 via-green-500 to-teal-500',
    'from-pink-600 via-rose-500 to-red-600',
    'from-amber-600 via-orange-500 to-yellow-600',
    'from-teal-600 via-cyan-500 to-blue-600',
  ];

  const categoryGradients = [
    'from-violet-600 via-purple-500 to-indigo-600',
    'from-pink-600 via-rose-500 to-red-600',
    'from-amber-600 via-orange-500 to-yellow-600',
    'from-teal-600 via-cyan-500 to-blue-600',
  ];

  const categoryImages = [
    {
      imageUrl: 'men-collection-1.jpg',
      alt: 'Men Fashion',
      title: 'Men Collection'
    },
    {
      imageUrl: 'women-collection-1.jpg', 
      alt: 'Women Fashion',
      title: 'Women Collection'
    },
    {
      imageUrl: 'kids-collection-1.jpg',
      alt: 'Kids Fashion', 
      title: 'Kids Collection'
    },
    {
      imageUrl: 'accessories-collection-1.jpg',
      alt: 'Accessories',
      title: 'Accessories Collection'
    }
  ];

  useEffect(() => {
    const gradientInterval = setInterval(() => {
      setGradientIndex((prev) => (prev + 1) % vibrantGradients.length);
    }, 5000);

    const imageInterval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % categoryImages.length);
    }, 3000);

    return () => {
      clearInterval(gradientInterval);
      clearInterval(imageInterval);
    };
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className={`relative h-[600px] bg-gradient-to-br ${vibrantGradients[gradientIndex]} text-white transition-all duration-1000 ease-in-out`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="flex-1 max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Discover Your Style
            </h1>
            <p className="text-xl mb-8 animate-fade-in-up animation-delay-200">
              Shop the latest trends in fashion. Quality products at unbeatable prices.
            </p>
            <div className="flex space-x-4 animate-fade-in-up animation-delay-400">
              <Link to="/products">
                <Button size="lg" variant="secondary" className="bg-white/90 hover:bg-white text-purple-600 backdrop-blur-sm">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/products?featured=true">
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-purple-600 backdrop-blur-sm">
                  View Sale
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Image Carousel on Right Side */}
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-lg h-[450px]">
              {categoryImages.map((category, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                    index === imageIndex 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-95'
                  }`}
                >
                  <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                    <ProductImage
                      imageUrl={category.imageUrl}
                      alt={category.alt}
                      className="w-full h-full object-cover object-top scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                      <Link to={`/products?category=${category.alt.toLowerCase().split(' ')[0]}`}>
                        <Button size="sm" className="bg-white/90 hover:bg-white text-gray-900 backdrop-blur-sm">
                          Explore Collection
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Image Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {categoryImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === imageIndex 
                        ? 'bg-white w-8' 
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Model Showcase */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Interactive 3D
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience Fashion in 3D
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Explore our signature shopping bag rendered in real time. Drag to
                spin it around, or just watch it rotate. A taste of the immersive,
                next-generation shopping experience we are building.
              </p>
              <Link to="/products">
                <Button size="lg">
                  Start Shopping <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <Fashion3DModel className="w-full h-[420px] rounded-2xl overflow-hidden shadow-2xl border" />
              <p className="text-center text-sm text-muted-foreground mt-3">
                Drag the model to rotate it
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card>
              <CardContent className="flex flex-col items-center text-center p-6">
                <Truck className="h-12 w-12 mb-4 text-primary" />
                <h3 className="font-bold mb-2">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders over ₹999</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center text-center p-6">
                <Shield className="h-12 w-12 mb-4 text-primary" />
                <h3 className="font-bold mb-2">Secure Payment</h3>
                <p className="text-sm text-muted-foreground">100% secure transactions</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center text-center p-6">
                <HeadphonesIcon className="h-12 w-12 mb-4 text-primary" />
                <h3 className="font-bold mb-2">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">Dedicated customer service</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center text-center p-6">
                <Star className="h-12 w-12 mb-4 text-primary" />
                <h3 className="font-bold mb-2">Quality Products</h3>
                <p className="text-sm text-muted-foreground">Premium quality guaranteed</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { 
                name: 'Men', 
                icon: '👔',
                gradient: categoryGradients[0],
                link: '/products?category=men',
                description: 'Premium menswear collection'
              },
              { 
                name: 'Women', 
                icon: '👗',
                gradient: categoryGradients[1],
                link: '/products?category=women',
                description: 'Elegant womens fashion'
              },
              { 
                name: 'Kids', 
                icon: '🧒',
                gradient: categoryGradients[2],
                link: '/products?category=kids',
                description: 'Comfortable kids wear'
              },
              { 
                name: 'Accessories', 
                icon: '👜',
                gradient: categoryGradients[3],
                link: '/products?category=accessories',
                description: 'Stylish accessories'
              },
            ].map((category) => (
              <Link key={category.name} to={category.link}>
                <Card className="overflow-hidden group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  <div className={`relative h-80 bg-gradient-to-br ${category.gradient} transition-all duration-1000 ease-in-out`}>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                      <div className="text-6xl mb-4 animate-bounce-slow">{category.icon}</div>
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-sm opacity-90 text-center">{category.description}</p>
                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                          Shop Now →
                        </span>
                      </div>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 group-hover:scale-150 transition-transform duration-500 delay-100"></div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <TrendingUp className="h-16 w-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Join Our Fashion Community</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Get exclusive access to new arrivals, special offers, and fashion tips.
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
