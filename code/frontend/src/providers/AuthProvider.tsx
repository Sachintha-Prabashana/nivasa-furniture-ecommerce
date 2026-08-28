import { useEffect, type ReactNode } from 'react';
import { onAuthStateChanged } from '../services/auth.service';
import { getUserDoc } from '../services/user.service';
import { useAuthStore } from '../stores/auth.store';

/**
 * AuthProvider — Subscribes to Firebase Auth state changes and syncs
 * the authenticated user's Firestore profile into the Zustand store.
 *
 * Must wrap the entire app (inside BrowserRouter so navigation works).
 */

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const setUser = useAuthStore((s) => s.setUser);
  const clearUser = useAuthStore((s) => s.clearUser);
  const setLoading = useAuthStore((s) => s.setLoading);
  const setInitialized = useAuthStore((s) => s.setInitialized);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  useEffect(() => {
    setLoading(true);

    const unsubscribe = onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch full user profile from Firestore
          const userProfile = await getUserDoc(firebaseUser.uid);
          if (userProfile && userProfile.isActive) {
            setUser(userProfile);
          } else {
            // User exists in Auth but not in Firestore or is deactivated
            clearUser();
          }
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
          clearUser();
        }
      } else {
        clearUser();
      }

      if (!isInitialized) {
        setInitialized();
      }
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <>{children}</>;
}
