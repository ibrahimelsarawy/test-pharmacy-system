'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DollarSign,
  ShoppingCart,
  Package,
  TrendingUp,
  AlertTriangle,
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const kpiData = [
  {
    title: 'Daily Revenue',
    value: '$12,453',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-green-600',
  },
  {
    title: 'Monthly Revenue',
    value: '$345,678',
    change: '+8.2%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-blue-600',
  },
  {
    title: 'Net Profit',
    value: '$67,890',
    change: '+15.3%',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-purple-600',
  },
  {
    title: 'Total Orders',
    value: '1,234',
    change: '+5.7%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'text-orange-600',
  },
  {
    title: 'Inventory Value',
    value: '$234,567',
    change: '-2.1%',
    trend: 'down',
    icon: Package,
    color: 'text-cyan-600',
  },
  {
    title: 'Low Stock Items',
    value: '23',
    change: '+3',
    trend: 'up',
    icon: AlertTriangle,
    color: 'text-red-600',
  },
  {
    title: 'Expired Items',
    value: '5',
    change: '-2',
    trend: 'down',
    icon: AlertTriangle,
    color: 'text-red-600',
  },
  {
    title: 'Active Customers',
    value: '856',
    change: '+12.4%',
    trend: 'up',
    icon: Users,
    color: 'text-indigo-600',
  },
];

const revenueData = [
  { month: 'Jan', revenue: 40000, profit: 24000 },
  { month: 'Feb', revenue: 30000, profit: 13980 },
  { month: 'Mar', revenue: 20000, profit: 9800 },
  { month: 'Apr', revenue: 27800, profit: 13900 },
  { month: 'May', revenue: 18900, profit: 8000 },
  { month: 'Jun', revenue: 23900, profit: 14000 },
  { month: 'Jul', revenue: 34900, profit: 21000 },
  { month: 'Aug', revenue: 40000, profit: 24000 },
  { month: 'Sep', revenue: 38000, profit: 22000 },
  { month: 'Oct', revenue: 45000, profit: 27000 },
  { month: 'Nov', revenue: 52000, profit: 31000 },
  { month: 'Dec', revenue: 60000, profit: 36000 },
];

const categoryData = [
  { name: 'Medicines', value: 400 },
  { name: 'Personal Care', value: 300 },
  { name: 'Food & Beverages', value: 200 },
  { name: 'Household', value: 150 },
  { name: 'Baby Products', value: 100 },
];

const topProductsData = [
  { name: 'Paracetamol 500mg', sales: 1200, revenue: 2400 },
  { name: 'Vitamin C 1000mg', sales: 980, revenue: 4900 },
  { name: 'Face Mask (50pcs)', sales: 850, revenue: 4250 },
  { name: 'Hand Sanitizer', sales: 720, revenue: 3600 },
  { name: 'Thermometer', sales: 650, revenue: 3250 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Executive Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {kpi.title}
                </CardTitle>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {kpi.value}
                </div>
                <div className="flex items-center mt-1">
                  {kpi.trend === 'up' ? (
                    <ArrowUpRight className="w-4 h-4 text-green-600 mr-1" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-600 mr-1" />
                  )}
                  <span
                    className={`text-sm ${
                      kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {kpi.change}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                    from last month
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Revenue & Profit Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Sales by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer  height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Top Products */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProductsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#3b82f6" name="Units Sold" />
                <Bar dataKey="revenue" fill="#8b5cf6" name="Revenue ($)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
