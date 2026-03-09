import { apiClient } from './api';
import { Review, PageResponse, PaginationParams } from '@/types';

export interface CreateReviewRequest {
  productId: number;
  rating: number;
  title: string;
  comment: string;
}

export const reviewService = {
  async getProductReviews(
    productId: number,
    pagination: PaginationParams = { page: 0, size: 10 }
  ): Promise<PageResponse<Review>> {
    return apiClient.get<PageResponse<Review>>(
      `/reviews/product/${productId}?page=${pagination.page}&size=${pagination.size}`
    );
  },

  async createReview(data: CreateReviewRequest): Promise<Review> {
    return apiClient.post<Review>('/reviews', data);
  },

  async updateReview(id: number, data: Partial<CreateReviewRequest>): Promise<Review> {
    return apiClient.put<Review>(`/reviews/${id}`, data);
  },

  async deleteReview(id: number): Promise<void> {
    return apiClient.delete<void>(`/reviews/${id}`);
  },

  async markHelpful(id: number): Promise<void> {
    return apiClient.post<void>(`/reviews/${id}/helpful`);
  },

  async reportReview(id: number, reason: string): Promise<void> {
    return apiClient.post<void>(`/reviews/${id}/report`, { reason });
  },

  // Admin endpoints
  async getAllReviews(pagination: PaginationParams = { page: 0, size: 20 }): Promise<PageResponse<Review>> {
    return apiClient.get<PageResponse<Review>>(`/admin/reviews?page=${pagination.page}&size=${pagination.size}`);
  },

  async deleteReviewAdmin(id: number): Promise<void> {
    return apiClient.delete<void>(`/admin/reviews/${id}`);
  },
};
