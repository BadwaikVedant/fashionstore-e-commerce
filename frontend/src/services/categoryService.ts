import { apiClient } from './api';
import { Category } from '@/types';

export const categoryService = {
  async getAllCategories(): Promise<Category[]> {
    return apiClient.get<Category[]>('/categories');
  },

  async getCategoryById(id: number): Promise<Category> {
    return apiClient.get<Category>(`/categories/${id}`);
  },

  async getCategoryBySlug(slug: string): Promise<Category> {
    return apiClient.get<Category>(`/categories/slug/${slug}`);
  },

  // Admin endpoints
  async createCategory(data: Partial<Category>): Promise<Category> {
    return apiClient.post<Category>('/admin/categories', data);
  },

  async updateCategory(id: number, data: Partial<Category>): Promise<Category> {
    return apiClient.put<Category>(`/admin/categories/${id}`, data);
  },

  async deleteCategory(id: number): Promise<void> {
    return apiClient.delete<void>(`/admin/categories/${id}`);
  },

  async reorderCategories(categoryIds: number[]): Promise<void> {
    return apiClient.post<void>('/admin/categories/reorder', { categoryIds });
  },
};
