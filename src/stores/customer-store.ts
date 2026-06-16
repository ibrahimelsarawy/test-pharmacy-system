import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Customer } from '@/types';

interface CustomerState {
  customers: Customer[];
  isLoading: boolean;
  searchQuery: string;
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  setSearchQuery: (query: string) => void;
  searchCustomers: (query: string) => Customer[];
  getCustomerById: (id: string) => Customer | undefined;
  addLoyaltyPoints: (customerId: string, points: number) => void;
  getVIPCustomers: () => Customer[];
}

export const useCustomerStore = create<CustomerState>()(
  persist(
    (set, get) => ({
      customers: [],
      isLoading: false,
      searchQuery: '',

      addCustomer: (customer: Customer) => {
        set((state) => ({
          customers: [...state.customers, customer],
        }));
      },

      updateCustomer: (id: string, updates: Partial<Customer>) => {
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === id ? { ...c, ...updates, updatedAt: new Date() } : c
          ),
        }));
      },

      deleteCustomer: (id: string) => {
        set((state) => ({
          customers: state.customers.filter((c) => c.id !== id),
        }));
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },

      searchCustomers: (query: string) => {
        const { customers } = get();
        const lowerQuery = query.toLowerCase();
        return customers.filter(
          (c) =>
            c.name.toLowerCase().includes(lowerQuery) ||
            c.phone.toLowerCase().includes(lowerQuery) ||
            (c.email && c.email.toLowerCase().includes(lowerQuery))
        );
      },

      getCustomerById: (id: string) => {
        const { customers } = get();
        return customers.find((c) => c.id === id);
      },

      addLoyaltyPoints: (customerId: string, points: number) => {
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId
              ? { ...c, loyaltyPoints: c.loyaltyPoints + points, updatedAt: new Date() }
              : c
          ),
        }));
      },

      getVIPCustomers: () => {
        const { customers } = get();
        return customers.filter((c) => c.isVIP);
      },
    }),
    {
      name: 'customer-storage',
    }
  )
);
