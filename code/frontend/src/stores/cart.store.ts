import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderItem } from '../types/order.types';

// For the cart, we use OrderItem as the base item type since it contains all necessary info
export type CartItem = OrderItem;

interface CartState {
  items: CartItem[];
}

interface CartActions {
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

interface CartGetters {
  cartTotal: number;
  itemCount: number;
}

export type CartStore = CartState & CartActions & CartGetters;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Actions
      addItem: (newItem) => set((state) => {
        const existingItemIndex = state.items.findIndex(item => item.productId === newItem.productId);
        
        if (existingItemIndex >= 0) {
          // If item exists, increase quantity
          const updatedItems = [...state.items];
          updatedItems[existingItemIndex].quantity += newItem.quantity;
          return { items: updatedItems };
        }
        
        // Otherwise, add new item
        return { items: [...state.items, newItem] };
      }),

      removeItem: (productId) => set((state) => ({
        items: state.items.filter(item => item.productId !== productId)
      })),

      updateQuantity: (productId, quantity) => set((state) => {
        if (quantity <= 0) {
          return { items: state.items.filter(item => item.productId !== productId) };
        }
        
        return {
          items: state.items.map(item => 
            item.productId === productId ? { ...item, quantity } : item
          )
        };
      }),

      clearCart: () => set({ items: [] }),

      // Getters
      get cartTotal() {
        return get().items.reduce((total, item) => total + (item.priceAtPurchase * item.quantity), 0);
      },

      get itemCount() {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      }
    }),
    {
      name: 'nivasa-cart-storage', // key in local storage
    }
  )
);
