import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as orderService from '../services/order.service';
import type { Order, OrderStatus } from '../types/order.types';

export const orderKeys = {
  all: ['orders'] as const,
  user: (userId: string) => ['orders', 'user', userId] as const,
};

/** Query hook to fetch all orders (Admin only) */
export function useAllOrders() {
  return useQuery({
    queryKey: orderKeys.all,
    queryFn: () => orderService.getAllOrders(),
  });
}

/** Query hook to fetch orders for a specific user */
export function useUserOrders(customerId: string) {
  return useQuery({
    queryKey: orderKeys.user(customerId),
    queryFn: () => orderService.getUserOrders(customerId),
    enabled: !!customerId, // Only run if customerId is provided
  });
}

/** Mutation hook to create a new order */
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<Order, 'id' | 'createdAt'>) => orderService.createOrder(data),
    onSuccess: (_, variables) => {
      // Invalidate both the global orders list and the specific user's orders list
      queryClient.invalidateQueries({ queryKey: orderKeys.all });
      queryClient.invalidateQueries({ queryKey: orderKeys.user(variables.customerId) });
    },
  });
}

/** Mutation hook to update order status (Admin) */
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ docId, status }: { docId: string; status: OrderStatus }) => 
      orderService.updateOrderStatus(docId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.all });
      // We don't necessarily know the customerId here to invalidate their specific cache,
      // but if a user refetches their dashboard it will eventually be updated, 
      // or we can invalidate all user orders if absolutely necessary.
      // queryClient.invalidateQueries({ queryKey: ['orders', 'user'] });
    },
  });
}
