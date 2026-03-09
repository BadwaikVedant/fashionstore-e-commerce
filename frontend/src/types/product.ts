export interface Product {
  id?: number;
  name: string;
  description?: string;
  price: number;
  discountPrice?: number;
  categoryId: number;
  brand: string;
  imageUrl?: string;
  featured?: boolean;
  trending?: boolean;
  active?: boolean;
  rating?: number;
  reviewCount?: number;
  createdAt?: string;
  updatedAt?: string;
}
