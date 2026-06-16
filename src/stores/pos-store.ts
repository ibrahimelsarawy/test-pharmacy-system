import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, OrderItem, PaymentMethod, PaymentDetails } from '@/types';

interface POSState {
  cart: OrderItem[];
  currentOrder: Order | null;
  isProcessing: boolean;
  addToCart: (item: OrderItem) => void;
  removeFromCart: (productId: string) => void;
  updateCartItem: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyDiscount: (productId: string, discount: number) => void;
  calculateTotals: () => { subtotal: number; tax: number; total: number };
  createOrder: (paymentMethod: PaymentMethod, paymentDetails: PaymentDetails) => Promise<void>;
  resetOrder: () => void;
}

export const usePOSStore = create<POSState>()(
  persist(
    (set, get) => ({
      cart: [],
      currentOrder: null,
      isProcessing: false,

      addToCart: (item: OrderItem) => {
        set((state) => {
          const existingItem = state.cart.find((i) => i.productId === item.productId);
          if (existingItem) {
            return {
              cart: state.cart.map((i) =>
                i.productId === item.productId
                  ? { ...i, quantity: i.quantity + item.quantity, total: (i.quantity + item.quantity) * i.price }
                  : i
              ),
            };
          }
          return { cart: [...state.cart, item] };
        });
      },

      removeFromCart: (productId: string) => {
        set((state) => ({
          cart: state.cart.filter((i) => i.productId !== productId),
        }));
      },

      updateCartItem: (productId: string, quantity: number) => {
        set((state) => ({
          cart: state.cart.map((i) =>
            i.productId === productId
              ? { ...i, quantity, total: quantity * i.price }
              : i
          ).filter((i) => i.quantity > 0),
        }));
      },

      clearCart: () => {
        set({ cart: [] });
      },

      applyDiscount: (productId: string, discount: number) => {
        set((state) => ({
          cart: state.cart.map((i) =>
            i.productId === productId
              ? { ...i, discount, total: i.quantity * (i.price - discount) }
              : i
          ),
        }));
      },

      calculateTotals: () => {
        const { cart } = get();
        const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
        const tax = subtotal * 0.14; // 14% tax
        const total = subtotal + tax;
        return { subtotal, tax, total };
      },

      createOrder: async (paymentMethod: PaymentMethod, paymentDetails: PaymentDetails) => {
        set({ isProcessing: true });
        
        const { cart, calculateTotals } = get();
        const { subtotal, tax, total } = calculateTotals();
        
        const order: Order = {
          id: `order-${Date.now()}`,
          orderNumber: `ORD-${Date.now()}`,
          items: cart,
          subtotal,
          discount: cart.reduce((sum, item) => sum + item.discount, 0),
          tax,
          total,
          paymentMethod,
          paymentDetails,
          status: 'completed',
          branchId: 'branch-1', // Will be dynamic
          cashierId: 'current-user', // Will be dynamic
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        set({
          currentOrder: order,
          cart: [],
          isProcessing: false,
        });
      },

      resetOrder: () => {
        set({ currentOrder: null });
      },
    }),
    {
      name: 'pos-storage',
    }
  )
);
