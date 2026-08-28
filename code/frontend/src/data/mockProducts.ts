import type { Product } from '../types/product.types';

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    categoryId: 'cat-2', // Sofas & Sectionals
    itemCode: 'SKU-SOFA-001',
    name: 'Modern Teak Sofa',
    description: 'A beautiful modern teak wood sofa with comfortable plush cushions.',
    price: 125000,
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800'],
    isNewArrival: true,
    stockCount: 15,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-2',
    categoryId: 'cat-3', // Coffee Tables
    itemCode: 'SKU-CTBL-001',
    name: 'Classic Teak Coffee Table',
    description: 'Solid teak wood coffee table with a natural finish and elegant design.',
    price: 45000,
    images: ['https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800'],
    isNewArrival: false,
    stockCount: 8,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-3',
    categoryId: 'cat-5', // Dining Tables & Chairs
    itemCode: 'SKU-DINE-001',
    name: '6-Seater Dining Set',
    description: 'Premium dining set complete with a solid wood table and 6 upholstered chairs.',
    price: 210000,
    images: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=800'],
    isNewArrival: true,
    stockCount: 5,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-4',
    categoryId: 'cat-7', // Solid Teak Beds
    itemCode: 'SKU-BED-001',
    name: 'King Size Teak Bed',
    description: 'Luxurious king size bed crafted from premium quality solid teak wood.',
    price: 185000,
    images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800'],
    isNewArrival: false,
    stockCount: 0, // Out of stock
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
