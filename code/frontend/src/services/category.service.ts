import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
  where,
  limit,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase.config';
import type {
  Category,
  CreateCategoryData,
  UpdateCategoryData,
} from '../types/category.types';

/**
 * Category Service — Pure Firestore SDK calls for the `categories` collection.
 * No business logic. No state management.
 */

const categoriesRef = collection(db, COLLECTIONS.CATEGORIES);

/** Fetch all categories ordered by sortOrder. */
export async function getAllCategoryDocs(limitCount?: number): Promise<Category[]> {
  const constraints: any[] = [orderBy('sortOrder', 'asc')];
  if (limitCount) constraints.push(limit(limitCount));
  
  const q = query(categoriesRef, ...constraints);
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Category[];
}

/** Fetch only active categories ordered by sortOrder. */
export async function getActiveCategoryDocs(limitCount?: number): Promise<Category[]> {
  const constraints: any[] = [
    where('isActive', '==', true),
    orderBy('sortOrder', 'asc')
  ];
  if (limitCount) constraints.push(limit(limitCount));
  
  const q = query(categoriesRef, ...constraints);
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Category[];
}

/** Fetch a single category by ID. Returns null if not found. */
export async function getCategoryDoc(id: string): Promise<Category | null> {
  const docRef = doc(db, COLLECTIONS.CATEGORIES, id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) return null;

  return { id: snapshot.id, ...snapshot.data() } as Category;
}

/** Fetch a single category by slug. Returns null if not found. */
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const q = query(categoriesRef, where('slug', '==', slug));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) return null;
  
  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as Category;
}

/** Create a new category document. Returns the new document ID. */
export async function createCategoryDoc(
  data: CreateCategoryData
): Promise<string> {
  const docRef = await addDoc(categoriesRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

/** Update specific fields on a category document. */
export async function updateCategoryDoc(
  id: string,
  data: UpdateCategoryData
): Promise<void> {
  const docRef = doc(db, COLLECTIONS.CATEGORIES, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/** Delete a category document permanently. */
export async function deleteCategoryDoc(id: string): Promise<void> {
  const docRef = doc(db, COLLECTIONS.CATEGORIES, id);
  await deleteDoc(docRef);
}
