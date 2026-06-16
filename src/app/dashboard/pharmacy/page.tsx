'use client';

import { useState } from 'react';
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
  Pill,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  User,
  Stethoscope,
  AlertCircle,
  Info,
  Shield,
} from 'lucide-react';

// Demo prescriptions data
const demoPrescriptions = [
  {
    id: '1',
    customerName: 'John Doe',
    doctorName: 'Dr. Ahmed Hassan',
    medicines: [
      { productName: 'Amoxicillin 500mg', dosage: '1 tablet 3x daily', quantity: 21, instructions: 'Take with food' },
      { productName: 'Ibuprofen 400mg', dosage: '1 tablet as needed', quantity: 10, instructions: 'For pain relief' },
    ],
    status: 'pending',
    createdAt: '2024-06-15',
  },
  {
    id: '2',
    customerName: 'Jane Smith',
    doctorName: 'Dr. Sarah Mohamed',
    medicines: [
      { productName: 'Metformin 500mg', dosage: '1 tablet 2x daily', quantity: 60, instructions: 'Take with meals' },
      { productName: 'Vitamin D3', dosage: '1 tablet daily', quantity: 30, instructions: 'Take in morning' },
    ],
    status: 'dispensed',
    createdAt: '2024-06-14',
  },
  {
    id: '3',
    customerName: 'Ahmed Ali',
    doctorName: 'Dr. Omar Khaled',
    medicines: [
      { productName: 'Lisinopril 10mg', dosage: '1 tablet daily', quantity: 30, instructions: 'Take in morning' },
    ],
    status: 'pending',
    createdAt: '2024-06-15',
  },
];

// Demo drug interactions
const demoInteractions = [
  {
    drug1: 'Warfarin',
    drug2: 'Aspirin',
    severity: 'high',
    description: 'Increased risk of bleeding',
    recommendation: 'Monitor INR closely, consider alternative',
  },
  {
    drug1: 'ACE Inhibitors',
    drug2: 'Potassium Supplements',
    severity: 'high',
    description: 'Risk of hyperkalemia',
    recommendation: 'Monitor potassium levels regularly',
  },
  {
    drug1: 'Statins',
    drug2: 'Grapefruit Juice',
    severity: 'medium',
    description: 'Increased statin concentration',
    recommendation: 'Avoid grapefruit consumption',
  },
];

export default function PharmacyPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showInteractionModal, setShowInteractionModal] = useState(false);

  const filteredPrescriptions = demoPrescriptions.filter((prescription) => {
    const matchesSearch =
      prescription.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prescription.doctorName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || prescription.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'dispensed':
        return <Badge variant="default" className="bg-green-600"><CheckCircle className="w-3 h-3 mr-1" />Dispensed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive"><AlertCircle className="w-3 h-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return <Badge variant="destructive"><AlertTriangle className="w-3 h-3 mr-1" />High</Badge>;
      case 'medium':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800"><Info className="w-3 h-3 mr-1" />Medium</Badge>;
      case 'low':
        return <Badge variant="outline"><Info className="w-3 h-3 mr-1" />Low</Badge>;
      default:
        return <Badge variant="secondary">{severity}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pharmacy Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage prescriptions, drug interactions, and pharmacy operations</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          New Prescription
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Prescriptions</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{demoPrescriptions.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {demoPrescriptions.filter((p) => p.status === 'pending').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Dispensed Today</p>
                <p className="text-2xl font-bold text-green-600">
                  {demoPrescriptions.filter((p) => p.status === 'dispensed').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Drug Interactions</p>
                <p className="text-2xl font-bold text-red-600">{demoInteractions.length}</p>
              </div>
              <Shield className="w-8 h-8 text-red-600" />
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
                placeholder="Search by customer or doctor name..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="dispensed">Dispensed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => setShowInteractionModal(true)}>
              <Shield className="w-4 h-4 mr-2" />
              Check Interactions
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Prescriptions Table */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Prescriptions ({filteredPrescriptions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Prescription ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Medicines</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPrescriptions.map((prescription) => (
                  <TableRow key={prescription.id}>
                    <TableCell className="font-mono text-sm">RX-{prescription.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        {prescription.customerName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Stethoscope className="w-4 h-4 text-gray-400" />
                        {prescription.doctorName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {prescription.medicines.map((med, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <Pill className="w-3 h-3 text-blue-600" />
                            <span>{med.productName}</span>
                            <Badge variant="outline" className="text-xs">x{med.quantity}</Badge>
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(prescription.status)}</TableCell>
                    <TableCell>
                      {new Date(prescription.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {prescription.status === 'pending' && (
                          <Button variant="outline" size="sm">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Dispense
                          </Button>
                        )}
                        <Button variant="ghost" size="icon">
                          <FileText className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Drug Interactions Section */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Common Drug Interactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {demoInteractions.map((interaction, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 border rounded-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <Pill className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">{interaction.drug1}</span>
                    </div>
                    <span className="text-gray-400">+</span>
                    <div className="flex items-center gap-2">
                      <Pill className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">{interaction.drug2}</span>
                    </div>
                  </div>
                  {getSeverityBadge(interaction.severity)}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  {interaction.description}
                </p>
                <p className="text-sm text-blue-600">
                  <Info className="w-3 h-3 inline mr-1" />
                  {interaction.recommendation}
                </p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
