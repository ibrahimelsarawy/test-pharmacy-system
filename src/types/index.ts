// User & Authentication Types
export type UserRole = 'super_admin' | 'branch_manager' | 'pharmacist' | 'cashier' | 'accountant';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  branchId?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: Date;
}

// Branch Types
export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  managerId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  qrCode: string;
  category: string;
  supplier: string;
  cost: number;
  sellingPrice: number;
  quantity: number;
  minStock: number;
  maxStock: number;
  batchNumber?: string;
  expiryDate?: Date;
  prescriptionRequired: boolean;
  isMedicine: boolean;
  branchId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Customer Types
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  loyaltyPoints: number;
  isVIP: boolean;
  totalPurchases: number;
  lifetimeValue: number;
  favoriteCategories: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Supplier Types
export interface Supplier {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  debt: number;
  totalPurchases: number;
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  discount: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string;
  customerName?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentDetails: PaymentDetails;
  status: 'pending' | 'completed' | 'cancelled' | 'refunded';
  branchId: string;
  cashierId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type PaymentMethod = 'cash' | 'credit_card' | 'vodafone_cash' | 'instapay' | 'mixed';

export interface PaymentDetails {
  cash?: number;
  creditCard?: number;
  vodafoneCash?: number;
  instapay?: number;
}

// Inventory Transfer Types
export interface StockTransfer {
  id: string;
  transferNumber: string;
  fromBranchId: string;
  toBranchId: string;
  items: TransferItem[];
  status: 'pending' | 'approved' | 'in_transit' | 'completed' | 'rejected';
  requestedBy: string;
  approvedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransferItem {
  productId: string;
  productName: string;
  quantity: number;
}

// Financial Types
export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  branchId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Revenue {
  id: string;
  amount: number;
  source: string;
  branchId: string;
  date: Date;
}

// Prescription Types
export interface Prescription {
  id: string;
  customerId?: string;
  customerName: string;
  doctorName: string;
  medicines: PrescriptionMedicine[];
  status: 'pending' | 'dispensed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface PrescriptionMedicine {
  productId: string;
  productName: string;
  dosage: string;
  quantity: number;
  instructions: string;
}

// Audit Log Types
export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entity: string;
  entityId: string;
  details: Record<string, any>;
  timestamp: Date;
  ipAddress?: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  isRead: boolean;
  createdAt: Date;
}

// Report Types
export interface SalesReport {
  period: string;
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  topProducts: ProductSales[];
  categoryBreakdown: CategorySales[];
}

export interface ProductSales {
  productId: string;
  productName: string;
  quantity: number;
  revenue: number;
}

export interface CategorySales {
  category: string;
  revenue: number;
  percentage: number;
}

// AI Insights Types
export interface AIInsight {
  id: string;
  type: 'sales_increase' | 'sales_decrease' | 'stock_warning' | 'branch_performance' | 'customer_insight';
  title: string;
  description: string;
  confidence: number;
  actionable: boolean;
  createdAt: Date;
}

export interface SalesPrediction {
  date: Date;
  predictedRevenue: number;
  confidence: number;
}

export interface ReorderSuggestion {
  productId: string;
  productName: string;
  currentStock: number;
  suggestedQuantity: number;
  reason: string;
  urgency: 'low' | 'medium' | 'high';
}
