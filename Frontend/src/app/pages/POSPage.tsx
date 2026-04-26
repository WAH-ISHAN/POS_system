import { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingCart, 
  Tag, 
  CreditCard, 
  Smartphone,
  DollarSign,
  Pause,
  Receipt,
  Sparkles,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { products, categories } from '../data/mockData';
import { Product, CartItem, MOESuggestion } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export function POSPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [globalDiscount, setGlobalDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'qr' | 'mixed'>('cash');
  const [amountReceived, setAmountReceived] = useState('');
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [smartMode, setSmartMode] = useState(true);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           p.barcode?.includes(searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discountAmount = (subtotal * globalDiscount) / 100;
  const taxRate = 10; // 10% tax
  const taxAmount = ((subtotal - discountAmount) * taxRate) / 100;
  const total = subtotal - discountAmount + taxAmount;

  // MOE Suggestions
  const moeSuggestions: MOESuggestion[] = useMemo(() => {
    const suggestions: MOESuggestion[] = [];
    
    if (cart.length > 0) {
      // Frequently bought together
      const hasSnacks = cart.some(item => item.product.category === 'snacks');
      const hasBeverages = cart.some(item => item.product.category === 'beverages');
      
      if (hasSnacks && !hasBeverages) {
        suggestions.push({
          type: 'product',
          title: 'Add Beverage?',
          description: 'Customers often buy drinks with snacks',
          priority: 'medium'
        });
      }

      // Bulk discount suggestion
      if (cart.length >= 5) {
        suggestions.push({
          type: 'discount',
          title: 'Bulk Discount Available',
          description: 'Apply 5% discount for 5+ items',
          action: () => setGlobalDiscount(5),
          priority: 'high'
        });
      }
    }

    // Low stock alert
    const lowStockInCart = cart.filter(item => item.product.stock < 10);
    if (lowStockInCart.length > 0) {
      suggestions.push({
        type: 'workflow',
        title: 'Low Stock Alert',
        description: `${lowStockInCart.length} item(s) in cart have low stock`,
        priority: 'high'
      });
    }

    return suggestions;
  }, [cart]);

  // Add to cart
  const addToCart = (product: Product) => {
    if (product.stock === 0) {
      toast.error('Product out of stock');
      return;
    }

    const existingItem = cart.find(item => item.product.id === product.id);
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        toast.error('Not enough stock');
        return;
      }
      setCart(cart.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1, discount: 0 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  // Update quantity
  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        if (newQty > item.product.stock) {
          toast.error('Not enough stock');
          return item;
        }
        return { ...item, quantity: Math.max(0, newQty) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  // Remove from cart
  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
    toast.info('Item removed from cart');
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
    setGlobalDiscount(0);
    setAmountReceived('');
    toast.info('Cart cleared');
  };

  // Hold bill
  const holdBill = () => {
    toast.success('Bill held successfully');
  };

  // Checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }
    setShowPaymentDialog(true);
  };

  // Confirm payment
  const confirmPayment = () => {
    const received = parseFloat(amountReceived) || 0;
    if (paymentMethod === 'cash' && received < total) {
      toast.error('Insufficient amount received');
      return;
    }

    toast.success('Payment successful!');
    setShowPaymentDialog(false);
    clearCart();
  };

  const change = Math.max(0, (parseFloat(amountReceived) || 0) - total);

  return (
    <div className="h-full flex bg-gray-50">
      {/* Left Sidebar - Categories */}
      <aside className="w-56 bg-white border-r border-gray-200 p-4">
        <div className="mb-4">
          <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Smart Mode</span>
            <button
              onClick={() => setSmartMode(!smartMode)}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                smartMode ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                smartMode ? 'translate-x-5' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-50 text-blue-700 font-medium'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            All Products
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* MOE Suggestions */}
        {smartMode && moeSuggestions.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-purple-600" />
              <h4 className="text-xs font-semibold text-gray-900">Smart Suggestions</h4>
            </div>
            <div className="space-y-2">
              {moeSuggestions.map((suggestion, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg border text-xs ${
                    suggestion.priority === 'high'
                      ? 'bg-orange-50 border-orange-200'
                      : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <p className="font-medium text-gray-900">{suggestion.title}</p>
                  <p className="text-gray-600 text-[10px] mt-0.5">{suggestion.description}</p>
                  {suggestion.action && (
                    <button
                      onClick={suggestion.action}
                      className="mt-1 text-blue-600 hover:text-blue-700 font-medium text-[10px]"
                    >
                      Apply
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Center - Product Grid */}
      <div className="flex-1 flex flex-col">
        {/* Search Bar */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="relative max-w-2xl">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search products by name or barcode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredProducts.map(product => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white border border-gray-200 rounded-lg p-3 hover:border-blue-400 hover:shadow-md transition-all text-left group"
              >
                {/* Product Image Placeholder */}
                <div className="w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg mb-2 flex items-center justify-center">
                  <ShoppingCart size={32} className="text-gray-300" />
                </div>

                {/* Product Info */}
                <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2 group-hover:text-blue-700">
                  {product.name}
                </h4>
                <p className="text-lg font-bold text-blue-600 mb-1">
                  ${product.price.toFixed(2)}
                </p>
                
                {/* Stock Status */}
                <div className="flex items-center justify-between">
                  <Badge 
                    variant={product.stock > 20 ? 'default' : product.stock > 0 ? 'secondary' : 'destructive'}
                    className="text-xs"
                  >
                    {product.stock > 0 ? `Stock: ${product.stock}` : 'Out of Stock'}
                  </Badge>
                  {product.stock < 10 && product.stock > 0 && (
                    <AlertCircle size={14} className="text-orange-500" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Cart & Billing */}
      <aside className="w-96 bg-white border-l border-gray-200 flex flex-col">
        {/* Cart Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <ShoppingCart size={20} />
              Cart ({cart.length})
            </h3>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-red-600 hover:text-red-700 font-medium"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-auto p-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <ShoppingCart size={48} className="mb-2" />
              <p className="text-sm">Cart is empty</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cart.map(item => (
                <div
                  key={item.product.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-3"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm flex-1">
                      {item.product.name}
                    </h4>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, -1)}
                        className="w-7 h-7 rounded bg-white border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, 1)}
                        className="w-7 h-7 rounded bg-white border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-gray-500">${item.product.price.toFixed(2)} each</p>
                      <p className="font-bold text-blue-600">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary & Actions */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200">
            {/* Discount Section */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Tag size={16} className="text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Discount (%)</span>
              </div>
              <Input
                type="number"
                min="0"
                max="100"
                value={globalDiscount}
                onChange={(e) => setGlobalDiscount(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                className="h-9"
                placeholder="0"
              />
            </div>

            {/* Price Summary */}
            <div className="p-4 border-b border-gray-200 space-y-2 bg-gray-50">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              {globalDiscount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({globalDiscount}%):</span>
                  <span className="font-medium">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax ({taxRate}%):</span>
                <span className="font-medium">${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-300">
                <span>Total:</span>
                <span className="text-blue-600">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-4 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={holdBill}
                  className="h-10"
                >
                  <Pause size={16} className="mr-2" />
                  Hold
                </Button>
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="h-10"
                >
                  <Trash2 size={16} className="mr-2" />
                  Clear
                </Button>
              </div>
              <Button
                onClick={handleCheckout}
                className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold text-base"
              >
                <Receipt size={20} className="mr-2" />
                Checkout - ${total.toFixed(2)}
              </Button>
            </div>
          </div>
        )}
      </aside>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Payment</DialogTitle>
            <DialogDescription>
              Total amount: ${total.toFixed(2)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Payment Methods */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <DollarSign size={24} className="mx-auto mb-1" />
                  <p className="text-xs font-medium">Cash</p>
                </button>
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CreditCard size={24} className="mx-auto mb-1" />
                  <p className="text-xs font-medium">Card</p>
                </button>
                <button
                  onClick={() => setPaymentMethod('qr')}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    paymentMethod === 'qr'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Smartphone size={24} className="mx-auto mb-1" />
                  <p className="text-xs font-medium">QR Pay</p>
                </button>
              </div>
            </div>

            {/* Amount Received (for cash) */}
            {paymentMethod === 'cash' && (
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Amount Received
                </label>
                <Input
                  type="number"
                  step="0.01"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                  placeholder="0.00"
                  className="h-11 text-lg"
                  autoFocus
                />
                {change > 0 && (
                  <p className="mt-2 text-sm text-green-600 font-medium">
                    Change: ${change.toFixed(2)}
                  </p>
                )}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmPayment} className="bg-green-600 hover:bg-green-700">
              Confirm Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
