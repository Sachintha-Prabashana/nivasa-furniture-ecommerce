export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED'
} as const;

export type OrderStatus = typeof OrderStatus[keyof typeof OrderStatus];

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  email: string;
}

export interface OrderItem {
  productId: string;
  name: string; // Product name at time of purchase
  quantity: number;
  priceAtPurchase: number;
  image?: string;
}

export interface Order {
  id: string;
  customerId: string; // Reference to Customer
  customerDetails?: Customer; // Snapshot of details at purchase
  items: OrderItem[];
  paymentMethod: string;
  subTotal: number;
  grandTotal: number;
  status: OrderStatus;
  createdAt: string;
}
