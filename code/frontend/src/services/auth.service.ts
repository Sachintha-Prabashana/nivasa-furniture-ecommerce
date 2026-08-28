import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  type User as FirebaseUser,
  type Unsubscribe,
} from 'firebase/auth';
import { auth } from './firebase.config';

/**
 * Auth Service — Pure Firebase Authentication SDK calls.
 * No business logic. No Firestore. No state management.
 */

/** Create a new Firebase Auth user with email and password. */
export async function createAuthUser(
  email: string,
  password: string
): Promise<FirebaseUser> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  return credential.user;
}

/** Sign in an existing Firebase Auth user with email and password. */
export async function signInAuthUser(
  email: string,
  password: string
): Promise<FirebaseUser> {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

/** Sign out the currently authenticated user. */
export async function signOutAuthUser(): Promise<void> {
  await signOut(auth);
}

/** Subscribe to Firebase auth state changes. Returns an unsubscribe function. */
export function onAuthStateChanged(
  callback: (user: FirebaseUser | null) => void
): Unsubscribe {
  return firebaseOnAuthStateChanged(auth, callback);
}

/** Get the currently signed-in Firebase Auth user (synchronous snapshot). */
export function getCurrentFirebaseUser(): FirebaseUser | null {
  return auth.currentUser;
}
