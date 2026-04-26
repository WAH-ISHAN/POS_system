import { Product, Category, Customer, User, Sale } from '../types';

export const categories: Category[] = [
  { id: 'beverages', name: 'Beverages', icon: 'Coffee', color: '#4A90E2' },
  { id: 'grocery', name: 'Grocery', icon: 'ShoppingBasket', color: '#7B68EE' },
  { id: 'snacks', name: 'Snacks', icon: 'Cookie', color: '#FF6B6B' },
  { id: 'household', name: 'Household', icon: 'Home', color: '#4ECDC4' },
  { id: 'cosmetics', name: 'Cosmetics', icon: 'Sparkles', color: '#FF69B4' },
  { id: 'dairy', name: 'Dairy', icon: 'Milk', color: '#95E1D3' },
];

export const products: Product[] = [
  // Beverages
  { id: 'p001', name: 'Coca Cola 500ml', price: 1.50, stock: 150, category: 'beverages', barcode: '001234567890' },
  { id: 'p002', name: 'Pepsi 500ml', price: 1.50, stock: 120, category: 'beverages', barcode: '001234567891' },
  { id: 'p003', name: 'Orange Juice 1L', price: 3.50, stock: 80, category: 'beverages', barcode: '001234567892' },
  { id: 'p004', name: 'Mineral Water 1L', price: 0.80, stock: 200, category: 'beverages', barcode: '001234567893' },
  { id: 'p005', name: 'Green Tea 500ml', price: 2.00, stock: 90, category: 'beverages', barcode: '001234567894' },
  { id: 'p006', name: 'Energy Drink 250ml', price: 2.50, stock: 60, category: 'beverages', barcode: '001234567895' },
  
  // Grocery
  { id: 'p007', name: 'White Rice 5kg', price: 12.00, stock: 45, category: 'grocery', barcode: '001234567896' },
  { id: 'p008', name: 'Pasta 500g', price: 2.50, stock: 70, category: 'grocery', barcode: '001234567897' },
  { id: 'p009', name: 'Olive Oil 1L', price: 8.50, stock: 35, category: 'grocery', barcode: '001234567898' },
  { id: 'p010', name: 'Sugar 1kg', price: 1.80, stock: 100, category: 'grocery', barcode: '001234567899' },
  { id: 'p011', name: 'Salt 500g', price: 0.90, stock: 150, category: 'grocery', barcode: '001234567900' },
  { id: 'p012', name: 'Flour 2kg', price: 3.20, stock: 55, category: 'grocery', barcode: '001234567901' },
  
  // Snacks
  { id: 'p013', name: 'Potato Chips 150g', price: 2.20, stock: 85, category: 'snacks', barcode: '001234567902' },
  { id: 'p014', name: 'Chocolate Bar 100g', price: 1.80, stock: 95, category: 'snacks', barcode: '001234567903' },
  { id: 'p015', name: 'Cookies Pack 200g', price: 3.00, stock: 70, category: 'snacks', barcode: '001234567904' },
  { id: 'p016', name: 'Nuts Mix 250g', price: 4.50, stock: 40, category: 'snacks', barcode: '001234567905' },
  { id: 'p017', name: 'Candy Bag 300g', price: 2.80, stock: 60, category: 'snacks', barcode: '001234567906' },
  { id: 'p018', name: 'Popcorn 200g', price: 2.00, stock: 8, category: 'snacks', barcode: '001234567907' },
  
  // Household
  { id: 'p019', name: 'Dish Soap 500ml', price: 2.50, stock: 65, category: 'household', barcode: '001234567908' },
  { id: 'p020', name: 'Laundry Detergent 2L', price: 7.50, stock: 40, category: 'household', barcode: '001234567909' },
  { id: 'p021', name: 'Toilet Paper 12-pack', price: 8.00, stock: 30, category: 'household', barcode: '001234567910' },
  { id: 'p022', name: 'Paper Towels 6-pack', price: 6.00, stock: 35, category: 'household', barcode: '001234567911' },
  { id: 'p023', name: 'Garbage Bags 30-pack', price: 5.50, stock: 50, category: 'household', barcode: '001234567912' },
  { id: 'p024', name: 'Air Freshener 300ml', price: 3.50, stock: 45, category: 'household', barcode: '001234567913' },
  
  // Cosmetics
  { id: 'p025', name: 'Shampoo 400ml', price: 6.50, stock: 55, category: 'cosmetics', barcode: '001234567914' },
  { id: 'p026', name: 'Conditioner 400ml', price: 6.50, stock: 50, category: 'cosmetics', barcode: '001234567915' },
  { id: 'p027', name: 'Body Lotion 250ml', price: 8.00, stock: 40, category: 'cosmetics', barcode: '001234567916' },
  { id: 'p028', name: 'Face Cream 50ml', price: 12.00, stock: 25, category: 'cosmetics', barcode: '001234567917' },
  { id: 'p029', name: 'Toothpaste 100ml', price: 3.50, stock: 80, category: 'cosmetics', barcode: '001234567918' },
  { id: 'p030', name: 'Hand Soap 250ml', price: 3.00, stock: 70, category: 'cosmetics', barcode: '001234567919' },
  
  // Dairy
  { id: 'p031', name: 'Fresh Milk 1L', price: 2.80, stock: 90, category: 'dairy', barcode: '001234567920' },
  { id: 'p032', name: 'Yogurt 500g', price: 3.20, stock: 75, category: 'dairy', barcode: '001234567921' },
  { id: 'p033', name: 'Cheese 200g', price: 4.50, stock: 60, category: 'dairy', barcode: '001234567922' },
  { id: 'p034', name: 'Butter 250g', price: 5.00, stock: 50, category: 'dairy', barcode: '001234567923' },
  { id: 'p035', name: 'Eggs 12-pack', price: 4.00, stock: 5, category: 'dairy', barcode: '001234567924' },
  { id: 'p036', name: 'Cream 200ml', price: 3.50, stock: 45, category: 'dairy', barcode: '001234567925' },
];

export const customers: Customer[] = [
  { id: 'c001', name: 'John Smith', phone: '+1-555-0101', email: 'john@email.com', address: '123 Main St', totalPurchases: 2450.50, lastVisit: '2026-04-05' },
  { id: 'c002', name: 'Sarah Johnson', phone: '+1-555-0102', email: 'sarah@email.com', address: '456 Oak Ave', totalPurchases: 1820.30, lastVisit: '2026-04-06' },
  { id: 'c003', name: 'Mike Wilson', phone: '+1-555-0103', email: 'mike@email.com', address: '789 Pine Rd', totalPurchases: 3100.75, lastVisit: '2026-04-04' },
  { id: 'c004', name: 'Emily Davis', phone: '+1-555-0104', email: 'emily@email.com', address: '321 Elm St', totalPurchases: 950.00, lastVisit: '2026-04-03' },
  { id: 'c005', name: 'David Brown', phone: '+1-555-0105', email: 'david@email.com', address: '654 Maple Dr', totalPurchases: 1560.40, lastVisit: '2026-04-06' },
];

export const users: User[] = [
  { id: 'u001', username: 'admin', fullName: 'Admin User', role: 'admin', email: 'admin@store.com', active: true },
  { id: 'u002', username: 'cashier1', fullName: 'Alice Cooper', role: 'cashier', email: 'alice@store.com', active: true },
  { id: 'u003', username: 'cashier2', fullName: 'Bob Martin', role: 'cashier', email: 'bob@store.com', active: true },
  { id: 'u004', username: 'manager1', fullName: 'Carol White', role: 'manager', email: 'carol@store.com', active: true },
  { id: 'u005', username: 'cashier3', fullName: 'Dan Green', role: 'cashier', email: 'dan@store.com', active: false },
];

export const recentSales: Sale[] = [
  {
    id: 'sale001',
    date: '2026-04-06 14:32:15',
    cashier: 'Alice Cooper',
    customer: 'John Smith',
    items: [
      { product: products[0], quantity: 2, discount: 0 },
      { product: products[12], quantity: 1, discount: 0 },
    ],
    subtotal: 5.20,
    discount: 0,
    tax: 0.52,
    total: 5.72,
    paymentMethod: 'cash',
    amountReceived: 10.00,
    change: 4.28,
  },
  {
    id: 'sale002',
    date: '2026-04-06 13:15:42',
    cashier: 'Bob Martin',
    items: [
      { product: products[6], quantity: 1, discount: 0 },
      { product: products[9], quantity: 2, discount: 0 },
    ],
    subtotal: 15.60,
    discount: 0,
    tax: 1.56,
    total: 17.16,
    paymentMethod: 'card',
  },
];

export const currentUser: User = users[1]; // Alice Cooper (cashier)
