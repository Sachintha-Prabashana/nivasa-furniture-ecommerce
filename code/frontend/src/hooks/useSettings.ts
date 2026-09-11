import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as settingsController from '../controllers/settings.controller';
import type { 
  GeneralSettingsFormData,
  ShippingSettingsFormData,
  PaymentSettingsFormData,
  NotificationSettingsFormData
} from '../validation/settings.validation';

export const settingsKeys = {
  all: ['settings'] as const,
  general: ['settings', 'general'] as const,
};

/** Query hook to fetch general settings. */
export function useGeneralSettings() {
  return useQuery({
    queryKey: settingsKeys.general,
    queryFn: () => settingsController.getGeneralSettings(),
    staleTime: 1000 * 60 * 10, // 10 minutes cache
  });
}

/** Mutation hook to update general settings. */
export function useUpdateGeneralSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: GeneralSettingsFormData) =>
      settingsController.updateGeneralSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: settingsKeys.general });
    },
  });
}

// ─── Shipping Settings ───────────────────────────────────────

export function useShippingSettings() {
  return useQuery({
    queryKey: ['settings', 'shipping'],
    queryFn: () => settingsController.getShippingSettings(),
    staleTime: 1000 * 60 * 10,
  });
}

export function useUpdateShippingSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ShippingSettingsFormData) =>
      settingsController.updateShippingSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings', 'shipping'] });
    },
  });
}

// ─── Payment Settings ────────────────────────────────────────

export function usePaymentSettings() {
  return useQuery({
    queryKey: ['settings', 'payment'],
    queryFn: () => settingsController.getPaymentSettings(),
    staleTime: 1000 * 60 * 10,
  });
}

export function useUpdatePaymentSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: PaymentSettingsFormData) =>
      settingsController.updatePaymentSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings', 'payment'] });
    },
  });
}

// ─── Notification Settings ───────────────────────────────────

export function useNotificationSettings() {
  return useQuery({
    queryKey: ['settings', 'notification'],
    queryFn: () => settingsController.getNotificationSettings(),
    staleTime: 1000 * 60 * 10,
  });
}

export function useUpdateNotificationSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: NotificationSettingsFormData) =>
      settingsController.updateNotificationSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings', 'notification'] });
    },
  });
}
