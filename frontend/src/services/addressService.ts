import { apiClient } from './api';
import { Address } from '@/types';

export const addressService = {
  async getAddresses(): Promise<Address[]> {
    return apiClient.get<Address[]>('/addresses');
  },

  async getAddressById(id: number): Promise<Address> {
    return apiClient.get<Address>(`/addresses/${id}`);
  },

  async createAddress(data: Omit<Address, 'id' | 'userId'>): Promise<Address> {
    return apiClient.post<Address>('/addresses', data);
  },

  async updateAddress(id: number, data: Partial<Address>): Promise<Address> {
    return apiClient.put<Address>(`/addresses/${id}`, data);
  },

  async deleteAddress(id: number): Promise<void> {
    return apiClient.delete<void>(`/addresses/${id}`);
  },

  async setDefaultAddress(id: number): Promise<Address> {
    return apiClient.patch<Address>(`/addresses/${id}/default`);
  },
};
