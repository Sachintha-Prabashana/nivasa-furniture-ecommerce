import type { Category } from '../types/category.types';

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Living Room',
    slug: 'living-room',
    parentId: null,
    isActive: true,
  },
  {
    id: 'cat-2',
    name: 'Sofas & Sectionals',
    slug: 'sofas-sectionals',
    parentId: 'cat-1',
    isActive: true,
  },
  {
    id: 'cat-3',
    name: 'Coffee Tables',
    slug: 'coffee-tables',
    parentId: 'cat-1',
    isActive: true,
  },
  {
    id: 'cat-4',
    name: 'Dining Room',
    slug: 'dining-room',
    parentId: null,
    isActive: true,
  },
  {
    id: 'cat-5',
    name: 'Dining Tables & Chairs',
    slug: 'dining-tables-chairs',
    parentId: 'cat-4',
    isActive: true,
  },
  {
    id: 'cat-6',
    name: 'Bedroom Suites',
    slug: 'bedroom-suites',
    parentId: null,
    isActive: true,
  },
  {
    id: 'cat-7',
    name: 'Solid Teak Beds',
    slug: 'solid-teak-beds',
    parentId: 'cat-6',
    isActive: true,
  },
];
