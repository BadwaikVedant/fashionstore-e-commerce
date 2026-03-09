import { apiClient } from './api';
import { WishlistItem } from '@/types';

export const wishlistService = {
  async getWishlist(): Promise<WishlistItem[]> {
    return apiClient.get<WishlistItem[]>('/wishlist');
  },

  async addToWishlist(productId: number): Promise<WishlistItem> {
    return apiClient.post<WishlistItem>('/wishlist', { productId });
  },

  async removeFromWishlist(id: number): Promise<void> {
    return apiClient.delete<void>(`/wishlist/${id}`);
  },

  async clearWishlist(): Promise<void> {
    return apiClient.delete<void>('/wishlist');
  },

  async isInWishlist(productId: number): Promise<boolean> {
    return apiClient.get<boolean>(`/wishlist/check/${productId}`);
  },
};
