'use client';

import { useState } from 'react';
import { useInventoryStore } from '@/stores/inventory-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { motion } from 'framer-motion';
import {
  Search,
  Plus,
  Filter,
  Download,
  AlertTriangle,
  Package,
  TrendingUp,
  Calendar,
  Barcode,
  QrCode,
} from 'lucide-react';

// Demo inventory data
const demoInventory = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    sku: 'PAR001',
    barcode: '1234567890123',
    qrCode: 'QR001',
    category: 'Medicines',
    supplier: 'PharmaCorp',
    cost: 1.5,
    sellingPrice: 2.5,
    quantity: 150,
    minStock: 50,
    maxStock: 500,
    batchNumber: 'BATCH-001',
    expiryDate: '2025-12-31',
    prescriptionRequired: true,
    isMedicine: true,
  },
  {
    id: '2',
    name: 'Vitamin C 1000mg',
    sku: 'VIT001',
    barcode: '1234567890124',
    qrCode: 'QR002',
    category: 'Medicines',
    supplier: 'HealthPlus',
    cost: 3.0,
    sellingPrice: 5.0,
    quantity: 200,
    minStock: 100,
    maxStock: 400,
    batchNumber: 'BATCH-002',
    expiryDate: '2026-06-30',
    prescriptionRequired: false,
    isMedicine: true,
  },
  {
    id: '3',
    name: 'Face Mask (50pcs)',
    sku: 'MAS001',
    barcode: '1234567890125',
    qrCode: 'QR003',
    category: 'Personal Care',
    supplier: 'SafetyFirst',
    cost: 3.0,
    sellingPrice: 5.0,
    quantity: 80,
    minStock: 30,
    maxStock: 200,
    batchNumber: 'BATCH-003',
    expiryDate: '2027-01-15',
    prescriptionRequired: false,
    isMedicine: false,
  },
  {
    id: '4',
    name: 'Hand Sanitizer 500ml',
    sku: 'SAN001',
    barcode: '1234567890126',
    qrCode: 'QR004',
    category: 'Personal Care',
    supplier: 'CleanCo',
    cost: 2.5,
    sellingPrice: 4.5,
    quantity: 25,
    minStock: 50,
    maxStock: 150,
    batchNumber: 'BATCH-004',
    expiryDate: '2025-08-20',
    prescriptionRequired: false,
    isMedicine: false,
  },
  {
    id: '5',
    name: 'Digital Thermometer',
    sku: 'THE001',
    barcode: '1234567890127',
    qrCode: 'QR005',
    category: 'Medical Devices',
    supplier: 'MedTech',
    cost: 10.0,
    sellingPrice: 15.0,
    quantity: 45,
    minStock: 20,
    maxStock: 100,
    batchNumber: 'BATCH-005',
    expiryDate: null,
    prescriptionRequired: false,
    isMedicine: false,
  },
];

const categories = ['All', 'Medicines', 'Personal Care', 'Medical Devices', 'Food & Beverages', 'Household'];

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredInventory = demoInventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.barcode.includes(searchQuery);
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStockStatus = (item: any) => {
    if (item.quantity <= item.minStock) return { label: 'Low Stock', color: 'destructive' };
    if (item.quantity >= item.maxStock) return { label: 'Overstocked', color: 'secondary' };
    return { label: 'In Stock', color: 'default' };
  };

  const getExpiryStatus = (expiryDate: string | null) => {
    if (!expiryDate) return { label: 'N/A', color: 'secondary' };
    const today = new Date();
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) return { label: 'Expired', color: 'destructive' };
    if (daysUntilExpiry < 30) return { label: 'Expiring Soon', color: 'destructive' };
    if (daysUntilExpiry < 90) return { label: 'Expiring', color: 'secondary' };
    return { label: 'Good', color: 'default' };
  };

  const totalValue = filteredInventory.reduce((sum, item) => sum + item.quantity * item.cost, 0);
  const lowStockCount = filteredInventory.filter((item) => item.quantity <= item.minStock).length;
  const expiredCount = filteredInventory.filter((item) => {
    if (!item.expiryDate) return false;
    return new Date(item.expiryDate) < new Date();
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Inventory Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your products, track stock, and monitor expiry dates</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Products</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{filteredInventory.length}</p>
              </div>
              <Package className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Value</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">${totalValue.toFixed(2)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Low Stock</p>
                <p className="text-2xl font-bold text-red-600">{lowStockCount}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Expired</p>
                <p className="text-2xl font-bold text-red-600">{expiredCount}</p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search by name, SKU, or barcode..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Products ({filteredInventory.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Expiry</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => {
                  const stockStatus = getStockStatus(item);
                  const expiryStatus = getExpiryStatus(item.expiryDate);
                  return (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <div className="flex gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                <Barcode className="w-3 h-3 mr-1" />
                                {item.barcode}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                <QrCode className="w-3 h-3 mr-1" />
                                {item.qrCode}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        <div className="text-center">
                          <p className="font-bold">{item.quantity}</p>
                          <p className="text-xs text-gray-500">Min: {item.minStock}</p>
                        </div>
                      </TableCell>
                      <TableCell>${item.cost.toFixed(2)}</TableCell>
                      <TableCell className="font-bold text-green-600">${item.sellingPrice.toFixed(2)}</TableCell>
                      <TableCell className="font-mono text-sm">{item.batchNumber}</TableCell>
                      <TableCell>
                        <Badge variant={expiryStatus.color as any}>{expiryStatus.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={stockStatus.color as any}>{stockStatus.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon">
                            <Barcode className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <QrCode className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
