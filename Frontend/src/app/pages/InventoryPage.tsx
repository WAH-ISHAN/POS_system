import { useState } from 'react';
import { AlertTriangle, TrendingDown, Package, RefreshCw } from 'lucide-react';
import { products } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export function InventoryPage() {
  const [inventory, setInventory] = useState(products);
  const [showRestockDialog, setShowRestockDialog] = useState(false);
  const [restockProduct, setRestockProduct] = useState<typeof products[0] | null>(null);
  const [restockQty, setRestockQty] = useState('');

  const lowStockProducts = inventory.filter(p => p.stock < 10);
  const outOfStockProducts = inventory.filter(p => p.stock === 0);
  const totalValue = inventory.reduce((sum, p) => sum + (p.price * p.stock), 0);

  const openRestockDialog = (product: typeof products[0]) => {
    setRestockProduct(product);
    setRestockQty('');
    setShowRestockDialog(true);
  };

  const handleRestock = () => {
    if (!restockProduct || !restockQty || parseInt(restockQty) <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }

    setInventory(inventory.map(p =>
      p.id === restockProduct.id
        ? { ...p, stock: p.stock + parseInt(restockQty) }
        : p
    ));

    toast.success(`${restockProduct.name} restocked with ${restockQty} units`);
    setShowRestockDialog(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
        <p className="text-gray-600 mt-1">Monitor and manage your stock levels</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{inventory.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                <Package className="text-blue-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Low Stock</p>
                <p className="text-2xl font-bold text-orange-600">{lowStockProducts.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center">
                <TrendingDown className="text-orange-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600">{outOfStockProducts.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                <AlertTriangle className="text-red-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Value</p>
                <p className="text-2xl font-bold text-green-600">${totalValue.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center">
                <TrendingDown className="text-green-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {lowStockProducts.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-900">
              <AlertTriangle size={20} />
              Low Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockProducts.slice(0, 5).map(product => (
                <div key={product.id} className="flex items-center justify-between bg-white p-3 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-xs text-gray-500">Only {product.stock} units left</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => openRestockDialog(product)}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    <RefreshCw size={14} className="mr-1" />
                    Restock
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Inventory Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Unit Price</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Stock</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Total Value</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(product => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                        <Package size={20} className="text-gray-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700 capitalize">{product.category}</td>
                  <td className="py-3 px-4 text-right font-medium text-gray-900">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`font-bold ${
                      product.stock === 0 ? 'text-red-600' :
                      product.stock < 10 ? 'text-orange-600' :
                      'text-gray-900'
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    ${(product.price * product.stock).toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Badge
                      variant={
                        product.stock === 0 ? 'destructive' :
                        product.stock < 10 ? 'secondary' :
                        'default'
                      }
                    >
                      {product.stock === 0 ? 'Out' : product.stock < 10 ? 'Low' : 'Good'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openRestockDialog(product)}
                    >
                      <RefreshCw size={14} className="mr-1" />
                      Restock
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Restock Dialog */}
      <Dialog open={showRestockDialog} onOpenChange={setShowRestockDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Restock Product</DialogTitle>
          </DialogHeader>

          {restockProduct && (
            <div className="space-y-4 py-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Product</p>
                <p className="font-semibold text-gray-900 mt-1">{restockProduct.name}</p>
                <p className="text-sm text-gray-600 mt-2">Current Stock</p>
                <p className="font-semibold text-gray-900 mt-1">{restockProduct.stock} units</p>
              </div>

              <div>
                <Label htmlFor="restock-qty">Quantity to Add</Label>
                <Input
                  id="restock-qty"
                  type="number"
                  min="1"
                  value={restockQty}
                  onChange={(e) => setRestockQty(e.target.value)}
                  placeholder="Enter quantity"
                  className="mt-2"
                  autoFocus
                />
              </div>

              {restockQty && parseInt(restockQty) > 0 && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    New stock level: <span className="font-bold">
                      {restockProduct.stock + parseInt(restockQty)} units
                    </span>
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRestockDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRestock} className="bg-blue-600 hover:bg-blue-700">
              Confirm Restock
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
