import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuditLog } from '@/types';

interface AuditState {
  logs: AuditLog[];
  addLog: (log: AuditLog) => void;
  getLogsByUser: (userId: string) => AuditLog[];
  getLogsByEntity: (entity: string) => AuditLog[];
  getLogsByDateRange: (startDate: Date, endDate: Date) => AuditLog[];
  clearLogs: () => void;
}

export const useAuditStore = create<AuditState>()(
  persist(
    (set, get) => ({
      logs: [],

      addLog: (log: AuditLog) => {
        set((state) => ({
          logs: [log, ...state.logs],
        }));
      },

      getLogsByUser: (userId: string) => {
        const { logs } = get();
        return logs.filter((l) => l.userId === userId);
      },

      getLogsByEntity: (entity: string) => {
        const { logs } = get();
        return logs.filter((l) => l.entity === entity);
      },

      getLogsByDateRange: (startDate: Date, endDate: Date) => {
        const { logs } = get();
        return logs.filter((l) => {
          const logDate = new Date(l.timestamp);
          return logDate >= startDate && logDate <= endDate;
        });
      },

      clearLogs: () => {
        set({ logs: [] });
      },
    }),
    {
      name: 'audit-storage',
    }
  )
);
