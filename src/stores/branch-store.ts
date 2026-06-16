import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Branch, StockTransfer } from '@/types';

interface BranchState {
  branches: Branch[];
  transfers: StockTransfer[];
  isLoading: boolean;
  selectedBranch: Branch | null;
  addBranch: (branch: Branch) => void;
  updateBranch: (id: string, updates: Partial<Branch>) => void;
  deleteBranch: (id: string) => void;
  setSelectedBranch: (branch: Branch | null) => void;
  createTransfer: (transfer: StockTransfer) => void;
  updateTransfer: (id: string, updates: Partial<StockTransfer>) => void;
  getBranchById: (id: string) => Branch | undefined;
  getPendingTransfers: () => StockTransfer[];
}

export const useBranchStore = create<BranchState>()(
  persist(
    (set, get) => ({
      branches: [],
      transfers: [],
      isLoading: false,
      selectedBranch: null,

      addBranch: (branch: Branch) => {
        set((state) => ({
          branches: [...state.branches, branch],
        }));
      },

      updateBranch: (id: string, updates: Partial<Branch>) => {
        set((state) => ({
          branches: state.branches.map((b) =>
            b.id === id ? { ...b, ...updates, updatedAt: new Date() } : b
          ),
        }));
      },

      deleteBranch: (id: string) => {
        set((state) => ({
          branches: state.branches.filter((b) => b.id !== id),
        }));
      },

      setSelectedBranch: (branch: Branch | null) => {
        set({ selectedBranch: branch });
      },

      createTransfer: (transfer: StockTransfer) => {
        set((state) => ({
          transfers: [...state.transfers, transfer],
        }));
      },

      updateTransfer: (id: string, updates: Partial<StockTransfer>) => {
        set((state) => ({
          transfers: state.transfers.map((t) =>
            t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
          ),
        }));
      },

      getBranchById: (id: string) => {
        const { branches } = get();
        return branches.find((b) => b.id === id);
      },

      getPendingTransfers: () => {
        const { transfers } = get();
        return transfers.filter((t) => t.status === 'pending');
      },
    }),
    {
      name: 'branch-storage',
    }
  )
);
