import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { Suspense, lazy, useState, useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import LogoShowcase from './components/LogoShowcase';
import { AnimatedIntro } from './components/AnimatedIntro';
import { useAuthStore } from './store/authStore';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Login = lazy(() => import('./pages/Login').then(module => ({ default: module.Login })));
const Register = lazy(() => import('./pages/Register').then(module => ({ default: module.Register })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));
const FAQ = lazy(() => import('./pages/FAQ').then(module => ({ default: module.FAQ })));
const Privacy = lazy(() => import('./pages/Privacy').then(module => ({ default: module.Privacy })));
const Terms = lazy(() => import('./pages/Terms').then(module => ({ default: module.Terms })));
const Shipping = lazy(() => import('./pages/Shipping').then(module => ({ default: module.Shipping })));
const Returns = lazy(() => import('./pages/Returns').then(module => ({ default: module.Returns })));
const Blog = lazy(() => import('./pages/Blog').then(module => ({ default: module.Blog })));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin').then(module => ({ default: module.AdminLogin })));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard').then(module => ({ default: module.AdminDashboard })));
const DashboardOverview = lazy(() => import('./pages/admin/DashboardOverview').then(module => ({ default: module.DashboardOverview })));
const AdminProducts = lazy(() => import('./pages/admin/Products').then(module => ({ default: module.AdminProducts })));
const AdminOrders = lazy(() => import('./pages/admin/Orders').then(module => ({ default: module.AdminOrders })));
const AdminCustomers = lazy(() => import('./pages/admin/Customers').then(module => ({ default: module.AdminCustomers })));
const AdminCategories = lazy(() => import('./pages/admin/Categories').then(module => ({ default: module.AdminCategories })));
const Products = lazy(() => import('./pages/Products').then(module => ({ default: module.Products })));

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Protected Route Component
function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { isAuthenticated, isAdmin } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to={adminOnly ? "/admin/login" : "/login"} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Public Route Component (redirect if authenticated)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Admin Public Route (redirect if already logged in as admin)
function AdminPublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isAdmin } = useAuthStore();

  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
}

function App() {
  const [showIntro, setShowIntro] = useState(true);

  // Always show intro (remove memory check)
  useEffect(() => {
    setShowIntro(true);
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    // Don't save to localStorage - show every time
  };

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Toaster position="top-right" richColors />
        
        {/* Animated Intro */}
        {showIntro && <AnimatedIntro onComplete={handleIntroComplete} />}
        
        {/* Main App */}
        {!showIntro && (
          <Routes>
            <Route element={<Layout />}>
              {/* Public Routes */}
              <Route path="/" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Home /></Suspense>} />
              <Route path="/logos" element={<LogoShowcase />} />
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Login /></Suspense>
                  </PublicRoute>
                }
              />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Register /></Suspense>
                </PublicRoute>
              }
            />
            <Route path="/products" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Products /></Suspense>} />

            {/* Footer Pages */}
            <Route path="/about" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><About /></Suspense>} />
            <Route path="/contact" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Contact /></Suspense>} />
            <Route path="/faq" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><FAQ /></Suspense>} />
            <Route path="/blog" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Blog /></Suspense>} />
            <Route path="/privacy" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Privacy /></Suspense>} />
            <Route path="/terms" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Terms /></Suspense>} />
            <Route path="/shipping" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Shipping /></Suspense>} />
            <Route path="/returns" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><Returns /></Suspense>} />

            {/* Protected Routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <div className="container mx-auto px-4 py-16">
                    <h1 className="text-3xl font-bold">My Profile</h1>
                    <p className="mt-4">Profile page coming soon...</p>
                  </div>
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <div className="container mx-auto px-4 py-16">
                    <h1 className="text-3xl font-bold">My Orders</h1>
                    <p className="mt-4">Orders page coming soon...</p>
                  </div>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <div className="container mx-auto px-4 py-16">
                    <h1 className="text-3xl font-bold">Shopping Cart</h1>
                    <p className="mt-4">Cart page coming soon...</p>
                  </div>
                </ProtectedRoute>
              }
            />
            <Route
              path="/wishlist"
              element={
                <ProtectedRoute>
                  <div className="container mx-auto px-4 py-16">
                    <h1 className="text-3xl font-bold">My Wishlist</h1>
                    <p className="mt-4">Wishlist page coming soon...</p>
                  </div>
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
          </Route>

          {/* Admin Login (Separate from main layout) */}
          <Route
            path="/admin/login"
            element={
              <AdminPublicRoute>
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><AdminLogin /></Suspense>
              </AdminPublicRoute>
            }
          />

          {/* Admin Panel Routes */}
          <Route
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route path="/admin" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><DashboardOverview /></Suspense>} />
            <Route path="/admin/dashboard" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><DashboardOverview /></Suspense>} />
            <Route path="/admin/products" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><AdminProducts /></Suspense>} />
            <Route path="/admin/orders" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><AdminOrders /></Suspense>} />
            <Route path="/admin/customers" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><AdminCustomers /></Suspense>} />
            <Route path="/admin/categories" element={<Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div></div>}><AdminCategories /></Suspense>} />
            <Route path="/admin/reviews" element={
              <div className="p-6"><h1 className="text-3xl font-bold">Reviews</h1><p className="mt-4">Reviews management coming soon...</p></div>
            } />
            <Route path="/admin/coupons" element={
              <div className="p-6"><h1 className="text-3xl font-bold">Coupons</h1><p className="mt-4">Coupons management coming soon...</p></div>
            } />
            <Route path="/admin/analytics" element={
              <div className="p-6"><h1 className="text-3xl font-bold">Analytics</h1><p className="mt-4">Analytics coming soon...</p></div>
            } />
            <Route path="/admin/reports" element={
              <div className="p-6"><h1 className="text-3xl font-bold">Reports</h1><p className="mt-4">Reports coming soon...</p></div>
            } />
            <Route path="/admin/settings" element={
              <div className="p-6"><h1 className="text-3xl font-bold">Settings</h1><p className="mt-4">Settings coming soon...</p></div>
            } />
          </Route>

          <Route element={<Layout />}>
            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="container mx-auto px-4 py-16 text-center">
                  <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
                  <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
                </div>
              }
            />
          </Route>
        </Routes>
        )}
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
