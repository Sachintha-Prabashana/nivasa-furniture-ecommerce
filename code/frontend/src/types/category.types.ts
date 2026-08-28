import type { Timestamp } from 'firebase/firestore';

// ─── Category Document (Firestore shape) ─────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  parentId: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: Timestamp | string;
  updatedAt: Timestamp | string;
}

// ─── Data shapes for create / update operations ──────────────
export type CreateCategoryData = Omit<Category, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateCategoryData = Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt'>>;
