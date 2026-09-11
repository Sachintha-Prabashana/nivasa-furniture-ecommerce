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
  where
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase.config';
import type { Product } from '../types/product.types';

/**
 * Product Service — Pure Firestore SDK calls for the `products` collection.
 * No business logic. No state management.
 */

const productsRef = collection(db, COLLECTIONS.PRODUCTS);

/** Fetch all products ordered by createdAt descending. */
export async function getAllProductDocs(): Promise<Product[]> {
  const q = query(productsRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];
}



/** Fetch products marked as new arrivals. */
export async function getNewArrivalProducts(): Promise<Product[]> {
  const q = query(productsRef, where('isNewArrival', '==', true));
  const snapshot = await getDocs(q);

  const products = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];

  return products.sort((a, b) => {
    // Handle both Firestore Timestamp (has toMillis) and ISO string
    const timeA = a.createdAt ? (typeof (a.createdAt as any).toMillis === 'function' ? (a.createdAt as any).toMillis() : new Date(a.createdAt).getTime()) : 0;
    const timeB = b.createdAt ? (typeof (b.createdAt as any).toMillis === 'function' ? (b.createdAt as any).toMillis() : new Date(b.createdAt).getTime()) : 0;
    return timeB - timeA;
  });
}

/** Fetch products by category ID. */
export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  const q = query(productsRef, where('categoryId', '==', categoryId));
  const snapshot = await getDocs(q);

  const products = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];
  
  return products.sort((a, b) => {
    const timeA = a.createdAt ? (typeof (a.createdAt as any).toMillis === 'function' ? (a.createdAt as any).toMillis() : new Date(a.createdAt).getTime()) : 0;
    const timeB = b.createdAt ? (typeof (b.createdAt as any).toMillis === 'function' ? (b.createdAt as any).toMillis() : new Date(b.createdAt).getTime()) : 0;
    return timeB - timeA;
  });
}

/** Fetch products marked as fav collection. */
export async function getFavProducts(): Promise<Product[]> {
  const q = query(productsRef, where('isFav', '==', true));
  const snapshot = await getDocs(q);

  const products = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];
  
  return products.sort((a, b) => {
    // Handle both Firestore Timestamp (has toMillis) and ISO string
    const timeA = a.createdAt ? (typeof (a.createdAt as any).toMillis === 'function' ? (a.createdAt as any).toMillis() : new Date(a.createdAt).getTime()) : 0;
    const timeB = b.createdAt ? (typeof (b.createdAt as any).toMillis === 'function' ? (b.createdAt as any).toMillis() : new Date(b.createdAt).getTime()) : 0;
    return timeB - timeA;
  });
}

/** Fetch a single product by ID. Returns null if not found. */
export async function getProductDoc(id: string): Promise<Product | null> {
  const docRef = doc(db, COLLECTIONS.PRODUCTS, id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) return null;

  return { id: snapshot.id, ...snapshot.data() } as Product;
}

/** Create a new product document. Returns the new document ID. */
export async function createProductDoc(
  data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const docRef = await addDoc(productsRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

/** Update specific fields on a product document. */
export async function updateProductDoc(
  id: string,
  data: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<void> {
  const docRef = doc(db, COLLECTIONS.PRODUCTS, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/** Delete a product document permanently. */
export async function deleteProductDoc(id: string): Promise<void> {
  const docRef = doc(db, COLLECTIONS.PRODUCTS, id);
  await deleteDoc(docRef);
}
