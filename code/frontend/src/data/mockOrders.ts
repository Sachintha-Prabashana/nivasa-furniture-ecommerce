import  { type Order, OrderStatus, type Customer } from '../types/order.types';

export const mockCustomers: Record<string, Customer> = {
  'cust-001': {
    id: 'cust-001',
    name: 'Samudra Aranayake',
    phone: '+94 77 123 4567',
    address: '123 Galle Road, Colombo 03, Sri Lanka',
    email: 'samudra.a@example.com'
  },
  'cust-002': {
    id: 'cust-002',
    name: 'Malik Weerasinghe',
    phone: '+94 71 987 6543',
    address: '45 Kandy Road, Peradeniya, Sri Lanka',
    email: 'malik.w@example.com'
  },
  'cust-003': {
    id: 'cust-003',
    name: 'Keshani Fernando',
    phone: '+94 76 555 1234',
    address: '88 Negombo Road, Wattala, Sri Lanka',
    email: 'keshani.f@example.com'
  }
};

export const mockOrders: Order[] = [
  {
    id: '#ORD-7092',
    customerId: 'cust-001',
    paymentMethod: 'Cash on Delivery',
    subTotal: 325000,
    grandTotal: 330000, 
    status: OrderStatus.PENDING,
    createdAt: '2026-10-24T10:30:00Z',
    items: [
      { productId: 'prod-001', name: 'Nivasa Classic Teak Sofa', quantity: 1, priceAtPurchase: 250000 },
      { productId: 'prod-002', name: 'Teak Coffee Table', quantity: 1, priceAtPurchase: 75000 }
    ]
  },
  {
    id: '#ORD-7091',
    customerId: 'cust-002',
    paymentMethod: 'Bank Transfer',
    subTotal: 1250000,
    grandTotal: 1250000,
    status: OrderStatus.DELIVERED,
    createdAt: '2026-10-22T14:15:00Z',
    items: [
      { productId: 'prod-003', name: 'Luxury King Bed Set', quantity: 1, priceAtPurchase: 1250000 }
    ]
  },
  {
    id: '#ORD-7090',
    customerId: 'cust-003',
    paymentMethod: 'Cash on Delivery',
    subTotal: 85000,
    grandTotal: 87500,
    status: OrderStatus.CONFIRMED,
    createdAt: '2026-10-23T09:45:00Z',
    items: [
      { productId: 'prod-004', name: 'Ergonomic Office Chair', quantity: 1, priceAtPurchase: 85000 }
    ]
  },
  {
    id: '#ORD-7089',
    customerId: 'cust-001',
    paymentMethod: 'Online Card Payment',
    subTotal: 45000,
    grandTotal: 46500,
    status: OrderStatus.CANCELLED,
    createdAt: '2026-10-20T11:20:00Z',
    items: [
      { productId: 'prod-005', name: 'Wooden Bookshelf', quantity: 1, priceAtPurchase: 45000 }
    ]
  }
];
