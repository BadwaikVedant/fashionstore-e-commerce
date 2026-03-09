import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  ShoppingCart, 
  Package, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { apiClient } from '@/services/api';

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  revenueChange: number;
  ordersChange: number;
  usersChange: number;
  productsChange: number;
}

interface RecentOrder {
  id: number;
  orderNumber: string;
  customerName: string;
  total: number;
  status: string;
  createdAt: string;
}

interface TopProduct {
  id: number;
  name: string;
  totalSales: number;
  totalRevenue: number;
  imageUrl?: string;
}

export function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalProducts: 0,
    revenueChange: 0,
    ordersChange: 0,
    usersChange: 0,
    productsChange: 0,
  });
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // In a real app, these would be actual API calls
      // For now, using mock data
      setStats({
        totalRevenue: 125430,
        totalOrders: 1247,
        totalUsers: 3847,
        totalProducts: 156,
        revenueChange: 12.5,
        ordersChange: 8.3,
        usersChange: 15.2,
        productsChange: 5.7,
      });

      setRecentOrders([
        {
          id: 1,
          orderNumber: 'ORD-2024-001',
          customerName: 'John Doe',
          total: 299.99,
          status: 'DELIVERED',
          createdAt: '2024-01-30T10:30:00Z',
        },
        {
          id: 2,
          orderNumber: 'ORD-2024-002',
          customerName: 'Jane Smith',
          total: 189.50,
          status: 'PROCESSING',
          createdAt: '2024-01-30T09:15:00Z',
        },
        {
          id: 3,
          orderNumber: 'ORD-2024-003',
          customerName: 'Bob Johnson',
          total: 449.99,
          status: 'SHIPPED',
          createdAt: '2024-01-30T08:45:00Z',
        },
        {
          id: 4,
          orderNumber: 'ORD-2024-004',
          customerName: 'Alice Brown',
          total: 129.99,
          status: 'PENDING',
          createdAt: '2024-01-30T07:30:00Z',
        },
      ]);

      setTopProducts([
        {
          id: 1,
          name: 'Premium Leather Jacket',
          totalSales: 234,
          totalRevenue: 46780,
        },
        {
          id: 2,
          name: 'Designer Summer Dress',
          totalSales: 189,
          totalRevenue: 28350,
        },
        {
          id: 3,
          name: 'Classic Denim Jeans',
          totalSales: 156,
          totalRevenue: 18720,
        },
        {
          id: 4,
          name: 'Sports Running Shoes',
          totalSales: 145,
          totalRevenue: 15950,
        },
      ]);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ 
    title, 
    value, 
    change, 
    icon: Icon 
  }: { 
    title: string; 
    value: string | number; 
    change?: number; 
    icon: any;
  }) => (
    <Card className="hover-lift hover-scale border-0 shadow-lg bg-gradient-to-br from-white to-purple-50 animate-scale-in">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700">{title}</CardTitle>
        <div className="h-8 w-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white">
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        {change !== undefined && (
          <div className="flex items-center text-xs text-muted-foreground mt-2">
            {change > 0 ? (
              <ArrowUpRight className="h-3 w-3 text-green-500 mr-1 animate-pulse" />
            ) : (
              <ArrowDownRight className="h-3 w-3 text-red-500 mr-1 animate-pulse" />
            )}
            <span className={change > 0 ? 'text-green-500 font-medium' : 'text-red-500 font-medium'}>
              {Math.abs(change)}%
            </span>
            <span className="ml-1">from last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED': return 'text-green-600 bg-green-100';
      case 'PROCESSING': return 'text-blue-600 bg-blue-100';
      case 'SHIPPED': return 'text-purple-600 bg-purple-100';
      case 'PENDING': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'DELIVERED': return <CheckCircle className="h-4 w-4" />;
      case 'PROCESSING': return <Clock className="h-4 w-4" />;
      case 'SHIPPED': return <Package className="h-4 w-4" />;
      case 'PENDING': return <Eye className="h-4 w-4" />;
      default: return <XCircle className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your store today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          change={stats.revenueChange}
          icon={DollarSign}
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders.toLocaleString()}
          change={stats.ordersChange}
          icon={ShoppingCart}
        />
        <StatCard
          title="Total Customers"
          value={stats.totalUsers.toLocaleString()}
          change={stats.usersChange}
          icon={Users}
        />
        <StatCard
          title="Total Products"
          value={stats.totalProducts.toLocaleString()}
          change={stats.productsChange}
          icon={Package}
        />
      </div>

      {/* Recent Orders & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="hover-lift border-0 shadow-lg bg-gradient-to-br from-white to-blue-50 animate-slide-in-left">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {recentOrders.map((order, index) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-white/50 backdrop-blur-sm hover:bg-white/80 transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none text-gray-900">
                      {order.orderNumber}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.customerName}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900">
                      ${order.total.toFixed(2)}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span>{order.status}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 hover-lift hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
              View All Orders
            </Button>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="hover-lift border-0 shadow-lg bg-gradient-to-br from-white to-green-50 animate-slide-in-right">
          <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center">
              <Package className="h-5 w-5 mr-2" />
              Top Products
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-lg bg-white/50 backdrop-blur-sm hover:bg-white/80 transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-md">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none text-gray-900">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {product.totalSales} sold
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      ${product.totalRevenue.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 hover-lift hover:border-green-600 hover:text-green-600 transition-all duration-300">
              View All Products
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
