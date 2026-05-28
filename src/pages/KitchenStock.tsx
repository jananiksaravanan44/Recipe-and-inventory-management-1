import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Save, Search, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { kitchenStock } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

interface StockItem {
  itemCode: string;
  itemName: string;
  stockQty: number;
  unit: string;
}

export function KitchenStock() {
  const [stocks, setStocks] = useState<StockItem[]>(kitchenStock);
  const [itemName, setItemName] = useState('');
  const [stockInHand, setStockInHand] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleAdd = () => {
    if (!itemName || !stockInHand) return;
    
    const newItem: StockItem = {
      itemCode: `ITM${String(stocks.length + 1).padStart(3, '0')}`,
      itemName,
      stockQty: parseFloat(stockInHand),
      unit: 'kg'
    };
    
    setStocks([...stocks, newItem]);
    setItemName('');
    setStockInHand('');
  };

  const handleRemove = (itemCode: string) => {
    setStocks(stocks.filter(s => s.itemCode !== itemCode));
  };

  const filteredStocks = stocks.filter(item => 
    item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.itemCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Kitchen Stock Entry</h1>
          <p className="text-slate-500 mt-1">Manage kitchen inventory and stock</p>
        </div>
      </motion.div>

      {/* Form Card - Based on Screenshot */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Package className="w-5 h-5 text-indigo-500" />
              Stock Entry
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Item Name */}
              <div>
                <Label className="mb-2 block">Item Name</Label>
                <Input
                  type="text"
                  placeholder="Enter item name"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                />
              </div>

              {/* Stock In Hand */}
              <div>
                <Label className="mb-2 block">Stock In Hand</Label>
                <Input
                  type="number"
                  placeholder="Enter quantity"
                  value={stockInHand}
                  onChange={(e) => setStockInHand(e.target.value)}
                />
              </div>
            </div>

            {/* Buttons - Based on Screenshot */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Button onClick={handleAdd} className="bg-indigo-500 hover:bg-indigo-600">
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stock Table - Based on Screenshot */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle className="text-lg">Stock List</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Item Code</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Item Name</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Stock Qty</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Unit</th>
                    <th className="text-center p-4 text-sm font-semibold text-slate-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStocks.map((stock) => (
                    <tr key={stock.itemCode} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-4 text-slate-600 font-mono text-sm">{stock.itemCode}</td>
                      <td className="p-4 text-slate-800 font-medium">{stock.itemName}</td>
                      <td className="p-4">
                        <span className={`font-semibold ${stock.stockQty < 20 ? 'text-red-600' : 'text-slate-800'}`}>
                          {stock.stockQty}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600">{stock.unit}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleRemove(stock.itemCode)}
                          className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredStocks.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                No stock items found
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}