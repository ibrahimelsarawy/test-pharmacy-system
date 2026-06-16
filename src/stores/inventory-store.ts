import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';

interface InventoryState {
  products: Product[];
  isLoading: boolean;
  searchQuery: string;
  selectedCategory: string;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  getLowStockProducts: () => Product[];
  getExpiredProducts: () => Product[];
  getProductsByCategory: (category: string) => Product[];
  searchProducts: (query: string) => Product[];
}

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set, get) => ({
      products: [],
      isLoading: false,
      searchQuery: '',
      selectedCategory: '',

      addProduct: (product: Product) => {
        set((state) => ({
          products: [...state.products, product],
        }));
      },

      updateProduct: (id: string, updates: Partial<Product>) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
          ),
        }));
      },

      deleteProduct: (id: string) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },

      setSelectedCategory: (category: string) => {
        set({ selectedCategory: category });
      },

      getLowStockProducts: () => {
        const { products } = get();
        return products.filter((p) => p.quantity <= p.minStock);
      },

      getExpiredProducts: () => {
        const { products } = get();
        const now = new Date();
        return products.filter((p) => p.expiryDate && new Date(p.expiryDate) < now);
      },

      getProductsByCategory: (category: string) => {
        const { products } = get();
        return products.filter((p) => p.category === category);
      },

      searchProducts: (query: string) => {
        const { products } = get();
        const lowerQuery = query.toLowerCase();
        return products.filter(
          (p) =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.sku.toLowerCase().includes(lowerQuery) ||
            p.barcode.toLowerCase().includes(lowerQuery)
        );
      },
    }),
    {
      name: 'inventory-storage',
    }
  )
);
