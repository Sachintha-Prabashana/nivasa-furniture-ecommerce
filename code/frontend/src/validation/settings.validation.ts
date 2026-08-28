import { z } from 'zod';

// ─── General Settings Schema ─────────────────────────────────
export const generalSettingsSchema = z.object({
  storeName: z
    .string()
    .min(1, 'Store Name is required')
    .max(100, 'Store name must be less than 100 characters'),
  currency: z
    .string()
    .min(1, 'Currency is required')
    .max(10, 'Currency must be less than 10 characters'),
  supportEmail: z
    .string()
    .min(1, 'Support Email is required')
    .email('Please enter a valid email address'),
  supportPhone: z
    .string()
    .min(1, 'Support Phone is required')
    .max(30, 'Phone must be less than 30 characters'),
  storeAddress: z
    .string()
    .min(1, 'Store Address is required')
    .max(300, 'Address must be less than 300 characters'),
});

export type GeneralSettingsFormData = z.infer<typeof generalSettingsSchema>;

// ─── Shipping Settings Schema ────────────────────────────────
export const shippingSettingsSchema = z.object({
  localFlatRate: z
    .number()
    .min(0, 'Flat rate must be 0 or greater'),
  localEstTime: z
    .string()
    .min(1, 'Estimated time is required')
    .max(50, 'Estimated time must be less than 50 characters'),
  outstationFlatRate: z
    .number()
    .min(0, 'Flat rate must be 0 or greater'),
  outstationEstTime: z
    .string()
    .min(1, 'Estimated time is required')
    .max(50, 'Estimated time must be less than 50 characters'),
});

export type ShippingSettingsFormData = z.infer<typeof shippingSettingsSchema>;

// ─── Payment Settings Schema ─────────────────────────────────
export const paymentSettingsSchema = z.object({
  codEnabled: z.boolean(),
  onlineEnabled: z.boolean(),
});

export type PaymentSettingsFormData = z.infer<typeof paymentSettingsSchema>;

// ─── Notification Settings Schema ────────────────────────────
export const notificationSettingsSchema = z.object({
  customerOrderEmail: z.boolean(),
  adminOrderEmail: z.boolean(),
  orderDispatchedSms: z.boolean(),
  lowStockEmail: z.boolean(),
  lowStockThreshold: z
    .number()
    .int('Threshold must be a whole number')
    .min(1, 'Threshold must be 1 or greater')
    .max(100, 'Threshold must be 100 or less'),
});

export type NotificationSettingsFormData = z.infer<typeof notificationSettingsSchema>;
