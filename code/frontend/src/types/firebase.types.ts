import type { Timestamp } from 'firebase/firestore';

/**
 * Represents the standard timestamp fields added by Firestore.
 * Used as a mixin for all Firestore document types.
 */
export interface FirestoreTimestamps {
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Utility type that adds an `id` field to any Firestore document type.
 * Used when reading documents from Firestore (doc.id + doc.data()).
 */
export type WithId<T> = T & { id: string };

/**
 * Represents the shape of data when creating a new Firestore document.
 * Omits `id` and timestamp fields since they are auto-generated.
 */
export type CreateData<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Represents the shape of data when updating an existing Firestore document.
 * All fields are optional except the ones you want to change.
 */
export type UpdateData<T> = Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt'>>;
