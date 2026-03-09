import { apiClient } from './api';
import { Product, ProductFilters, PageResponse, PaginationParams } from '@/types';

export const productService = {
  async getProducts(
    filters: ProductFilters = {},
    pagination: PaginationParams = { page: 0, size: 12 }
  ): Promise<PageResponse<Product>> {
    const params = new URLSearchParams();
    params.append('page', pagination.page.toString());
    params.append('size', pagination.size.toString());

    if (filters.categoryId) params.append('categoryId', filters.categoryId.toString());
    if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);
    if (filters.rating) params.append('rating', filters.rating.toString());
    if (filters.sizes?.length) params.append('sizes', filters.sizes.join(','));
    if (filters.colors?.length) params.append('colors', filters.colors.join(','));
    if (filters.brands?.length) params.append('brands', filters.brands.join(','));

    return apiClient.get<PageResponse<Product>>(`/products?${params.toString()}`);
  },

  async getProductById(id: number): Promise<Product> {
    return apiClient.get<Product>(`/products/${id}`);
  },

  async getFeaturedProducts(): Promise<Product[]> {
    return apiClient.get<Product[]>('/products/featured');
  },

  async getTrendingProducts(): Promise<Product[]> {
    return apiClient.get<Product[]>('/products/trending');
  },

  async getNewArrivals(): Promise<Product[]> {
    return apiClient.get<Product[]>('/products/new-arrivals');
  },

  async searchProducts(query: string): Promise<Product[]> {
    return apiClient.get<Product[]>(`/products/search?q=${encodeURIComponent(query)}`);
  },

  // Admin endpoints
  async createProduct(data: FormData): Promise<Product> {
    return apiClient.post<Product>('/admin/products', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  async updateProduct(id: number, data: FormData): Promise<Product> {
    return apiClient.put<Product>(`/admin/products/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  async deleteProduct(id: number): Promise<void> {
    return apiClient.delete<void>(`/admin/products/${id}`);
  },

  async updateStock(id: number, variantId: number, stock: number): Promise<void> {
    return apiClient.patch<void>(`/admin/products/${id}/variants/${variantId}/stock`, { stock });
  },
};
