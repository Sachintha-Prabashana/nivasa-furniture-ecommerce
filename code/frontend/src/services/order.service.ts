import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase.config';
import type { Order, OrderStatus } from '../types/order.types';

const ordersRef = collection(db, COLLECTIONS.ORDERS);

// We need to extend the Order type slightly for our service response 
// so we can use docId to update it later.
export interface OrderDocument extends Order {
  docId: string;
}

/** Create a new order */
export async function createOrder(orderData: Omit<Order, 'id' | 'createdAt'>): Promise<string> {
  // Generate a random numeric string for the order ID suffix to look like #ORD-1234
  const randomSuffix = Math.floor(1000 + Math.random() * 9000).toString();
  const readableId = `#ORD-${randomSuffix}`;

  const docRef = await addDoc(ordersRef, {
    ...orderData,
    id: readableId,
    createdAt: serverTimestamp(),
  });
  
  return docRef.id;
}

/** Fetch all orders globally (for Admin) */
export async function getAllOrders(): Promise<OrderDocument[]> {
  const q = query(ordersRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      ...data,
      docId: doc.id, 
      // Convert server timestamp to ISO string if it exists
      createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    } as OrderDocument;
  });
}

/** Fetch orders for a specific user (for Client) */
export async function getUserOrders(customerId: string): Promise<OrderDocument[]> {
  const q = query(
    ordersRef, 
    where('customerId', '==', customerId)
  );
  const snapshot = await getDocs(q);
  
  const orders = snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      ...data,
      docId: doc.id,
      createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    } as OrderDocument;
  });

  // Sort by createdAt descending in memory to avoid needing a Firestore composite index
  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

/** Update the status of an order */
export async function updateOrderStatus(docId: string, status: OrderStatus): Promise<void> {
  const docRef = doc(db, COLLECTIONS.ORDERS, docId);
  await updateDoc(docRef, { status });
}
