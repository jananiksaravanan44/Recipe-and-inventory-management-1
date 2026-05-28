import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Package, Filter, Download, ChevronDown, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

interface FoodItem {
  id: number;
  name: string;
  category: string;
  unit: string;
  unitPrice: number;
  currentStock: number;
  minStock: number;
  supplier: string;
  lastUpdated: string;
}

const initialItems: FoodItem[] = [
  { id: 1, name: 'Rice', category: 'Grains', unit: 'kg', unitPrice: 45, currentStock: 150, minStock: 100, supplier: 'ABC Traders', lastUpdated: '2024-01-20' },
  { id: 2, name: 'Wheat Flour', category: 'Grains', unit: 'kg', unitPrice: 35, currentStock: 80, minStock: 50, supplier: 'XYZ Foods', lastUpdated: '2024-01-20' },
  { id: 3, name: 'Cooking Oil', category: 'Oils', unit: 'liter', unitPrice: 120, currentStock: 25, minStock: 20, supplier: 'Oil India Ltd', lastUpdated: '2024-01-19' },
  { id: 4, name: 'Sugar', category: 'Sweeteners', unit: 'kg', unitPrice: 42, currentStock: 30, minStock: 25, supplier: 'Sugar Co', lastUpdated: '2024-01-19' },
  { id: 5, name: 'Milk', category: 'Dairy', unit: 'liter', unitPrice: 55, currentStock: 40, minStock: 30, supplier: 'Dairy Fresh', lastUpdated: '2024-01-20' },
  { id: 6, name: 'Potatoes', category: 'Vegetables', unit: 'kg', unitPrice: 25, currentStock: 60, minStock: 40, supplier: 'Farm Direct', lastUpdated: '2024-01-20' },
  { id: 7, name: 'Onions', category: 'Vegetables', unit: 'kg', unitPrice: 30, currentStock: 45, minStock: 30, supplier: 'Farm Direct', lastUpdated: '2024-01-20' },
  { id: 8, name: 'Turmeric Powder', category: 'Spices', unit: 'kg', unitPrice: 180, currentStock: 5, minStock: 3, supplier: 'Spice World', lastUpdated: '2024-01-18' },
];

const categories = ['All', 'Grains', 'Oils', 'Sweeteners', 'Dairy', 'Vegetables', 'Spices', 'Pulses', 'Meat'];

export function ItemManagement() {
  const [items, setItems] = useState<FoodItem[]>(initialItems);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Grains',
    unit: 'kg',
    unitPrice: 0,
    currentStock: 0,
    minStock: 0,
    supplier: ''
  });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setItems(items.map(i => i.id === editingItem.id ? {
        ...i,
        ...formData,
        lastUpdated: new Date().toISOString().split('T')[0]
      } : i));
    } else {
      const newItem: FoodItem = {
        id: Date.now(),
        ...formData,
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setItems([...items, newItem]);
    }
    setShowModal(false);
    setEditingItem(null);
    setFormData({ name: '', category: 'Grains', unit: 'kg', unitPrice: 0, currentStock: 0, minStock: 0, supplier: '' });
  };

  const handleEdit = (item: FoodItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      unit: item.unit,
      unitPrice: item.unitPrice,
      currentStock: item.currentStock,
      minStock: item.minStock,
      supplier: item.supplier
    });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const getStockStatus = (current: number, min: number) => {
    const percentage = (current / min) * 100;
    if (percentage < 50) return { status: 'critical', color: 'bg-red-100 text-red-600' };
    if (percentage < 80) return { status: 'low', color: 'bg-amber-100 text-amber-600' };
    return { status: 'good', color: 'bg-emerald-100 text-emerald-600' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Item Management</h1>
          <p className="text-slate-500 mt-1">Manage food items and inventory stock levels</p>
        </div>
        <Button 
          onClick={() => { setShowModal(true); setEditingItem(null); }}
          className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg shadow-blue-500/25"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Item
        </Button>
      </div>

      {/* Filters */}
      <Card className="bg-white border border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search items or suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items Table */}
      <Card className="bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Item Name</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Unit</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Unit Price</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stock</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Supplier</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((item) => {
                const stockInfo = getStockStatus(item.currentStock, item.minStock);
                return (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{item.name}</p>
                          <p className="text-xs text-slate-500">{item.lastUpdated}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.unit}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-800">₹{item.unitPrice}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{item.currentStock} {item.unit}</p>
                        <p className="text-xs text-slate-500">Min: {item.minStock} {item.unit}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${stockInfo.color}`}>
                        {stockInfo.status === 'critical' && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                        {stockInfo.status.charAt(0).toUpperCase() + stockInfo.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.supplier}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleEdit(item)}
                          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4 text-slate-500" />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-white w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="text-xl font-semibold text-slate-800">
                {editingItem ? 'Edit Item' : 'Add New Item'}
              </CardTitle>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="name">Item Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Rice"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      {categories.filter(c => c !== 'All').map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit</Label>
                    <select
                      id="unit"
                      value={formData.unit}
                      onChange={(e) => setFormData({...formData, unit: e.target.value})}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      <option value="kg">Kilogram (kg)</option>
                      <option value="liter">Liter</option>
                      <option value="piece">Piece</option>
                      <option value="packet">Packet</option>
                      <option value="dozen">Dozen</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unitPrice">Unit Price (₹)</Label>
                    <Input
                      id="unitPrice"
                      type="number"
                      placeholder="0"
                      value={formData.unitPrice}
                      onChange={(e) => setFormData({...formData, unitPrice: parseFloat(e.target.value)})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currentStock">Current Stock</Label>
                    <Input
                      id="currentStock"
                      type="number"
                      placeholder="0"
                      value={formData.currentStock}
                      onChange={(e) => setFormData({...formData, currentStock: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minStock">Minimum Stock</Label>
                    <Input
                      id="minStock"
                      type="number"
                      placeholder="0"
                      value={formData.minStock}
                      onChange={(e) => setFormData({...formData, minStock: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input
                      id="supplier"
                      placeholder="e.g., ABC Traders"
                      value={formData.supplier}
                      onChange={(e) => setFormData({...formData, supplier: e.target.value})}
                    />
                  </div>
                </div>
              </CardContent>
              <div className="flex justify-end gap-3 p-6 border-t border-slate-100">
                <Button type="button" variant="outline" onClick={() => { setShowModal(false); setEditingItem(null); }}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                  {editingItem ? 'Update Item' : 'Create Item'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}