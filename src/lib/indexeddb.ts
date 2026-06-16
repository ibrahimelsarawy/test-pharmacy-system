import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'pharmacy-erp-db';
const DB_VERSION = 1;

const STORES = [
  'products',
  'customers',
  'orders',
  'branches',
  'transfers',
  'suppliers',
  'prescriptions',
  'audit_logs',
  'notifications',
  'expenses',
  'revenue',
] as const;

type StoreName = typeof STORES[number];

let db: IDBPDatabase | null = null;

export async function initDB(): Promise<IDBPDatabase> {
  if (db) return db;

  db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Products store
      if (!db.objectStoreNames.contains('products')) {
        const productStore = db.createObjectStore('products', { keyPath: 'id' });
        productStore.createIndex('by-category', 'category');
        productStore.createIndex('by-sku', 'sku');
        productStore.createIndex('by-barcode', 'barcode');
      }

      // Customers store
      if (!db.objectStoreNames.contains('customers')) {
        const customerStore = db.createObjectStore('customers', { keyPath: 'id' });
        customerStore.createIndex('by-phone', 'phone');
        customerStore.createIndex('by-name', 'name');
      }

      // Orders store
      if (!db.objectStoreNames.contains('orders')) {
        const orderStore = db.createObjectStore('orders', { keyPath: 'id' });
        orderStore.createIndex('by-date', 'createdAt');
        orderStore.createIndex('by-branch', 'branchId');
        orderStore.createIndex('by-status', 'status');
      }

      // Branches store
      if (!db.objectStoreNames.contains('branches')) {
        db.createObjectStore('branches', { keyPath: 'id' });
      }

      // Transfers store
      if (!db.objectStoreNames.contains('transfers')) {
        const transferStore = db.createObjectStore('transfers', { keyPath: 'id' });
        transferStore.createIndex('by-status', 'status');
        transferStore.createIndex('by-branch', 'fromBranchId');
      }

      // Suppliers store
      if (!db.objectStoreNames.contains('suppliers')) {
        db.createObjectStore('suppliers', { keyPath: 'id' });
      }

      // Prescriptions store
      if (!db.objectStoreNames.contains('prescriptions')) {
        const prescriptionStore = db.createObjectStore('prescriptions', { keyPath: 'id' });
        prescriptionStore.createIndex('by-status', 'status');
        prescriptionStore.createIndex('by-customer', 'customerId');
      }

      // Audit logs store
      if (!db.objectStoreNames.contains('audit_logs')) {
        const auditStore = db.createObjectStore('audit_logs', { keyPath: 'id' });
        auditStore.createIndex('by-user', 'userId');
        auditStore.createIndex('by-date', 'timestamp');
      }

      // Notifications store
      if (!db.objectStoreNames.contains('notifications')) {
        const notificationStore = db.createObjectStore('notifications', { keyPath: 'id' });
        notificationStore.createIndex('by-user', 'userId');
        notificationStore.createIndex('by-read', 'isRead');
      }

      // Expenses store
      if (!db.objectStoreNames.contains('expenses')) {
        const expenseStore = db.createObjectStore('expenses', { keyPath: 'id' });
        expenseStore.createIndex('by-date', 'createdAt');
        expenseStore.createIndex('by-branch', 'branchId');
      }

      // Revenue store
      if (!db.objectStoreNames.contains('revenue')) {
        const revenueStore = db.createObjectStore('revenue', { keyPath: 'id' });
        revenueStore.createIndex('by-date', 'date');
        revenueStore.createIndex('by-branch', 'branchId');
      }
    },
  });

  return db;
}

export async function closeDB() {
  if (db) {
    db.close();
    db = null;
  }
}

// Generic CRUD operations
export async function addItem<T>(storeName: StoreName, item: T): Promise<void> {
  const database = await initDB();
  await database.add(storeName, item);
}

export async function updateItem<T>(storeName: StoreName, item: T): Promise<void> {
  const database = await initDB();
  await database.put(storeName, item);
}

export async function deleteItem(storeName: StoreName, id: string): Promise<void> {
  const database = await initDB();
  await database.delete(storeName, id);
}

export async function getItem<T>(storeName: StoreName, id: string): Promise<T | undefined> {
  const database = await initDB();
  return await database.get(storeName, id);
}

export async function getAllItems<T>(storeName: StoreName): Promise<T[]> {
  const database = await initDB();
  return await database.getAll(storeName);
}

export async function clearStore(storeName: StoreName): Promise<void> {
  const database = await initDB();
  await database.clear(storeName);
}

// Indexed queries
export async function getItemsByIndex<T>(
  storeName: StoreName,
  indexName: string,
  value: any
): Promise<T[]> {
  const database = await initDB();
  const tx = database.transaction(storeName, 'readonly');
  const store = tx.objectStore(storeName);
  const index = store.index(indexName);
  return await index.getAll(value);
}

// Sync functionality
export async function syncWithServer(): Promise<void> {
  // This would sync local IndexedDB data with the server
  // Implementation depends on your API structure
  console.log('Syncing with server...');
}

// Export data for backup
export async function exportData(): Promise<Record<string, any[]>> {
  const data: Record<string, any[]> = {};

  for (const store of STORES) {
    data[store] = await getAllItems(store);
  }

  return data;
}

// Import data from backup
export async function importData(data: Record<string, any[]>): Promise<void> {
  for (const [storeName, items] of Object.entries(data)) {
    if (STORES.includes(storeName as StoreName)) {
      await clearStore(storeName as StoreName);
      for (const item of items) {
        await addItem(storeName as StoreName, item);
      }
    }
  }
}
