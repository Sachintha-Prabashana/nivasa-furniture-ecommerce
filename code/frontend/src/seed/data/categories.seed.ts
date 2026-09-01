import type { CreateCategoryData } from '../../types/category.types';

export interface CategorySeedEntry extends Omit<CreateCategoryData, 'parentId'> {
  parentSlug?: string | null;
}

export const categoriesSeedData: CategorySeedEntry[] = [
  // --- TOP 12 CATEGORIES WITH UNIQUE IMAGES (sortOrder 1-12) ---
  { name: 'Living Room', slug: 'living-room', imageUrl: '/images/categories/living-room.png', isActive: true, sortOrder: 1, parentSlug: null },
  { name: 'Bedroom', slug: 'bedroom', imageUrl: '/images/categories/bedroom.png', isActive: true, sortOrder: 2, parentSlug: null },
  { name: 'Dining Room', slug: 'dining-room', imageUrl: '/images/categories/2.png', isActive: true, sortOrder: 3, parentSlug: null },
  { name: 'TV Console', slug: 'tv-console', imageUrl: '/images/categories/tv-console.png', isActive: true, sortOrder: 4, parentSlug: null },
  { name: 'Office', slug: 'office-furniture', imageUrl: '/images/categories/4.png', isActive: true, sortOrder: 5, parentSlug: null },
  { name: 'Bathroom', slug: 'bathroom', imageUrl: '/images/categories/6.png', isActive: true, sortOrder: 6, parentSlug: null },
  { name: 'Beds', slug: 'bedroom-beds', imageUrl: '/images/categories/1.png', isActive: true, sortOrder: 7, parentSlug: 'bedroom' },
  { name: 'Sofas', slug: 'living-room-sofas', imageUrl: '/images/categories/living-room-sofas.png', isActive: true, sortOrder: 8, parentSlug: 'living-room' },
  { name: 'Chairs', slug: 'living-room-chairs', imageUrl: '/images/categories/living-room-chairs.png', isActive: true, sortOrder: 9, parentSlug: 'living-room' },
  { name: 'Coffee & Side Tables', slug: 'living-room-tables', imageUrl: '/images/categories/living-room-tables.png', isActive: true, sortOrder: 10, parentSlug: 'living-room' },
  { name: 'Bar Furniture', slug: 'dining-bar', imageUrl: '/images/categories/3.png', isActive: true, sortOrder: 11, parentSlug: 'dining-room' },
  { name: 'Storage', slug: 'dining-storage', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 12, parentSlug: 'dining-room' },
  { name: 'Couch', slug: 'living-room-couch', imageUrl: '/images/categories/classic-couch.png', isActive: true, sortOrder: 13, parentSlug: 'living-room' },
  { name: 'Coffee Table', slug: 'coffee-table', imageUrl: '/images/categories/coffee-table.png', isActive: true, sortOrder: 14, parentSlug: 'living-room-tables' },

  // --- REST OF THE CATEGORIES ---
  // Living Room Subcategories
  { name: 'Teak Sofas', slug: 'teak-sofas', imageUrl: '/images/categories/living-room-sofas.png', isActive: true, sortOrder: 111, parentSlug: 'living-room-sofas' },
  { name: 'Full cushion sofas', slug: 'full-cushion-sofas', imageUrl: '/images/categories/full-cushion-sofas.png', isActive: true, sortOrder: 112, parentSlug: 'living-room-sofas' },
  { name: 'Corner Sofa', slug: 'corner-sofa', imageUrl: '/images/categories/living-room-sofas.png', isActive: true, sortOrder: 113, parentSlug: 'living-room-sofas' },
  { name: 'Relaxing Chairs', slug: 'relaxing-chairs', imageUrl: '/images/categories/living-room-chairs.png', isActive: true, sortOrder: 121, parentSlug: 'living-room-chairs' },
  { name: 'Bar Chairs', slug: 'bar-chairs', imageUrl: '/images/categories/bar-chairs.png', isActive: true, sortOrder: 122, parentSlug: 'living-room-chairs' },
  { name: 'Wing Chairs', slug: 'wing-chairs', imageUrl: '/images/categories/living-room-chairs.png', isActive: true, sortOrder: 123, parentSlug: 'living-room-chairs' },
  { name: 'Veranda Chairs', slug: 'veranda-chairs', imageUrl: '/images/categories/living-room-chairs.png', isActive: true, sortOrder: 124, parentSlug: 'living-room-chairs' },
  { name: 'Coffee Table', slug: 'coffee-table', imageUrl: '/images/categories/coffee-table.png', isActive: true, sortOrder: 131, parentSlug: 'living-room-tables' },
  { name: 'Steel & Granite', slug: 'steel-granite', imageUrl: '/images/categories/living-room-tables.png', isActive: true, sortOrder: 132, parentSlug: 'living-room-tables' },
  { name: 'Stools', slug: 'stools', imageUrl: '/images/categories/living-room-tables.png', isActive: true, sortOrder: 133, parentSlug: 'living-room-tables' },
  { name: 'Round Stools', slug: 'round-stools', imageUrl: '/images/categories/living-room-tables.png', isActive: true, sortOrder: 134, parentSlug: 'living-room-tables' },
  { name: 'Console Tables', slug: 'console-tables', imageUrl: '/images/categories/console-tables.png', isActive: true, sortOrder: 135, parentSlug: 'living-room-tables' },
  { name: 'Couch', slug: 'living-room-couch', imageUrl: '/images/categories/classic-couch.png', isActive: true, sortOrder: 140, parentSlug: 'living-room' },
  { name: 'Classic couch', slug: 'classic-couch', imageUrl: '/images/categories/classic-couch.png', isActive: true, sortOrder: 141, parentSlug: 'living-room-couch' },
  { name: 'Modern couch', slug: 'modern-couch', imageUrl: '/images/categories/classic-couch.png', isActive: true, sortOrder: 142, parentSlug: 'living-room-couch' },

  // Bedroom Subcategories
  { name: 'Beds', slug: 'bedroom-beds', imageUrl: '/images/categories/bedroom-beds.png', isActive: true, sortOrder: 210, parentSlug: 'bedroom' },
  { name: 'Teak Beds', slug: 'teak-beds', imageUrl: '/images/categories/bedroom-beds.png', isActive: true, sortOrder: 211, parentSlug: 'bedroom-beds' },
  { name: 'Mahogany Beds', slug: 'mahogany-beds', imageUrl: '/images/categories/bedroom-beds.png', isActive: true, sortOrder: 212, parentSlug: 'bedroom-beds' },
  { name: 'Platform Beds', slug: 'platform-beds', imageUrl: '/images/categories/bedroom-beds.png', isActive: true, sortOrder: 213, parentSlug: 'bedroom-beds' },
  { name: 'Wardrobes', slug: 'bedroom-wardrobes', imageUrl: '/images/categories/bedroom-wardrobes.png', isActive: true, sortOrder: 220, parentSlug: 'bedroom' },
  { name: '2-Door Wardrobes', slug: '2-door-wardrobes', imageUrl: '/images/categories/bedroom-wardrobes.png', isActive: true, sortOrder: 221, parentSlug: 'bedroom-wardrobes' },
  { name: '3-Door Wardrobes', slug: '3-door-wardrobes', imageUrl: '/images/categories/bedroom-wardrobes.png', isActive: true, sortOrder: 222, parentSlug: 'bedroom-wardrobes' },
  { name: 'Sliding Door Wardrobes', slug: 'sliding-door-wardrobes', imageUrl: '/images/categories/bedroom-wardrobes.png', isActive: true, sortOrder: 223, parentSlug: 'bedroom-wardrobes' },
  { name: 'Dressers & Chests', slug: 'bedroom-dressers', imageUrl: '/images/categories/bedroom-dressers.png', isActive: true, sortOrder: 230, parentSlug: 'bedroom' },
  { name: 'Dressing Tables', slug: 'dressing-tables', imageUrl: '/images/categories/dressing-tables.png', isActive: true, sortOrder: 231, parentSlug: 'bedroom-dressers' },
  { name: 'Chest of Drawers', slug: 'chest-of-drawers', imageUrl: '/images/categories/bedroom-dressers.png', isActive: true, sortOrder: 232, parentSlug: 'bedroom-dressers' },
  { name: 'Nightstands', slug: 'nightstands', imageUrl: '/images/categories/bedroom-dressers.png', isActive: true, sortOrder: 233, parentSlug: 'bedroom-dressers' },
  { name: 'Mattresses', slug: 'bedroom-mattresses', imageUrl: '/images/categories/bedroom-mattresses.png', isActive: true, sortOrder: 240, parentSlug: 'bedroom' },
  { name: 'Spring Mattresses', slug: 'spring-mattresses', imageUrl: '/images/categories/bedroom-mattresses.png', isActive: true, sortOrder: 241, parentSlug: 'bedroom-mattresses' },
  { name: 'Foam Mattresses', slug: 'foam-mattresses', imageUrl: '/images/categories/bedroom-mattresses.png', isActive: true, sortOrder: 242, parentSlug: 'bedroom-mattresses' },

  // Dining Room Subcategories
  { name: 'Dining Tables', slug: 'dining-tables', imageUrl: '/images/categories/dining-tables.png', isActive: true, sortOrder: 310, parentSlug: 'dining-room' },
  { name: '4-Seater Tables', slug: '4-seater-tables', imageUrl: '/images/categories/dining-tables.png', isActive: true, sortOrder: 311, parentSlug: 'dining-tables' },
  { name: '6-Seater Tables', slug: '6-seater-tables', imageUrl: '/images/categories/dining-tables.png', isActive: true, sortOrder: 312, parentSlug: 'dining-tables' },
  { name: '8-Seater Tables', slug: '8-seater-tables', imageUrl: '/images/categories/dining-tables.png', isActive: true, sortOrder: 313, parentSlug: 'dining-tables' },
  { name: 'Dining Chairs', slug: 'dining-chairs', imageUrl: '/images/categories/dining-chairs.png', isActive: true, sortOrder: 320, parentSlug: 'dining-room' },
  { name: 'Wooden Chairs', slug: 'wooden-chairs', imageUrl: '/images/categories/dining-chairs.png', isActive: true, sortOrder: 321, parentSlug: 'dining-chairs' },
  { name: 'Upholstered Chairs', slug: 'upholstered-chairs', imageUrl: '/images/categories/dining-chairs.png', isActive: true, sortOrder: 322, parentSlug: 'dining-chairs' },
  { name: 'Benches', slug: 'benches', imageUrl: '/images/categories/benches.png', isActive: true, sortOrder: 323, parentSlug: 'dining-chairs' },
  { name: 'Sideboards', slug: 'sideboards', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 331, parentSlug: 'dining-storage' },
  { name: 'Display Cabinets', slug: 'display-cabinets', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 332, parentSlug: 'dining-storage' },
  { name: 'Buffets', slug: 'buffets', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 333, parentSlug: 'dining-storage' },
  { name: 'Bar Stools', slug: 'bar-stools', imageUrl: '/images/categories/3.png', isActive: true, sortOrder: 341, parentSlug: 'dining-bar' },
  { name: 'Bar Cabinets', slug: 'bar-cabinets', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 342, parentSlug: 'dining-bar' },

  // TV Console Subcategories
  { name: 'TV Stands', slug: 'tv-stands', imageUrl: '/images/categories/tv-stands.png', isActive: true, sortOrder: 410, parentSlug: 'tv-console' },
  { name: 'Modern TV Stands', slug: 'modern-tv-stands', imageUrl: '/images/categories/tv-stands.png', isActive: true, sortOrder: 411, parentSlug: 'tv-stands' },
  { name: 'Classic TV Stands', slug: 'classic-tv-stands', imageUrl: '/images/categories/tv-stands.png', isActive: true, sortOrder: 412, parentSlug: 'tv-stands' },
  { name: 'Wall-mounted Units', slug: 'wall-mounted-units', imageUrl: '/images/categories/tv-stands.png', isActive: true, sortOrder: 413, parentSlug: 'tv-stands' },
  { name: 'Media Storage', slug: 'media-storage', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 420, parentSlug: 'tv-console' },
  { name: 'Media Consoles', slug: 'media-consoles', imageUrl: '/images/categories/console-tables.png', isActive: true, sortOrder: 421, parentSlug: 'media-storage' },
  { name: 'CD/DVD Racks', slug: 'cd-dvd-racks', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 422, parentSlug: 'media-storage' },
  { name: 'Display', slug: 'tv-display', imageUrl: '/images/categories/tv-stands.png', isActive: true, sortOrder: 430, parentSlug: 'tv-console' },
  { name: 'Shelving Units', slug: 'shelving-units', imageUrl: '/images/categories/tv-stands.png', isActive: true, sortOrder: 431, parentSlug: 'tv-display' },
  { name: 'Bookcases', slug: 'bookcases', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 432, parentSlug: 'tv-display' },
  { name: 'Accessories', slug: 'tv-accessories', imageUrl: '/images/categories/decor.png', isActive: true, sortOrder: 440, parentSlug: 'tv-console' },
  { name: 'Cable Management', slug: 'cable-management', imageUrl: '/images/categories/decor.png', isActive: true, sortOrder: 441, parentSlug: 'tv-accessories' },
  { name: 'Lighting', slug: 'lighting', imageUrl: '/images/categories/decor.png', isActive: true, sortOrder: 442, parentSlug: 'tv-accessories' },

  // Office Subcategories
  { name: 'Office Desks', slug: 'office-desks', imageUrl: '/images/categories/4.png', isActive: true, sortOrder: 511, parentSlug: 'office-furniture' },
  { name: 'Office Chairs', slug: 'office-chairs', imageUrl: '/images/categories/living-room-chairs.png', isActive: true, sortOrder: 512, parentSlug: 'office-furniture' },
  { name: 'Filing Cabinets', slug: 'filing-cabinets', imageUrl: '/images/categories/bar-cabinets.png', isActive: true, sortOrder: 513, parentSlug: 'office-furniture' },
];
