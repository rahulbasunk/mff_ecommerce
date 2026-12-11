import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, ProductColor } from '../types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, size: string, color: ProductColor, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotal: () => number;
  getSubtotal: () => number;
  getItemCount: () => number;
  couponCode: string;
  couponDiscount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const COUPONS: Record<string, number> = {
  'MFF10': 10,
  'MADRAS20': 20,
  'NEWMFF': 15,
  'WELCOME': 10,
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      couponCode: '',
      couponDiscount: 0,

      addItem: (product, size, color, quantity = 1) => {
        const existingId = `${product.id}-${size}-${color.name}`;
        const existing = get().items.find(i => i.id === existingId);
        if (existing) {
          set(state => ({
            items: state.items.map(i =>
              i.id === existingId
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          }));
        } else {
          set(state => ({
            items: [...state.items, {
              id: existingId,
              product,
              size,
              color,
              quantity,
            }],
          }));
        }
        set({ isOpen: true });
      },

      removeItem: (id) => set(state => ({
        items: state.items.filter(i => i.id !== id),
      })),

      updateQuantity: (id, quantity) => set(state => ({
        items: quantity <= 0
          ? state.items.filter(i => i.id !== id)
          : state.items.map(i => i.id === id ? { ...i, quantity } : i),
      })),

      clearCart: () => set({ items: [], couponCode: '', couponDiscount: 0 }),

      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const discount = get().couponDiscount;
        const discounted = subtotal * (1 - discount / 100);
        const delivery = subtotal >= 999 ? 0 : 99;
        return discounted + delivery;
      },

      getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

      applyCoupon: (code) => {
        const discount = COUPONS[code.toUpperCase()];
        if (discount) {
          set({ couponCode: code, couponDiscount: discount });
          return true;
        }
        return false;
      },

      removeCoupon: () => set({ couponCode: '', couponDiscount: 0 }),
    }),
    {
      name: 'mff-cart',
      partialize: (state) => ({ items: state.items, couponCode: state.couponCode, couponDiscount: state.couponDiscount }),
    }
  )
);
