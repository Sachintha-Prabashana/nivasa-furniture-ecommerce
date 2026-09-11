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
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase.config';
import type { Banner } from '../types/banner.types';

const bannersRef = collection(db, COLLECTIONS.BANNERS);

export async function getAllBannerDocs(): Promise<Banner[]> {
  const q = query(bannersRef, orderBy('order', 'asc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Banner[];
}

export async function getBannerDoc(id: string): Promise<Banner | null> {
  const docRef = doc(db, COLLECTIONS.BANNERS, id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) return null;

  return { id: snapshot.id, ...snapshot.data() } as Banner;
}

export async function createBannerDoc(
  data: Omit<Banner, 'id'>
): Promise<string> {
  const docRef = await addDoc(bannersRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateBannerDoc(
  id: string,
  data: Partial<Omit<Banner, 'id'>>
): Promise<void> {
  const docRef = doc(db, COLLECTIONS.BANNERS, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteBannerDoc(id: string): Promise<void> {
  const docRef = doc(db, COLLECTIONS.BANNERS, id);
  await deleteDoc(docRef);
}
