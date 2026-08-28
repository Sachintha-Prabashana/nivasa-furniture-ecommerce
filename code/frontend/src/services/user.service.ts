import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase.config';
import type { User, CreateUserData, UpdateUserData } from '../types/user.types';

/**
 * User Service — Pure Firestore SDK calls for the `users` collection.
 * No business logic. No auth. No state management.
 */

const usersRef = collection(db, COLLECTIONS.USERS);

/** Create a user profile document in Firestore (uses Auth UID as document ID). */
export async function createUserDoc(
  uid: string,
  data: Omit<CreateUserData, 'uid'>
): Promise<void> {
  const userDocRef = doc(db, COLLECTIONS.USERS, uid);
  await setDoc(userDocRef, {
    ...data,
    uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

/** Fetch a single user document by UID. Returns null if not found. */
export async function getUserDoc(uid: string): Promise<User | null> {
  const userDocRef = doc(db, COLLECTIONS.USERS, uid);
  const snapshot = await getDoc(userDocRef);

  if (!snapshot.exists()) return null;

  return { id: snapshot.id, ...snapshot.data() } as User;
}

/** Fetch all user documents, ordered by createdAt descending. */
export async function getAllUserDocs(): Promise<User[]> {
  const q = query(usersRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as User[];
}

/** Update specific fields on a user document. */
export async function updateUserDoc(
  uid: string,
  data: UpdateUserData
): Promise<void> {
  const userDocRef = doc(db, COLLECTIONS.USERS, uid);
  await updateDoc(userDocRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}
