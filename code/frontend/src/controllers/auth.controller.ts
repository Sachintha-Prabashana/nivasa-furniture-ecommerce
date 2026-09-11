import { FirebaseError } from 'firebase/app';
import * as authService from '../services/auth.service';
import * as userService from '../services/user.service';
import { UserRole, type User } from '../types/user.types';
import type { LoginFormData, RegisterFormData } from '../validation/auth.validation';

/**
 * Auth Controller — Business logic layer between pages and Firebase services.
 * Orchestrates Auth + Firestore operations, handles error mapping, and
 * transforms data for the UI layer.
 */

// ─── Error Messages ──────────────────────────────────────────
const AUTH_ERROR_MAP: Record<string, string> = {
  'auth/user-not-found': 'No account found with this email address.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Invalid email or password. Please try again.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password is too weak. Please use a stronger password.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Please check your connection.',
  'auth/invalid-email': 'Please enter a valid email address.',
};

function getFirebaseErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return AUTH_ERROR_MAP[error.code] ?? 'An unexpected error occurred. Please try again.';
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred. Please try again.';
}

// ─── Register Customer ───────────────────────────────────────
export interface RegisterResult {
  user: User;
}

export async function registerCustomer(
  data: RegisterFormData
): Promise<RegisterResult> {
  try {
    // 1. Create Firebase Auth user
    const firebaseUser = await authService.createAuthUser(data.email, data.password);

    // 2. Create Firestore user profile with CUSTOMER role
    await userService.createUserDoc(firebaseUser.uid, {
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: UserRole.CUSTOMER,
      isActive: true,
    });

    // 3. Fetch the created profile
    const userProfile = await userService.getUserDoc(firebaseUser.uid);
    if (!userProfile) {
      throw new Error('Failed to create user profile.');
    }

    return { user: userProfile };
  } catch (error) {
    throw new Error(getFirebaseErrorMessage(error), { cause: error });
  }
}

// ─── Login ───────────────────────────────────────────────────
export interface LoginResult {
  user: User;
}

export async function loginUser(
  data: LoginFormData
): Promise<LoginResult> {
  try {
    // 1. Sign in with Firebase Auth
    const firebaseUser = await authService.signInAuthUser(data.email, data.password);

    // 2. Fetch Firestore user profile (role, name, etc.)
    const userProfile = await userService.getUserDoc(firebaseUser.uid);
    if (!userProfile) {
      // Auth user exists but no Firestore profile — edge case
      await authService.signOutAuthUser();
      throw new Error('Account profile not found. Please contact support.');
    }

    // 3. Check if user is active
    if (!userProfile.isActive) {
      await authService.signOutAuthUser();
      throw new Error('Your account has been deactivated. Please contact support.');
    }

    return { user: userProfile };
  } catch (error) {
    // Re-throw our custom errors as-is
    if (error instanceof Error && !('code' in error)) {
      throw error;
    }
    throw new Error(getFirebaseErrorMessage(error), { cause: error });
  }
}

// ─── Logout ──────────────────────────────────────────────────
export async function logoutUser(): Promise<void> {
  try {
    await authService.signOutAuthUser();
  } catch (error) {
    throw new Error(getFirebaseErrorMessage(error), { cause: error });
  }
}

// ─── Fetch Current User Profile ──────────────────────────────
export async function fetchCurrentUserProfile(): Promise<User | null> {
  const firebaseUser = authService.getCurrentFirebaseUser();
  if (!firebaseUser) return null;

  return userService.getUserDoc(firebaseUser.uid);
}

// ─── Create Admin User (Admin-only operation) ────────────────
export async function createAdminUser(
  data: RegisterFormData
): Promise<RegisterResult> {
  try {
    // 1. Create Firebase Auth user
    const firebaseUser = await authService.createAuthUser(data.email, data.password);

    // 2. Create Firestore user profile with ADMIN role
    await userService.createUserDoc(firebaseUser.uid, {
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: UserRole.ADMIN,
      isActive: true,
    });

    // 3. Fetch the created profile
    const userProfile = await userService.getUserDoc(firebaseUser.uid);
    if (!userProfile) {
      throw new Error('Failed to create admin profile.');
    }

    return { user: userProfile };
  } catch (error) {
    throw new Error(getFirebaseErrorMessage(error), { cause: error });
  }
}
