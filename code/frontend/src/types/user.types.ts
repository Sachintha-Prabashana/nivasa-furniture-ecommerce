import type { Timestamp } from 'firebase/firestore';

// ─── Role Enum ────────────────────────────────────────────────
export const UserRole = {
  CUSTOMER: 'CUSTOMER',
  ADMIN: 'ADMIN',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

// ─── User Document (Firestore shape) ─────────────────────────
export interface User {
  id: string;
  uid: string; // Firebase Auth UID — matches document ID
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Timestamp | string;
  updatedAt: Timestamp | string;
}

// ─── Data shapes for create / update operations ──────────────
export type CreateUserData = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateUserData = Partial<Omit<User, 'id' | 'uid' | 'createdAt' | 'updatedAt'>>;
