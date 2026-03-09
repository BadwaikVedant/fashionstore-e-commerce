import { apiClient } from './api';
import { Order, OrderStatus, PageResponse, PaginationParams } from '@/types';

export interface CheckoutRequest {
  shippingAddressId: number;
  billingAddressId: number;
  paymentMethod: string;
  notes?: string;
}

export const orderService = {
  async checkout(data: CheckoutRequest): Promise<Order> {
    return apiClient.post<Order>('/orders/checkout', data);
  },

  async getMyOrders(pagination: PaginationParams = { page: 0, size: 10 }): Promise<PageResponse<Order>> {
    return apiClient.get<PageResponse<Order>>(`/orders/my-orders?page=${pagination.page}&size=${pagination.size}`);
  },

  async getOrderById(id: number): Promise<Order> {
    return apiClient.get<Order>(`/orders/${id}`);
  },

  async cancelOrder(id: number, reason: string): Promise<Order> {
    return apiClient.post<Order>(`/orders/${id}/cancel`, { reason });
  },

  async returnOrder(id: number, reason: string): Promise<Order> {
    return apiClient.post<Order>(`/orders/${id}/return`, { reason });
  },

  async downloadInvoice(id: number): Promise<Blob> {
    const response = await apiClient.get<Blob>(`/orders/${id}/invoice`, {
      responseType: 'blob',
    });
    return response as unknown as Blob;
  },

  // Admin endpoints
  async getAllOrders(
    pagination: PaginationParams = { page: 0, size: 20 },
    status?: OrderStatus
  ): Promise<PageResponse<Order>> {
    const params = new URLSearchParams();
    params.append('page', pagination.page.toString());
    params.append('size', pagination.size.toString());
    if (status) params.append('status', status);

    return apiClient.get<PageResponse<Order>>(`/admin/orders?${params.toString()}`);
  },

  async updateOrderStatus(id: number, status: OrderStatus): Promise<Order> {
    return apiClient.patch<Order>(`/admin/orders/${id}/status`, { status });
  },

  async updateTrackingNumber(id: number, trackingNumber: string): Promise<Order> {
    return apiClient.patch<Order>(`/admin/orders/${id}/tracking`, { trackingNumber });
  },
};
