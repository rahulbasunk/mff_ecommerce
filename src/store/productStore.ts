import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../types';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';

interface ProductStore {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetToDefault: () => void;
  getProductBySlug: (slug: string) => Product | undefined;
  getProductsByCategory: (category: string) => Product[];
  getNewArrivals: () => Product[];
  getBestSellers: () => Product[];
  getTrending: () => Product[];
  searchProducts: (query: string) => Product[];
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: INITIAL_PRODUCTS,

      addProduct: (newProduct: Product) => {
        set((state) => ({
          products: [newProduct, ...state.products],
        }));
      },

      updateProduct: (id: string, updatedFields: Partial<Product>) => {
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id === id) {
              const price = updatedFields.price !== undefined ? Number(updatedFields.price) : p.price;
              const originalPrice = updatedFields.originalPrice !== undefined ? Number(updatedFields.originalPrice) : p.originalPrice;
              const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

              return {
                ...p,
                ...updatedFields,
                price,
                originalPrice,
                discount: isNaN(discount) ? p.discount : discount,
              };
            }
            return p;
          }),
        }));
      },

      deleteProduct: (id: string) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      resetToDefault: () => {
        set({ products: INITIAL_PRODUCTS });
      },

      getProductBySlug: (slug: string) => {
        return get().products.find((p) => p.slug === slug || p.id === slug);
      },

      getProductsByCategory: (category: string) => {
        return get().products.filter((p) => p.category === category);
      },

      getNewArrivals: () => {
        return get().products.filter((p) => p.isNew).slice(0, 8);
      },

      getBestSellers: () => {
        return get().products.filter((p) => p.isBestSeller).slice(0, 8);
      },

      getTrending: () => {
        return get().products.filter((p) => p.isTrending).slice(0, 8);
      },

      searchProducts: (query: string) => {
        const q = query.toLowerCase().trim();
        if (!q) return [];
        return get().products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tags?.some((t) => t.toLowerCase().includes(q))
        );
      },
    }),
    {
      name: 'mff-products-storage',
      // Merge strategy: if local storage exists, use it
      partialize: (state) => ({ products: state.products }),
    }
  )
);
