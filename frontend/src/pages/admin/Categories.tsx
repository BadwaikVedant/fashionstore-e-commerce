import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Edit, Trash2, Package } from 'lucide-react';
import { toast } from 'sonner';

interface Category {
  id: number;
  name: string;
  description: string;
  productCount: number;
  status: 'Active' | 'Inactive';
  image: string;
  createdAt: string;
}

export function AdminCategories() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      name: 'Men\'s Clothing',
      description: 'Stylish clothing for men including shirts, pants, and formal wear',
      productCount: 45,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=100&h=100&fit=crop',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      name: 'Women\'s Clothing',
      description: 'Fashion-forward clothing for women including dresses, tops, and accessories',
      productCount: 67,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=100&fit=crop',
      createdAt: '2024-01-15'
    },
    {
      id: 3,
      name: 'Footwear',
      description: 'Comfortable and stylish shoes for all occasions',
      productCount: 23,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
      createdAt: '2024-01-20'
    },
    {
      id: 4,
      name: 'Accessories',
      description: 'Complete your look with our range of accessories',
      productCount: 34,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=100&h=100&fit=crop',
      createdAt: '2024-01-25'
    },
    {
      id: 5,
      name: 'Bags',
      description: 'Stylish bags and purses for every occasion',
      productCount: 18,
      status: 'Inactive',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop',
      createdAt: '2024-02-01'
    }
  ]);

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteCategory = (id: number) => {
    setCategories(prev => prev.filter(category => category.id !== id));
    toast.success('Category deleted successfully!');
  };

  const toggleCategoryStatus = (id: number) => {
    setCategories(prev => prev.map(category =>
      category.id === id
        ? { ...category, status: category.status === 'Active' ? 'Inactive' : 'Active' }
        : category
    ));
    toast.success('Category status updated!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-muted-foreground">Manage your product categories</p>
        </div>
        <Button 
          className="bg-gradient-to-r from-purple-600 to-pink-600"
          onClick={() => setShowAddModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Categories</p>
                <p className="text-2xl font-bold">{categories.length}</p>
              </div>
              <Package className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Categories</p>
                <p className="text-2xl font-bold">{categories.filter(c => c.status === 'Active').length}</p>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-green-600 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                <p className="text-2xl font-bold">{categories.reduce((sum, c) => sum + c.productCount, 0)}</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Package className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Products/Category</p>
                <p className="text-2xl font-bold">{Math.round(categories.reduce((sum, c) => sum + c.productCount, 0) / categories.length)}</p>
              </div>
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-orange-600 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Categories Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr>
                  <th className="text-left p-6 font-medium">Category</th>
                  <th className="text-left p-6 font-medium">Description</th>
                  <th className="text-left p-6 font-medium">Products</th>
                  <th className="text-left p-6 font-medium">Status</th>
                  <th className="text-left p-6 font-medium">Created</th>
                  <th className="text-right p-6 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.map((category) => (
                  <tr key={category.id} className="border-b hover:bg-gray-50">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium">{category.name}</p>
                          <p className="text-sm text-muted-foreground">ID: {category.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <p className="text-sm text-muted-foreground max-w-xs">
                        {category.description}
                      </p>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{category.productCount}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <Badge
                        variant={category.status === 'Active' ? 'default' : 'destructive'}
                        className="cursor-pointer"
                        onClick={() => toggleCategoryStatus(category.id)}
                      >
                        {category.status}
                      </Badge>
                    </td>
                    <td className="p-6">
                      <p className="text-sm text-muted-foreground">
                        {new Date(category.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteCategory(category.id)}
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

      {/* Add Category Modal - Simple placeholder */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
            <h2 className="text-xl font-bold mb-4">Add New Category</h2>
            <div className="space-y-4">
              <Input placeholder="Category Name" />
              <textarea 
                className="w-full p-3 border border-gray-300 rounded-md resize-none"
                placeholder="Category Description"
                rows={3}
              />
              <Input placeholder="Image URL" />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button 
                className="bg-gradient-to-r from-purple-600 to-pink-600"
                onClick={() => {
                  toast.success('Category added successfully!');
                  setShowAddModal(false);
                }}
              >
                Add Category
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
