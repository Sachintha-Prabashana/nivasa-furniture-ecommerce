import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderItem } from '../types/order.types';

// For the cart, we use OrderItem as the base item type since it contains all necessary info
export type CartItem = OrderItem;

interface CartState {
  items: CartItem[];
  cartTotal: number;
  itemCount: number;
}

interface CartActions {
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export type CartStore = CartState & CartActions;

const calculateTotals = (items: CartItem[]) => {
  return {
    cartTotal: items.reduce((total, item) => total + (item.priceAtPurchase * item.quantity), 0),
    itemCount: items.reduce((count, item) => count + item.quantity, 0)
  };
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      cartTotal: 0,
      itemCount: 0,

      // Actions
      addItem: (newItem) => set((state) => {
        const existingItemIndex = state.items.findIndex(item => item.productId === newItem.productId);
        let updatedItems;
        
        if (existingItemIndex >= 0) {
          // If item exists, increase quantity
          updatedItems = [...state.items];
          updatedItems[existingItemIndex].quantity += newItem.quantity;
        } else {
          // Otherwise, add new item
          updatedItems = [...state.items, newItem];
        }
        return { items: updatedItems, ...calculateTotals(updatedItems) };
      }),

      removeItem: (productId) => set((state) => {
        const updatedItems = state.items.filter(item => item.productId !== productId);
        return { items: updatedItems, ...calculateTotals(updatedItems) };
      }),

      updateQuantity: (productId, quantity) => set((state) => {
        let updatedItems;
        if (quantity <= 0) {
          updatedItems = state.items.filter(item => item.productId !== productId);
        } else {
          updatedItems = state.items.map(item => 
            item.productId === productId ? { ...item, quantity } : item
          );
        }
        return { items: updatedItems, ...calculateTotals(updatedItems) };
      }),

      clearCart: () => set({ items: [], cartTotal: 0, itemCount: 0 }),
    }),
    {
      name: 'nivasa-cart-storage', // key in local storage
    }
  )
);
