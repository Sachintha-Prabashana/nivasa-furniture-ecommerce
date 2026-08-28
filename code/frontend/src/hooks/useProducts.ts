import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as productController from '../controllers/product.controller';
import type { ProductFormData } from '../validation/product.validation';

/**
 * Product Hooks — React Query hooks that call the product controller.
 * Handles caching, invalidation, and query state.
 */

// ─── Query Keys ──────────────────────────────────────────────
export const productKeys = {
  all: ['products'] as const,
  detail: (id: string) => ['products', id] as const,
};

// ─── useProducts (all, for storefront and admin) ─────────────
export function useProducts() {
  return useQuery({
    queryKey: productKeys.all,
    queryFn: () => productController.getAllProducts(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// ─── useProductById ──────────────────────────────────────────
export function useProductById(id: string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productController.getProductById(id),
    enabled: !!id,
  });
}

// ─── useCreateProduct ────────────────────────────────────────
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProductFormData) => productController.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}

// ─── useUpdateProduct ────────────────────────────────────────
export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ProductFormData> }) =>
      productController.updateProduct(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.id) });
    },
  });
}

// ─── useDeleteProduct ────────────────────────────────────────
export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => productController.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}
