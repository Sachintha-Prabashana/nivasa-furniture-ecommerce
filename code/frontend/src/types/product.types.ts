export interface Product {
  id: string;
  categoryId: string;
  itemCode: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  isNewArrival: boolean;
  stockCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
