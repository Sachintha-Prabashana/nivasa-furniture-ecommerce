import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import * as authController from '../controllers/auth.controller';
import { useAuthStore } from '../stores/auth.store';
import { UserRole } from '../types/user.types';
import { PATHS } from '../routes/routePaths';
import type { LoginFormData, RegisterFormData } from '../validation/auth.validation';

/**
 * Auth Hooks — React Query mutations that call the auth controller
 * and sync results to the Zustand auth store.
 */

// ─── useLogin ────────────────────────────────────────────────
export function useLogin() {
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: (data: LoginFormData) => authController.loginUser(data),
    onSuccess: (result) => {
      setUser(result.user);

      // Route based on role
      if (result.user.role === UserRole.ADMIN) {
        navigate(PATHS.ADMIN, { replace: true });
      } else {
        navigate(PATHS.HOME, { replace: true });
      }
    },
  });
}

// ─── useRegister ─────────────────────────────────────────────
export function useRegister() {
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: (data: RegisterFormData) => authController.registerCustomer(data),
    onSuccess: (result) => {
      setUser(result.user);
      navigate(PATHS.HOME, { replace: true });
    },
  });
}

// ─── useLogout ───────────────────────────────────────────────
export function useLogout() {
  const navigate = useNavigate();
  const clearUser = useAuthStore((s) => s.clearUser);

  return useMutation({
    mutationFn: () => authController.logoutUser(),
    onSuccess: () => {
      clearUser();
      navigate(PATHS.HOME, { replace: true });
    },
  });
}

// ─── useCurrentUser (Zustand selector, not a React Query hook) ──
export function useCurrentUser() {
  return useAuthStore((s) => s.user);
}

export function useIsAuthenticated() {
  return useAuthStore((s) => s.user !== null);
}

export function useIsAdmin() {
  return useAuthStore((s) => s.user?.role === UserRole.ADMIN);
}
