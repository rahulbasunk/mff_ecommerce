import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../types';

interface WishlistStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggle: (product: Product) => void;
  getCount: () => number;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => set(state => ({
        items: state.items.some(i => i.id === product.id)
          ? state.items
          : [...state.items, product],
      })),

      removeItem: (productId) => set(state => ({
        items: state.items.filter(i => i.id !== productId),
      })),

      isWishlisted: (productId) => get().items.some(i => i.id === productId),

      toggle: (product) => {
        if (get().isWishlisted(product.id)) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      getCount: () => get().items.length,
    }),
    { name: 'mff-wishlist' }
  )
);
