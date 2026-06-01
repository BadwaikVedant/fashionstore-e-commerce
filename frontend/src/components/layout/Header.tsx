import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import AnimatedLogo from '@/components/AnimatedLogo';
import { ThemeToggle } from '@/components/ThemeToggle';

export function Header() {
  const { isAuthenticated, user, isAdmin, clearAuth } = useAuthStore();
  const { itemCount } = useCartStore();
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/';
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <AnimatedLogo size="lg" />
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            {isAuthenticated ? (
              <>
                <Link to="/wishlist">
                  <Button variant="ghost" size="icon">
                    <Heart className="h-5 w-5" />
                  </Button>
                </Link>
                
                <Link to="/cart" className="relative">
                  <Button variant="ghost" size="icon">
                    <ShoppingCart className="h-5 w-5" />
                    {itemCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                        {itemCount}
                      </span>
                    )}
                  </Button>
                </Link>

                <div className="relative group">
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                  
                  {/* Dropdown */}
                  <div className="absolute right-0 mt-2 w-48 bg-background border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="p-2">
                      <p className="px-3 py-2 text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                      <hr className="my-1" />
                      <Link to="/profile" className="block px-3 py-2 text-sm hover:bg-accent rounded">
                        My Profile
                      </Link>
                      <Link to="/orders" className="block px-3 py-2 text-sm hover:bg-accent rounded">
                        My Orders
                      </Link>
                      {isAdmin && (
                        <Link to="/admin" className="block px-3 py-2 text-sm hover:bg-accent rounded">
                          Admin Dashboard
                        </Link>
                      )}
                      <hr className="my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-accent rounded flex items-center"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/register">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex h-12 items-center space-x-6 text-sm font-medium">
          <Link to="/products" className="hover:text-primary transition-colors">
            All Products
          </Link>
          <Link to="/products?category=men" className="hover:text-primary transition-colors">
            Men
          </Link>
          <Link to="/products?category=women" className="hover:text-primary transition-colors">
            Women
          </Link>
          <Link to="/products?category=kids" className="hover:text-primary transition-colors">
            Kids
          </Link>
          <Link to="/products?category=accessories" className="hover:text-primary transition-colors">
            Accessories
          </Link>
          <Link to="/products?featured=true" className="hover:text-primary transition-colors text-red-500">
            Sale
          </Link>
        </nav>
      </div>
    </header>
  );
}
