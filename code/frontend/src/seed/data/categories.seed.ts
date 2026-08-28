import type { CreateCategoryData } from '../../types/category.types';

/**
 * Seed data for categories.
 * Matches the existing mock data structure with added sortOrder and imageUrl fields.
 */

export const categoriesSeedData: CreateCategoryData[] = [
  {
    name: 'Living Room',
    slug: 'living-room',
    imageUrl: '',
    parentId: null,
    isActive: true,
    sortOrder: 1,
  },
  {
    name: 'Sofas & Sectionals',
    slug: 'sofas-sectionals',
    imageUrl: '',
    parentId: null,
    isActive: true,
    sortOrder: 2,
  },
  {
    name: 'Coffee Tables',
    slug: 'coffee-tables',
    imageUrl: '',
    parentId: null,
    isActive: true,
    sortOrder: 3,
  },
  {
    name: 'Dining Room',
    slug: 'dining-room',
    imageUrl: '',
    parentId: null,
    isActive: true,
    sortOrder: 4,
  },
  {
    name: 'Dining Tables & Chairs',
    slug: 'dining-tables-chairs',
    imageUrl: '',
    parentId: null,
    isActive: true,
    sortOrder: 5,
  },
  {
    name: 'Bedroom Suites',
    slug: 'bedroom-suites',
    imageUrl: '',
    parentId: null,
    isActive: true,
    sortOrder: 6,
  },
  {
    name: 'Solid Teak Beds',
    slug: 'solid-teak-beds',
    imageUrl: '',
    parentId: null,
    isActive: true,
    sortOrder: 7,
  },
];


