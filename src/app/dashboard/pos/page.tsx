'use client';

import { useState, useEffect } from 'react';
import { usePOSStore } from '@/stores/pos-store';
import { useInventoryStore } from '@/stores/inventory-store';
import { useCustomerStore } from '@/stores/customer-store';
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
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Scan,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Smartphone,
  Wallet,
  DollarSign,
  Printer,
  X,
  User,
  Tag,
  Percent,
  ShoppingCart,
} from 'lucide-react';

// Demo products for POS
const demoProducts = [
  { id: '1', name: 'Paracetamol 500mg', sku: 'PAR001', barcode: '1234567890123', price: 2.5, stock: 150, category: 'Medicines' },
  { id: '2', name: 'Vitamin C 1000mg', sku: 'VIT001', barcode: '1234567890124', price: 5.0, stock: 200, category: 'Medicines' },
  { id: '3', name: 'Face Mask (50pcs)', sku: 'MAS001', barcode: '1234567890125', price: 5.0, stock: 80, category: 'Personal Care' },
  { id: '4', name: 'Hand Sanitizer 500ml', sku: 'SAN001', barcode: '1234567890126', price: 4.5, stock: 120, category: 'Personal Care' },
  { id: '5', name: 'Digital Thermometer', sku: 'THE001', barcode: '1234567890127', price: 15.0, stock: 45, category: 'Medical Devices' },
  { id: '6', name: 'Blood Pressure Monitor', sku: 'BPM001', barcode: '1234567890128', price: 45.0, stock: 20, category: 'Medical Devices' },
  { id: '7', name: 'N95 Mask (10pcs)', sku: 'N95001', barcode: '1234567890129', price: 12.0, stock: 60, category: 'Personal Care' },
  { id: '8', name: 'Alcohol Swabs (100pcs)', sku: 'ALC001', barcode: '1234567890130', price: 3.0, stock: 180, category: 'Medical Supplies' },
];

export default function POSPage() {
  const { cart, addToCart, removeFromCart, updateCartItem, calculateTotals, createOrder, isProcessing } = usePOSStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [discount, setDiscount] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('cash');
  const [paymentAmount, setPaymentAmount] = useState(0);
  const { subtotal, tax, total } = calculateTotals();

  const filteredProducts = demoProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.barcode.includes(searchQuery)
  );

  const handleAddToCart = (product: any) => {
    addToCart({
      productId: product.id,
      productName: product.name,
      quantity: 1,
      price: product.price,
      discount: 0,
      total: product.price,
    });
  };

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartItem(productId, newQuantity);
    }
  };

  const handlePayment = async () => {
    const paymentDetails: any = {};
    
    switch (selectedPaymentMethod) {
      case 'cash':
        paymentDetails.cash = paymentAmount;
        break;
      case 'credit_card':
        paymentDetails.creditCard = paymentAmount;
        break;
      case 'vodafone_cash':
        paymentDetails.vodafoneCash = paymentAmount;
        break;
      case 'instapay':
        paymentDetails.instapay = paymentAmount;
        break;
      case 'mixed':
        // For mixed payments, you'd need a more complex UI
        paymentDetails.cash = paymentAmount;
        break;
    }

    await createOrder(selectedPaymentMethod as any, paymentDetails);
    setShowPaymentModal(false);
    setPaymentAmount(0);
  };

  const handleBarcodeScan = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchQuery) {
      const product = demoProducts.find((p) => p.barcode === searchQuery || p.sku === searchQuery);
      if (product) {
        handleAddToCart(product);
        setSearchQuery('');
      }
    }
  };

  return (
    <div className="flex gap-6">
      {/* Products Section */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Search Bar */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search products, scan barcode, or enter SKU..."
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  onKeyDown={handleBarcodeScan}
                  className="pl-10 h-12"
                />
              </div>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Scan className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer h-full"
                  onClick={() => handleAddToCart(product)}
                >
                  <CardContent className="p-4 flex flex-col h-full">
                    <div className="flex-1">
                      <Badge variant="secondary" className="mb-2 text-xs">
                        {product.category}
                      </Badge>
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">{product.name}</h3>
                      <p className="text-xs text-gray-500 mb-2">SKU: {product.sku}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-lg font-bold text-blue-600">
                        ${product.price.toFixed(2)}
                      </span>
                      <Badge variant={product.stock < 20 ? 'destructive' : 'secondary'}>
                        {product.stock} in stock
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-96 flex flex-col gap-4">
        {/* Customer Selection */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <User className="w-4 h-4" />
              Customer
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
              <SelectTrigger>
                <SelectValue placeholder="Walk-in Customer" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="walk-in">Walk-in Customer</SelectItem>
                <SelectItem value="vip-1">John Doe (VIP)</SelectItem>
                <SelectItem value="vip-2">Jane Smith (VIP)</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Cart Items */}
        <Card className="flex-1 border-0 shadow-lg flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Cart Items ({cart.length})</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto pt-0">
            <AnimatePresence>
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <ShoppingCart className="w-12 h-12 mb-2" />
                  <p className="text-sm">Cart is empty</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <motion.div
                      key={item.productId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.productName}</p>
                        <p className="text-xs text-gray-500">${item.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="text-right min-w-[60px]">
                        <p className="text-sm font-bold">${item.total.toFixed(2)}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500 hover:text-red-700"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (14%)</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Discount</span>
                <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t pt-3 flex justify-between">
              <span className="font-bold text-lg">Total</span>
              <span className="font-bold text-lg text-blue-600">${total.toFixed(2)}</span>
            </div>
            <Button
              className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium shadow-lg"
              disabled={cart.length === 0 || isProcessing}
              onClick={() => {
                setPaymentAmount(total);
                setShowPaymentModal(true);
              }}
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                'Proceed to Payment'
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowPaymentModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Payment</h2>
                <Button variant="ghost" size="icon" onClick={() => setShowPaymentModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Amount</p>
                  <p className="text-3xl font-bold text-blue-600">${total.toFixed(2)}</p>
                </div>

                <div>
                  <Label>Payment Method</Label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <Button
                      variant={selectedPaymentMethod === 'cash' ? 'default' : 'outline'}
                      className="h-16 flex flex-col gap-1"
                      onClick={() => setSelectedPaymentMethod('cash')}
                    >
                      <DollarSign className="w-5 h-5" />
                      <span className="text-xs">Cash</span>
                    </Button>
                    <Button
                      variant={selectedPaymentMethod === 'credit_card' ? 'default' : 'outline'}
                      className="h-16 flex flex-col gap-1"
                      onClick={() => setSelectedPaymentMethod('credit_card')}
                    >
                      <CreditCard className="w-5 h-5" />
                      <span className="text-xs">Credit Card</span>
                    </Button>
                    <Button
                      variant={selectedPaymentMethod === 'vodafone_cash' ? 'default' : 'outline'}
                      className="h-16 flex flex-col gap-1"
                      onClick={() => setSelectedPaymentMethod('vodafone_cash')}
                    >
                      <Smartphone className="w-5 h-5" />
                      <span className="text-xs">Vodafone Cash</span>
                    </Button>
                    <Button
                      variant={selectedPaymentMethod === 'instapay' ? 'default' : 'outline'}
                      className="h-16 flex flex-col gap-1"
                      onClick={() => setSelectedPaymentMethod('instapay')}
                    >
                      <Wallet className="w-5 h-5" />
                      <span className="text-xs">Instapay</span>
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Amount Received</Label>
                  <Input
                    type="number"
                    value={paymentAmount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentAmount(parseFloat(e.target.value) || 0)}
                    className="mt-2 h-12 text-2xl font-bold"
                    placeholder="0.00"
                  />
                  {paymentAmount > total && (
                    <p className="text-sm text-green-600 mt-1">
                      Change: ${(paymentAmount - total).toFixed(2)}
                    </p>
                  )}
                </div>

                <Button
                  className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium shadow-lg"
                  disabled={paymentAmount < total || isProcessing}
                  onClick={handlePayment}
                >
                  {isProcessing ? 'Processing...' : 'Complete Payment'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
