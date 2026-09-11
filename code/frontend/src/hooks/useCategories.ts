import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as categoryController from '../controllers/category.controller';
import type { CategoryFormData } from '../validation/category.validation';

/**
 * Category Hooks — React Query hooks that call the category controller.
 * Handles caching, invalidation, and optimistic UI patterns.
 */

// ─── Query Keys ──────────────────────────────────────────────
export const categoryKeys = {
  all: ['categories'] as const,
  active: ['categories', 'active'] as const,
  detail: (id: string) => ['categories', id] as const,
};

// ─── useCategories (all, for admin) ──────────────────────────
export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: () => categoryController.getAllCategories(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// ─── useActiveCategories (for storefront) ────────────────────
export function useActiveCategories() {
  return useQuery({
    queryKey: categoryKeys.active,
    queryFn: () => categoryController.getActiveCategories(),
    staleTime: 1000 * 60 * 5,
  });
}

// ─── useCategoryById ─────────────────────────────────────────
export function useCategoryById(id: string) {
  return useQuery({
    queryKey: categoryKeys.detail(id),
    queryFn: () => categoryController.getCategoryById(id),
    enabled: !!id,
  });
}

// ─── useCreateCategory ───────────────────────────────────────
export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CategoryFormData) => categoryController.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      queryClient.invalidateQueries({ queryKey: categoryKeys.active });
    },
  });
}

// ─── useUpdateCategory ───────────────────────────────────────
export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CategoryFormData> }) =>
      categoryController.updateCategory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      queryClient.invalidateQueries({ queryKey: categoryKeys.active });
    },
  });
}

// ─── useDeleteCategory ───────────────────────────────────────
export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => categoryController.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      queryClient.invalidateQueries({ queryKey: categoryKeys.active });
    },
  });
}

// ─── useToggleCategoryStatus ─────────────────────────────────
export function useToggleCategoryStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, currentStatus }: { id: string; currentStatus: boolean }) =>
      categoryController.toggleCategoryStatus(id, currentStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      queryClient.invalidateQueries({ queryKey: categoryKeys.active });
    },
  });
}
