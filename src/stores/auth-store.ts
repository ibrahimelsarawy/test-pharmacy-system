import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthSession, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (roles: UserRole[]) => boolean;
}

const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  super_admin: [
    'all',
    'manage_users',
    'manage_branches',
    'view_audit_logs',
    'system_settings',
    'manage_inventory',
    'view_reports',
    'manage_orders',
    'pos_access',
    'financial_reports',
  ],
  branch_manager: [
    'manage_inventory',
    'manage_employees',
    'view_reports',
    'manage_orders',
    'pos_access',
    'financial_reports',
  ],
  pharmacist: [
    'manage_medicines',
    'manage_prescriptions',
    'view_inventory',
    'pos_access',
  ],
  cashier: [
    'pos_access',
    'view_products',
  ],
  accountant: [
    'financial_reports',
    'manage_expenses',
    'view_revenue',
    'view_reports',
  ],
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      isAuthenticated: false,
      isLoading: false,

     login: async (email: string, password: string) => {
  try {
    set({ isLoading: true });

    // Simulate API call - replace with actual authentication
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const demoUsers: Record<string, { user: User; token: string }> = {
      'admin@pharmacy.com': {
        user: {
          id: '1',
          email: 'admin@pharmacy.com',
          name: 'Super Admin',
          role: 'super_admin',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        token: 'demo-token-super-admin',
      },
      'manager@pharmacy.com': {
        user: {
          id: '2',
          email: 'manager@pharmacy.com',
          name: 'Branch Manager',
          role: 'branch_manager',
          branchId: 'branch-1',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        token: 'demo-token-branch-manager',
      },
      'pharmacist@pharmacy.com': {
        user: {
          id: '3',
          email: 'pharmacist@pharmacy.com',
          name: 'Pharmacist',
          role: 'pharmacist',
          branchId: 'branch-1',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pharmacist',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        token: 'demo-token-pharmacist',
      },
      'cashier@pharmacy.com': {
        user: {
          id: '4',
          email: 'cashier@pharmacy.com',
          name: 'Cashier',
          role: 'cashier',
          branchId: 'branch-1',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cashier',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        token: 'demo-token-cashier',
      },
      'accountant@pharmacy.com': {
        user: {
          id: '5',
          email: 'accountant@pharmacy.com',
          name: 'Accountant',
          role: 'accountant',
          branchId: 'branch-1',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=accountant',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        token: 'demo-token-accountant',
      },
    };

    const demoUser = demoUsers[email];

    if (!demoUser || password !== 'demo123') {
      throw new Error('Invalid credentials');
    }

    const session: AuthSession = {
      user: demoUser.user,
      token: demoUser.token,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    };

    set({
      user: demoUser.user,
      session,
      isAuthenticated: true,
    });
  } catch (error) {
    throw error;
  } finally {
    set({ isLoading: false });
  }
},

      logout: () => {
        set({
          user: null,
          session: null,
          isAuthenticated: false,
        });
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({
            user: { ...user, ...userData, updatedAt: new Date() },
          });
        }
      },

      hasPermission: (permission: string) => {
        const { user } = get();
        if (!user) return false;
        
        const permissions = ROLE_PERMISSIONS[user.role];
        return permissions.includes('all') || permissions.includes(permission);
      },

      hasRole: (roles: UserRole[]) => {
        const { user } = get();
        if (!user) return false;
        return roles.includes(user.role);
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
