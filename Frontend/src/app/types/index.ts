// Type definitions for the POS system

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  image?: string;
  barcode?: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  discount: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  totalPurchases: number;
  lastVisit: string;
}

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: 'admin' | 'cashier' | 'manager';
  email: string;
  active: boolean;
}

export interface Sale {
  id: string;
  date: string;
  cashier: string;
  customer?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'qr' | 'mixed';
  amountReceived?: number;
  change?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface MOESuggestion {
  type: 'product' | 'discount' | 'customer' | 'workflow';
  title: string;
  description: string;
  action?: () => void;
  priority: 'low' | 'medium' | 'high';
}

export interface DashboardStats {
  todaySales: number;
  todayTransactions: number;
  averageTransaction: number;
  lowStockItems: number;
  topProduct: string;
  topCategory: string;
}
