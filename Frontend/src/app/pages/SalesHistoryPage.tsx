import { useState } from 'react';
import { Search, FileText, Eye, Download, Calendar } from 'lucide-react';
import { recentSales } from '../data/mockData';
import { Sale } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { toast } from 'sonner';

export function SalesHistoryPage() {
  const [sales] = useState<Sale[]>(recentSales);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [showReceiptDialog, setShowReceiptDialog] = useState(false);

  const filteredSales = sales.filter(s =>
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.cashier.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.customer?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const viewReceipt = (sale: Sale) => {
    setSelectedSale(sale);
    setShowReceiptDialog(true);
  };

  const printReceipt = () => {
    toast.success('Receipt sent to printer');
  };

  const downloadReceipt = () => {
    toast.success('Receipt downloaded');
  };

  const getPaymentMethodBadge = (method: string) => {
    const colors = {
      cash: 'bg-green-100 text-green-700',
      card: 'bg-blue-100 text-blue-700',
      qr: 'bg-purple-100 text-purple-700',
      mixed: 'bg-orange-100 text-orange-700',
    };
    return (
      <Badge className={colors[method as keyof typeof colors]}>
        {method.toUpperCase()}
      </Badge>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sales History</h1>
        <p className="text-gray-600 mt-1">View and manage transaction records</p>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by sale ID, cashier, or customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Calendar size={18} className="mr-2" />
          Filter by Date
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Sale ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date & Time</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Cashier</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Customer</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Items</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Total</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Payment</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-gray-400" />
                      <span className="font-mono text-sm font-medium text-gray-900">
                        {sale.id}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700 text-sm">{sale.date}</td>
                  <td className="py-3 px-4 text-gray-700">{sale.cashier}</td>
                  <td className="py-3 px-4 text-gray-700">{sale.customer || '-'}</td>
                  <td className="py-3 px-4 text-right text-gray-700">{sale.items.length}</td>
                  <td className="py-3 px-4 text-right font-bold text-gray-900">
                    ${sale.total.toFixed(2)}
                  </td>
                  <td className="py-3 px-4">{getPaymentMethodBadge(sale.paymentMethod)}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => viewReceipt(sale)}
                      >
                        <Eye size={16} />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={downloadReceipt}>
                        <Download size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Dialog */}
      <Dialog open={showReceiptDialog} onOpenChange={setShowReceiptDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Receipt Details</DialogTitle>
          </DialogHeader>

          {selectedSale && (
            <div className="space-y-4">
              {/* Receipt Header */}
              <div className="text-center border-b border-gray-200 pb-4">
                <h3 className="font-bold text-lg">Prime Retail Store</h3>
                <p className="text-sm text-gray-600">123 Main Street</p>
                <p className="text-sm text-gray-600">Phone: (555) 123-4567</p>
              </div>

              {/* Sale Info */}
              <div className="space-y-2 text-sm border-b border-gray-200 pb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Receipt #:</span>
                  <span className="font-mono font-medium">{selectedSale.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span>{selectedSale.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cashier:</span>
                  <span>{selectedSale.cashier}</span>
                </div>
                {selectedSale.customer && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer:</span>
                    <span>{selectedSale.customer}</span>
                  </div>
                )}
              </div>

              {/* Items */}
              <div className="border-b border-gray-200 pb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2">Item</th>
                      <th className="text-center py-2">Qty</th>
                      <th className="text-right py-2">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedSale.items.map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-100">
                        <td className="py-2">{item.product.name}</td>
                        <td className="text-center py-2">{item.quantity}</td>
                        <td className="text-right py-2">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span>${selectedSale.subtotal.toFixed(2)}</span>
                </div>
                {selectedSale.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount:</span>
                    <span>-${selectedSale.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax:</span>
                  <span>${selectedSale.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-300">
                  <span>Total:</span>
                  <span>${selectedSale.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Info */}
              {selectedSale.paymentMethod === 'cash' && selectedSale.amountReceived && (
                <div className="bg-gray-50 p-3 rounded-lg space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount Received:</span>
                    <span>${selectedSale.amountReceived.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-gray-600">Change:</span>
                    <span className="text-green-600">${(selectedSale.change || 0).toFixed(2)}</span>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1" onClick={printReceipt}>
                  <FileText size={16} className="mr-2" />
                  Print
                </Button>
                <Button variant="outline" className="flex-1" onClick={downloadReceipt}>
                  <Download size={16} className="mr-2" />
                  Download
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
