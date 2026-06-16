'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Truck,
  Pill,
  FileText,
  Settings,
  Search,
  ArrowRight,
} from 'lucide-react';

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, category: 'Navigation' },
  { name: 'POS', href: '/dashboard/pos', icon: ShoppingCart, category: 'Navigation' },
  { name: 'Inventory', href: '/dashboard/inventory', icon: Package, category: 'Navigation' },
  { name: 'Customers', href: '/dashboard/customers', icon: Users, category: 'Navigation' },
  { name: 'Suppliers', href: '/dashboard/suppliers', icon: Truck, category: 'Navigation' },
  { name: 'Pharmacy', href: '/dashboard/pharmacy', icon: Pill, category: 'Navigation' },
  { name: 'Reports', href: '/dashboard/reports', icon: FileText, category: 'Navigation' },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings, category: 'Navigation' },
];

const quickActions = [
  { name: 'New Sale', href: '/dashboard/pos', icon: ShoppingCart, category: 'Quick Actions' },
  { name: 'Add Product', href: '/dashboard/inventory', icon: Package, category: 'Quick Actions' },
  { name: 'Add Customer', href: '/dashboard/customers', icon: Users, category: 'Quick Actions' },
  { name: 'New Prescription', href: '/dashboard/pharmacy', icon: Pill, category: 'Quick Actions' },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        if ((e.metaKey || e.ctrlKey)) e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleSelect = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const allItems = [...navigationItems, ...quickActions];
  const filteredItems = allItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof allItems>);

  return (
    <>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
        >
          <CommandInput
            placeholder="Type a command or search..."
            value={search}
            onValueChange={setSearch}
            className="h-12 text-lg"
          />
          <CommandList>
            <CommandEmpty>
              <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                <Search className="w-12 h-12 mb-2 opacity-50" />
                <p>No results found for "{search}"</p>
              </div>
            </CommandEmpty>
            {Object.entries(groupedItems).map(([category, items]) => (
              <CommandGroup key={category} heading={category}>
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <CommandItem
                      key={item.name}
                      onSelect={() => handleSelect(item.href)}
                      className="flex items-center gap-3 py-3"
                    >
                      <Icon className="w-5 h-5 text-gray-500" />
                      <span className="flex-1">{item.name}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
          </CommandList>
        </motion.div>
      </CommandDialog>

      {/* Keyboard shortcut hint */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-gray-900 dark:bg-gray-700 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-2 shadow-lg">
          <kbd className="px-2 py-1 bg-gray-800 dark:bg-gray-600 rounded text-xs">⌘K</kbd>
          <span>to search</span>
        </div>
      </div>
    </>
  );
}
