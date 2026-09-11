import { create } from 'zustand';
import { type User, UserRole } from '../types/user.types';

// ─── Store State ─────────────────────────────────────────────
interface AuthState {
  user: User | null;
  isLoading: boolean;
  isInitialized: boolean; // true after first auth state check completes
}

// ─── Store Actions ───────────────────────────────────────────
interface AuthActions {
  setUser: (user: User) => void;
  clearUser: () => void;
  setLoading: (isLoading: boolean) => void;
  setInitialized: () => void;
}

// ─── Derived Getters ─────────────────────────────────────────
interface AuthGetters {
  isAuthenticated: boolean;
  isAdmin: boolean;
  isCustomer: boolean;
}

export type AuthStore = AuthState & AuthActions & AuthGetters;

// ─── Store ───────────────────────────────────────────────────
export const useAuthStore = create<AuthStore>((set, get) => ({
  // State
  user: null,
  isLoading: true,
  isInitialized: false,

  // Derived (computed via get())
  get isAuthenticated() {
    return get().user !== null;
  },
  get isAdmin() {
    return get().user?.role === UserRole.ADMIN;
  },
  get isCustomer() {
    return get().user?.role === UserRole.CUSTOMER;
  },

  // Actions
  setUser: (user) => set({ user, isLoading: false }),
  clearUser: () => set({ user: null, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  setInitialized: () => set({ isInitialized: true, isLoading: false }),
}));
