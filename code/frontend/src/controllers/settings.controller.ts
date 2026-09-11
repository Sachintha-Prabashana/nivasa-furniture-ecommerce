import * as settingsService from '../services/settings.service';
import type {
  GeneralSettingsData,
  ShippingSettingsData,
  PaymentSettingsData,
  NotificationSettingsData,
} from '../types/settings.types';
import {
  generalSettingsSchema,
  shippingSettingsSchema,
  paymentSettingsSchema,
  notificationSettingsSchema,
  type GeneralSettingsFormData,
  type ShippingSettingsFormData,
  type PaymentSettingsFormData,
  type NotificationSettingsFormData,
} from '../validation/settings.validation';

/**
 * Settings Controller — Handles business logic, Zod validation, and configuration fallbacks.
 */

// ─── Default Configurations ──────────────────────────────────
const DEFAULT_GENERAL: GeneralSettingsData = {
  storeName: 'Nivasa Furniture',
  currency: 'LKR',
  supportEmail: 'support@nivasa.lk',
  supportPhone: '+94 77 123 4567',
  storeAddress: '123 Furniture Avenue, Colombo 03, Sri Lanka',
};

const DEFAULT_SHIPPING: ShippingSettingsData = {
  localFlatRate: 1500,
  localEstTime: '2-3 Business Days',
  outstationFlatRate: 3500,
  outstationEstTime: '5-7 Business Days',
};

const DEFAULT_PAYMENT: PaymentSettingsData = {
  codEnabled: true,
  onlineEnabled: false,
};

const DEFAULT_NOTIFICATION: NotificationSettingsData = {
  customerOrderEmail: true,
  adminOrderEmail: true,
  orderDispatchedSms: false,
  lowStockEmail: true,
  lowStockThreshold: 5,
};

// ─── General Settings ────────────────────────────────────────
export async function getGeneralSettings(): Promise<GeneralSettingsData> {
  try {
    const data = await settingsService.getGeneralSettingsDoc();
    return data || DEFAULT_GENERAL;
  } catch (error) {
    console.error('Failed to get general settings:', error);
    return DEFAULT_GENERAL;
  }
}

export async function updateGeneralSettings(
  formData: GeneralSettingsFormData
): Promise<void> {
  try {
    const validated = generalSettingsSchema.parse(formData);
    const data: Omit<GeneralSettingsData, 'updatedAt'> = {
      storeName: validated.storeName.trim(),
      currency: validated.currency.trim(),
      supportEmail: validated.supportEmail.trim().toLowerCase(),
      supportPhone: validated.supportPhone.trim(),
      storeAddress: validated.storeAddress.trim(),
    };
    await settingsService.updateGeneralSettingsDoc(data);
  } catch (error) {
    console.error('Failed to update general settings:', error);
    throw new Error('Failed to save general settings. Please try again.', { cause: error });
  }
}

// ─── Shipping Settings ───────────────────────────────────────
export async function getShippingSettings(): Promise<ShippingSettingsData> {
  try {
    const data = await settingsService.getShippingSettingsDoc();
    return data || DEFAULT_SHIPPING;
  } catch (error) {
    console.error('Failed to get shipping settings:', error);
    return DEFAULT_SHIPPING;
  }
}

export async function updateShippingSettings(
  formData: ShippingSettingsFormData
): Promise<void> {
  try {
    const validated = shippingSettingsSchema.parse(formData);
    const data: Omit<ShippingSettingsData, 'updatedAt'> = {
      localFlatRate: validated.localFlatRate,
      localEstTime: validated.localEstTime.trim(),
      outstationFlatRate: validated.outstationFlatRate,
      outstationEstTime: validated.outstationEstTime.trim(),
    };
    await settingsService.updateShippingSettingsDoc(data);
  } catch (error) {
    console.error('Failed to update shipping settings:', error);
    throw new Error('Failed to save shipping settings. Please try again.', { cause: error });
  }
}

// ─── Payment Settings ────────────────────────────────────────
export async function getPaymentSettings(): Promise<PaymentSettingsData> {
  try {
    const data = await settingsService.getPaymentSettingsDoc();
    return data || DEFAULT_PAYMENT;
  } catch (error) {
    console.error('Failed to get payment settings:', error);
    return DEFAULT_PAYMENT;
  }
}

export async function updatePaymentSettings(
  formData: PaymentSettingsFormData
): Promise<void> {
  try {
    const validated = paymentSettingsSchema.parse(formData);
    const data: Omit<PaymentSettingsData, 'updatedAt'> = {
      codEnabled: validated.codEnabled,
      onlineEnabled: validated.onlineEnabled,
    };
    await settingsService.updatePaymentSettingsDoc(data);
  } catch (error) {
    console.error('Failed to update payment settings:', error);
    throw new Error('Failed to save payment settings. Please try again.', { cause: error });
  }
}

// ─── Notification Settings ───────────────────────────────────
export async function getNotificationSettings(): Promise<NotificationSettingsData> {
  try {
    const data = await settingsService.getNotificationSettingsDoc();
    return data || DEFAULT_NOTIFICATION;
  } catch (error) {
    console.error('Failed to get notification settings:', error);
    return DEFAULT_NOTIFICATION;
  }
}

export async function updateNotificationSettings(
  formData: NotificationSettingsFormData
): Promise<void> {
  try {
    const validated = notificationSettingsSchema.parse(formData);
    const data: Omit<NotificationSettingsData, 'updatedAt'> = {
      customerOrderEmail: validated.customerOrderEmail,
      adminOrderEmail: validated.adminOrderEmail,
      orderDispatchedSms: validated.orderDispatchedSms,
      lowStockEmail: validated.lowStockEmail,
      lowStockThreshold: validated.lowStockThreshold,
    };
    await settingsService.updateNotificationSettingsDoc(data);
  } catch (error) {
    console.error('Failed to update notification settings:', error);
    throw new Error('Failed to save notification settings. Please try again.', { cause: error });
  }
}
