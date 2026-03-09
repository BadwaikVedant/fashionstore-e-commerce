import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Edit, Trash2, Eye, Filter } from 'lucide-react';
import { AddProductModal } from '@/components/admin/AddProductModal';
import { EditProductModal } from '@/components/admin/EditProductModal';
import { toast } from 'sonner';

export function AdminProducts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Classic White T-Shirt',
      category: 'Men\'s clothing',
      price: 999,
      discountPrice: 799,
      stock: 150,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100',
      brand: 'StyleCo',
      description: 'Premium cotton t-shirt with comfortable fit'
    },
    {
      id: 2,
      name: 'Slim Fit Denim Jeans',
      category: 'Men\'s clothing',
      price: 2499,
      discountPrice: 1999,
      stock: 75,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=100',
      brand: 'DenimCraft',
      description: 'Modern slim fit jeans with stretch comfort'
    },
    {
      id: 3,
      name: 'Floral Summer Dress',
      category: 'Women\'s clothing',
      price: 1899,
      discountPrice: 1499,
      stock: 45,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100',
      brand: 'FashionForward',
      description: 'Elegant floral dress perfect for summer occasions'
    },
    {
      id: 4,
      name: 'Genuine Leather Wallet',
      category: 'Accessories',
      price: 1299,
      discountPrice: null,
      stock: 200,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=100',
      brand: 'LeatherLux',
      description: 'Handcrafted leather wallet with multiple card slots'
    },
    {
      id: 5,
      name: 'Performance Running Shoes',
      category: 'Footwear',
      price: 3499,
      discountPrice: 2799,
      stock: 30,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100',
      brand: 'SportMax',
      description: 'Advanced cushioning technology for optimal performance'
    },
    {
      id: 6,
      name: 'Designer Handbag',
      category: 'Bags',
      price: 2999,
      discountPrice: 2399,
      stock: 25,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100',
      brand: 'BagCouture',
      description: 'Luxury handbag with premium materials and elegant design'
    },
    {
      id: 7,
      name: 'Casual polo Shirt',
      category: 'Men\'s clothing',
      price: 1299,
      discountPrice: null,
      stock: 80,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=100',
      brand: 'StyleCo',
      description: 'Classic polo shirt for casual and semi-formal occasions'
    },
    {
      id: 8,
      name: 'Elegant evening Gown',
      category: 'Women\'s clothing',
      price: 4999,
      discountPrice: 3999,
      stock: 15,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1566479179817-c0ae2b4b4b5e?w=100',
      brand: 'FashionForward',
      description: 'Stunning evening gown for special occasions'
    },
    {
      id: 9,
      name: 'Wireless Earbuds',
      category: 'Accessories',
      price: 1999,
      discountPrice: 1599,
      stock: 100,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=100',
      brand: 'TechSound',
      description: 'High quality wireless earbuds with noise cancellation'
    },
    {
      id: 10,
      name: 'Canvas Sneakers',
      category: 'Footwear',
      price: 1799,
      discountPrice: null,
      stock: 60,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100',
      brand: 'CasualStep',
      description: 'Comfortable canvas sneakers for everyday wear'
    }
  ]);

  const handleProductAdded = (product: any) => {
    setProducts(prev => [...prev, product]);
    toast.success('Product added successfully!');
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(prev => prev.filter(product => product.id !== id));
    toast.success('Product deleted successfully!');
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  const handleProductUpdated = (updatedProduct: any) => {
    setProducts(prev => prev.map(product =>
      product.id === updatedProduct.id ? updatedProduct : product
    ));
    toast.success('Product updated successfully!');
    setShowEditModal(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground">Manage your product catalog ({products.length} products)</p>
        </div>
        <Button 
          className="bg-gradient-to-r from-purple-600 to-pink-600"
          onClick={() => setShowAddModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-gray-500">ID: #{product.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline">{product.category}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium">₹{product.discountPrice || product.price}</p>
                        {product.discountPrice && (
                          <p className="text-sm text-gray-500 line-through">₹{product.price}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                        {product.stock} units
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={product.status === 'Active' ? 'default' : 'destructive'}
                      >
                        {product.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleEditProduct(product)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteProduct(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add Product Modal */}
      <AddProductModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        onProductAdded={handleProductAdded}
      />

      {/* Edit Product Modal */}
      <EditProductModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        onProductUpdated={handleProductUpdated}
        product={editingProduct}
      />
    </div>
  );
}
