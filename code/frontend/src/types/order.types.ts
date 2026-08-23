export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED'
} as const;

export type OrderStatus = typeof OrderStatus[keyof typeof OrderStatus];

export interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  customer: OrderCustomer;
  items: OrderItem[];
  paymentMethod: string;
  subTotal: number;
  grandTotal: number;
  status: OrderStatus;
  createdAt: string;
}
