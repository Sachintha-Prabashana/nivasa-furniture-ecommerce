import type { CreateCategoryData } from '../../types/category.types';

export interface CategorySeedEntry extends Omit<CreateCategoryData, 'parentId'> {
  parentSlug?: string | null;
}

export const categoriesSeedData: CategorySeedEntry[] = [
  // --- LIVING ROOM ---
  { name: 'Living Room', slug: 'living-room', imageUrl: '/images/categories/living-room.png', isActive: true, sortOrder: 1, parentSlug: null },
  { name: 'Sofas', slug: 'living-room-sofas', imageUrl: '/images/categories/living-room-sofas.png', isActive: true, sortOrder: 2, parentSlug: 'living-room' },
  { name: 'Chairs', slug: 'living-room-chairs', imageUrl: '/images/categories/living-room-chairs.png', isActive: true, sortOrder: 3, parentSlug: 'living-room' },
  { name: 'Coffee & Side Tables', slug: 'living-room-tables', imageUrl: '/images/categories/living-room-tables.png', isActive: true, sortOrder: 4, parentSlug: 'living-room' },
  { name: 'Couch', slug: 'living-room-couch', imageUrl: '/images/categories/living-room-couch.png', isActive: true, sortOrder: 5, parentSlug: 'living-room' },

  // --- BEDROOM ---
  { name: 'Bedroom', slug: 'bedroom', imageUrl: '/images/categories/bedroom.png', isActive: true, sortOrder: 6, parentSlug: null },
  { name: 'Beds', slug: 'bedroom-beds', imageUrl: '/images/categories/bedroom-beds.png', isActive: true, sortOrder: 7, parentSlug: 'bedroom' },
  { name: 'Wardrobes', slug: 'bedroom-wardrobes', imageUrl: '/images/categories/bedroom-wardrobes.png', isActive: true, sortOrder: 8, parentSlug: 'bedroom' },
  { name: 'Dressers & Chests', slug: 'bedroom-dressers', imageUrl: '/images/categories/bedroom-dressers.png', isActive: true, sortOrder: 9, parentSlug: 'bedroom' },
  { name: 'Mattresses', slug: 'bedroom-mattresses', imageUrl: '/images/categories/bedroom-mattresses.png', isActive: true, sortOrder: 10, parentSlug: 'bedroom' },

  // --- DINING ROOM ---
  { name: 'Dining Room', slug: 'dining-room', imageUrl: '/images/categories/dining-room.png', isActive: true, sortOrder: 11, parentSlug: null },
  { name: 'Dining Tables', slug: 'dining-tables', imageUrl: '/images/categories/dining-tables.png', isActive: true, sortOrder: 12, parentSlug: 'dining-room' },
  { name: 'Dining Chairs', slug: 'dining-chairs', imageUrl: '/images/categories/dining-chairs.png', isActive: true, sortOrder: 13, parentSlug: 'dining-room' },
  { name: 'Storage', slug: 'dining-storage', imageUrl: '/images/categories/dining-storage.png', isActive: true, sortOrder: 14, parentSlug: 'dining-room' },
  { name: 'Bar Furniture', slug: 'dining-bar', imageUrl: '/images/categories/dining-bar.png', isActive: true, sortOrder: 15, parentSlug: 'dining-room' },

  // --- TV CONSOLE ---
  { name: 'TV Console', slug: 'tv-console', imageUrl: '/images/categories/tv-console.png', isActive: true, sortOrder: 16, parentSlug: null },
  { name: 'TV Stands', slug: 'tv-stands', imageUrl: '/images/categories/tv-stands.png', isActive: true, sortOrder: 17, parentSlug: 'tv-console' },
  { name: 'Media Storage', slug: 'media-storage', imageUrl: '/images/categories/media-storage.png', isActive: true, sortOrder: 18, parentSlug: 'tv-console' },
  { name: 'Display', slug: 'tv-display', imageUrl: '/images/categories/tv-display.png', isActive: true, sortOrder: 19, parentSlug: 'tv-console' },
  { name: 'Accessories', slug: 'tv-accessories', imageUrl: '/images/categories/tv-accessories.png', isActive: true, sortOrder: 20, parentSlug: 'tv-console' },

  // --- OTHER FURNITURE ---
  { name: 'Other Furniture', slug: 'other-furniture', imageUrl: '/images/categories/other-furniture.png', isActive: true, sortOrder: 21, parentSlug: null },
  { name: 'Office', slug: 'office-furniture', imageUrl: '/images/categories/office-furniture.png', isActive: true, sortOrder: 22, parentSlug: 'other-furniture' },
  { name: 'Outdoor', slug: 'outdoor-furniture', imageUrl: '/images/categories/outdoor-furniture.png', isActive: true, sortOrder: 23, parentSlug: 'other-furniture' },
  { name: 'Kids', slug: 'kids-furniture', imageUrl: '/images/categories/kids-furniture.png', isActive: true, sortOrder: 24, parentSlug: 'other-furniture' },
  { name: 'Decor', slug: 'decor', imageUrl: '/images/categories/decor.png', isActive: true, sortOrder: 25, parentSlug: 'other-furniture' },
];
