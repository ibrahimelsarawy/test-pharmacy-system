'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
  Crown,
  Star,
  Award,
  TrendingUp,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ShoppingCart,
  Gift,
  Users,
} from 'lucide-react';

// Demo customers data
const demoCustomers = [
  {
    id: '1',
    name: 'John Doe',
    phone: '+20 123 456 7890',
    email: 'john.doe@email.com',
    address: '123 Main St, Cairo',
    loyaltyPoints: 2500,
    isVIP: true,
    totalPurchases: 45,
    lifetimeValue: 1250.0,
    favoriteCategories: ['Medicines', 'Personal Care'],
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Jane Smith',
    phone: '+20 987 654 3210',
    email: 'jane.smith@email.com',
    address: '456 Oak Ave, Alexandria',
    loyaltyPoints: 1800,
    isVIP: true,
    totalPurchases: 32,
    lifetimeValue: 890.0,
    favoriteCategories: ['Medical Devices', 'Food & Beverages'],
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    name: 'Ahmed Hassan',
    phone: '+20 555 123 4567',
    email: 'ahmed.hassan@email.com',
    address: '789 Pine Rd, Giza',
    loyaltyPoints: 950,
    isVIP: false,
    totalPurchases: 18,
    lifetimeValue: 450.0,
    favoriteCategories: ['Medicines'],
    createdAt: '2024-03-10',
  },
  {
    id: '4',
    name: 'Sarah Mohamed',
    phone: '+20 444 987 6543',
    email: 'sarah.mohamed@email.com',
    address: '321 Elm St, Mansoura',
    loyaltyPoints: 3200,
    isVIP: true,
    totalPurchases: 67,
    lifetimeValue: 2100.0,
    favoriteCategories: ['Personal Care', 'Household', 'Baby Products'],
    createdAt: '2023-11-05',
  },
  {
    id: '5',
    name: 'Omar Ali',
    phone: '+20 333 456 7890',
    email: 'omar.ali@email.com',
    address: '654 Maple Dr, Tanta',
    loyaltyPoints: 450,
    isVIP: false,
    totalPurchases: 8,
    lifetimeValue: 180.0,
    favoriteCategories: ['Medical Devices'],
    createdAt: '2024-04-01',
  },
];

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVIP, setFilterVIP] = useState(false);

  const filteredCustomers = demoCustomers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      (customer.email && customer.email.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesVIP = !filterVIP || customer.isVIP;
    return matchesSearch && matchesVIP;
  });

  const totalCustomers = filteredCustomers.length;
  const vipCustomers = filteredCustomers.filter((c) => c.isVIP).length;
  const totalLoyaltyPoints = filteredCustomers.reduce((sum, c) => sum + c.loyaltyPoints, 0);
  const totalLifetimeValue = filteredCustomers.reduce((sum, c) => sum + c.lifetimeValue, 0);

  const getLoyaltyTier = (points: number) => {
    if (points >= 3000) return { tier: 'Platinum', color: 'bg-purple-600', icon: Crown };
    if (points >= 2000) return { tier: 'Gold', color: 'bg-yellow-500', icon: Star };
    if (points >= 1000) return { tier: 'Silver', color: 'bg-gray-400', icon: Award };
    return { tier: 'Bronze', color: 'bg-orange-600', icon: Award };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Customer CRM</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage customers, loyalty programs, and track engagement</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Customers</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalCustomers}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">VIP Customers</p>
                <p className="text-2xl font-bold text-purple-600">{vipCustomers}</p>
              </div>
              <Crown className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Points</p>
                <p className="text-2xl font-bold text-yellow-600">{totalLoyaltyPoints.toLocaleString()}</p>
              </div>
              <Star className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Lifetime Value</p>
                <p className="text-2xl font-bold text-green-600">${totalLifetimeValue.toFixed(2)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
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
                placeholder="Search by name, phone, or email..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant={filterVIP ? 'default' : 'outline'}
              onClick={() => setFilterVIP(!filterVIP)}
              className={filterVIP ? 'bg-purple-600' : ''}
            >
              <Crown className="w-4 h-4 mr-2" />
              VIP Only
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Customers ({filteredCustomers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Loyalty</TableHead>
                  <TableHead>Purchases</TableHead>
                  <TableHead>Lifetime Value</TableHead>
                  <TableHead>Favorite Categories</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => {
                  const loyaltyTier = getLoyaltyTier(customer.loyaltyPoints);
                  const LoyaltyIcon = loyaltyTier.icon;
                  return (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 ${loyaltyTier.color} rounded-full flex items-center justify-center`}>
                            <LoyaltyIcon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{customer.name}</p>
                              {customer.isVIP && (
                                <Badge className="bg-purple-600">
                                  <Crown className="w-3 h-3 mr-1" />
                                  VIP
                                </Badge>
                              )}
                            </div>
                            <Badge variant="outline" className="text-xs mt-1">
                              {loyaltyTier.tier}
                            </Badge>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-3 h-3 text-gray-400" />
                            {customer.phone}
                          </div>
                          {customer.email && (
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <Mail className="w-3 h-3" />
                              {customer.email}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <p className="font-bold text-lg">{customer.loyaltyPoints.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">points</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-2">
                            <ShoppingCart className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">{customer.totalPurchases}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-bold text-green-600">${customer.lifetimeValue.toFixed(2)}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {customer.favoriteCategories.map((cat) => (
                            <Badge key={cat} variant="secondary" className="text-xs">
                              {cat}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {new Date(customer.createdAt).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon">
                            <Gift className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Award className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <ShoppingCart className="w-4 h-4" />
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
