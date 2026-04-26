import { Save, Store, DollarSign, Receipt, Bell, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';

export function SettingsPage() {
  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Configure your POS system</p>
        </div>
        <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
          <Save size={18} className="mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Store Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store size={20} />
              Store Information
            </CardTitle>
            <CardDescription>Update your store details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="storeName">Store Name</Label>
              <Input id="storeName" defaultValue="Prime Retail Store" />
            </div>
            <div>
              <Label htmlFor="storeAddress">Address</Label>
              <Input id="storeAddress" defaultValue="123 Main Street" />
            </div>
            <div>
              <Label htmlFor="storePhone">Phone</Label>
              <Input id="storePhone" defaultValue="(555) 123-4567" />
            </div>
            <div>
              <Label htmlFor="storeEmail">Email</Label>
              <Input id="storeEmail" type="email" defaultValue="store@primeretail.com" />
            </div>
          </CardContent>
        </Card>

        {/* Tax & Currency */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign size={20} />
              Tax & Currency
            </CardTitle>
            <CardDescription>Configure tax and currency settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Select defaultValue="usd">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD ($)</SelectItem>
                  <SelectItem value="eur">EUR (€)</SelectItem>
                  <SelectItem value="gbp">GBP (£)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="taxRate">Tax Rate (%)</Label>
              <Input id="taxRate" type="number" defaultValue="10" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <Label htmlFor="taxInclusive" className="cursor-pointer">
                Tax Inclusive Pricing
              </Label>
              <Switch id="taxInclusive" />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="showTax" className="cursor-pointer">
                Show Tax on Receipt
              </Label>
              <Switch id="showTax" defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Receipt Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt size={20} />
              Receipt Settings
            </CardTitle>
            <CardDescription>Customize receipt appearance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="receiptHeader">Receipt Header</Label>
              <Input id="receiptHeader" defaultValue="Thank you for shopping with us!" />
            </div>
            <div>
              <Label htmlFor="receiptFooter">Receipt Footer</Label>
              <Input id="receiptFooter" defaultValue="Visit us again!" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <Label htmlFor="autoPrint" className="cursor-pointer">
                Auto-print Receipt
              </Label>
              <Switch id="autoPrint" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="emailReceipt" className="cursor-pointer">
                Email Receipt Option
              </Label>
              <Switch id="emailReceipt" />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell size={20} />
              Notifications
            </CardTitle>
            <CardDescription>Manage notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Low Stock Alerts</Label>
                <p className="text-xs text-gray-500">Get notified when stock is low</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Daily Sales Report</Label>
                <p className="text-xs text-gray-500">Receive daily sales summary</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">System Updates</Label>
                <p className="text-xs text-gray-500">Notifications for system updates</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div>
              <Label htmlFor="lowStockThreshold">Low Stock Threshold</Label>
              <Input id="lowStockThreshold" type="number" defaultValue="10" />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield size={20} />
              Security
            </CardTitle>
            <CardDescription>Security and access settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Require Login</Label>
                <p className="text-xs text-gray-500">Force user authentication</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Auto Logout</Label>
                <p className="text-xs text-gray-500">Auto logout after inactivity</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div>
              <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
              <Input id="sessionTimeout" type="number" defaultValue="30" />
            </div>
            <div>
              <Button variant="outline" className="w-full">
                Change Password
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* MOE Engine */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-purple-600">⚡</span>
              MOE Engine
            </CardTitle>
            <CardDescription>Modular Orchestration Engine settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Smart Suggestions</Label>
                <p className="text-xs text-gray-500">AI-powered recommendations</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Auto Pricing</Label>
                <p className="text-xs text-gray-500">Dynamic pricing suggestions</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Customer Insights</Label>
                <p className="text-xs text-gray-500">Behavioral analytics</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="cursor-pointer">Workflow Automation</Label>
                <p className="text-xs text-gray-500">Automate repetitive tasks</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
