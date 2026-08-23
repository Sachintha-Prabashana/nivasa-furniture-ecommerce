import type { Banner } from '../types/banner.types';

export const mockBanners: Banner[] = [
  {
    id: 'bn-1',
    title: 'Summer Collection 2026',
    subtitle: 'Up to 40% off on all outdoor furniture',
    imageUrl: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&q=80&w=1920&h=1080&fm=webp',
    mobileImageUrl: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&q=80&w=1080&h=1350&fm=webp',
    linkUrl: '/category/outdoor',
    type: 'hero',
    isActive: true,
    order: 1,
  },
  {
    id: 'bn-2',
    title: 'Modern Living Room Sets',
    subtitle: 'Redefine your space with our curated sets',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1920&h=1080&fm=webp',
    linkUrl: '/category/living-room',
    type: 'hero',
    isActive: true,
    order: 2,
  },
  {
    id: 'bn-3',
    title: 'Free Shipping Weekend',
    subtitle: 'On all orders above 50,000 LKR',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1600&h=500&fm=webp',
    linkUrl: '/promotions',
    type: 'promotional',
    isActive: false,
    order: 3,
  },
];
