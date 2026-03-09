import { apiClient } from './api';
import { DashboardStats, SalesData, TopProduct, User, Coupon, PageResponse, PaginationParams } from '@/types';

export const adminService = {
  // Dashboard & Analytics
  async getDashboardStats(): Promise<DashboardStats> {
    return apiClient.get<DashboardStats>('/admin/dashboard/stats');
  },

  async getSalesData(startDate: string, endDate: string): Promise<SalesData[]> {
    return apiClient.get<SalesData[]>(`/admin/dashboard/sales?startDate=${startDate}&endDate=${endDate}`);
  },

  async getTopProducts(limit: number = 10): Promise<TopProduct[]> {
    return apiClient.get<TopProduct[]>(`/admin/dashboard/top-products?limit=${limit}`);
  },

  // User Management
  async getAllUsers(pagination: PaginationParams = { page: 0, size: 20 }): Promise<PageResponse<User>> {
    return apiClient.get<PageResponse<User>>(`/admin/users?page=${pagination.page}&size=${pagination.size}`);
  },

  async getUserById(id: number): Promise<User> {
    return apiClient.get<User>(`/admin/users/${id}`);
  },

  async blockUser(id: number): Promise<void> {
    return apiClient.patch<void>(`/admin/users/${id}/block`);
  },

  async unblockUser(id: number): Promise<void> {
    return apiClient.patch<void>(`/admin/users/${id}/unblock`);
  },

  async deleteUser(id: number): Promise<void> {
    return apiClient.delete<void>(`/admin/users/${id}`);
  },

  // Coupon Management
  async getAllCoupons(): Promise<Coupon[]> {
    return apiClient.get<Coupon[]>('/admin/coupons');
  },

  async getCouponById(id: number): Promise<Coupon> {
    return apiClient.get<Coupon>(`/admin/coupons/${id}`);
  },

  async createCoupon(data: Omit<Coupon, 'id' | 'usedCount'>): Promise<Coupon> {
    return apiClient.post<Coupon>('/admin/coupons', data);
  },

  async updateCoupon(id: number, data: Partial<Coupon>): Promise<Coupon> {
    return apiClient.put<Coupon>(`/admin/coupons/${id}`, data);
  },

  async deleteCoupon(id: number): Promise<void> {
    return apiClient.delete<void>(`/admin/coupons/${id}`);
  },

  async toggleCouponStatus(id: number): Promise<Coupon> {
    return apiClient.patch<Coupon>(`/admin/coupons/${id}/toggle`);
  },

  // Reports
  async exportSalesReport(startDate: string, endDate: string): Promise<Blob> {
    const response = await apiClient.get<Blob>(
      `/admin/reports/sales?startDate=${startDate}&endDate=${endDate}`,
      { responseType: 'blob' }
    );
    return response as unknown as Blob;
  },

  async exportUsersReport(): Promise<Blob> {
    const response = await apiClient.get<Blob>('/admin/reports/users', { responseType: 'blob' });
    return response as unknown as Blob;
  },
};
