import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase.config';
import type {
  GeneralSettingsData,
  ShippingSettingsData,
  PaymentSettingsData,
  NotificationSettingsData,
} from '../types/settings.types';

/**
 * Settings Service — Pure Firestore SDK calls for the `settings` collection.
 */

// Document References
const generalDocRef = doc(db, COLLECTIONS.SETTINGS, 'general');
const shippingDocRef = doc(db, COLLECTIONS.SETTINGS, 'shipping');
const paymentsDocRef = doc(db, COLLECTIONS.SETTINGS, 'payments');
const notificationsDocRef = doc(db, COLLECTIONS.SETTINGS, 'notifications');

// ─── General Settings ────────────────────────────────────────
export async function getGeneralSettingsDoc(): Promise<GeneralSettingsData | null> {
  const snap = await getDoc(generalDocRef);
  return snap.exists() ? (snap.data() as GeneralSettingsData) : null;
}

export async function updateGeneralSettingsDoc(
  data: Omit<GeneralSettingsData, 'updatedAt'>
): Promise<void> {
  await setDoc(generalDocRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

// ─── Shipping Settings ───────────────────────────────────────
export async function getShippingSettingsDoc(): Promise<ShippingSettingsData | null> {
  const snap = await getDoc(shippingDocRef);
  return snap.exists() ? (snap.data() as ShippingSettingsData) : null;
}

export async function updateShippingSettingsDoc(
  data: Omit<ShippingSettingsData, 'updatedAt'>
): Promise<void> {
  await setDoc(shippingDocRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

// ─── Payment Settings ────────────────────────────────────────
export async function getPaymentSettingsDoc(): Promise<PaymentSettingsData | null> {
  const snap = await getDoc(paymentsDocRef);
  return snap.exists() ? (snap.data() as PaymentSettingsData) : null;
}

export async function updatePaymentSettingsDoc(
  data: Omit<PaymentSettingsData, 'updatedAt'>
): Promise<void> {
  await setDoc(paymentsDocRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

// ─── Notification Settings ───────────────────────────────────
export async function getNotificationSettingsDoc(): Promise<NotificationSettingsData | null> {
  const snap = await getDoc(notificationsDocRef);
  return snap.exists() ? (snap.data() as NotificationSettingsData) : null;
}

export async function updateNotificationSettingsDoc(
  data: Omit<NotificationSettingsData, 'updatedAt'>
): Promise<void> {
  await setDoc(notificationsDocRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
}
