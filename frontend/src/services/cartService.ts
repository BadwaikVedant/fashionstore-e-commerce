import { apiClient } from './api';
import { Cart, CartItem } from '@/types';

export const cartService = {
  async getCart(): Promise<Cart> {
    return apiClient.get<Cart>('/cart');
  },

  async addToCart(productId: number, variantId: number, quantity: number): Promise<Cart> {
    return apiClient.post<Cart>('/cart/items', { productId, variantId, quantity });
  },

  async updateCartItem(itemId: number, quantity: number): Promise<Cart> {
    return apiClient.put<Cart>(`/cart/items/${itemId}`, { quantity });
  },

  async removeFromCart(itemId: number): Promise<Cart> {
    return apiClient.delete<Cart>(`/cart/items/${itemId}`);
  },

  async clearCart(): Promise<void> {
    return apiClient.delete<void>('/cart');
  },

  async applyCoupon(code: string): Promise<Cart> {
    return apiClient.post<Cart>('/cart/coupon', { code });
  },

  async removeCoupon(): Promise<Cart> {
    return apiClient.delete<Cart>('/cart/coupon');
  },
};
