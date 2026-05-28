import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, Download, Eye, Printer, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

const reportData = [
  { item: 'Rice', consumed: 85, cost: 3825 },
  { item: 'Wheat Flour', consumed: 45, cost: 1575 },
  { item: 'Vegetables', consumed: 120, cost: 6000 },
  { item: 'Cooking Oil', consumed: 18, cost: 2160 },
  { item: 'Dairy', consumed: 50, cost: 2750 },
  { item: 'Sugar', consumed: 25, cost: 1000 },
  { item: 'Spices', consumed: 8, cost: 2400 },
];

const items = ['All Items', 'Rice', 'Wheat Flour', 'Vegetables', 'Cooking Oil', 'Dairy', 'Sugar', 'Spices'];

export function ItemConsumptionReport() {
  const [fromDate, setFromDate] = useState('2024-01-01');
  const [toDate, setToDate] = useState('2024-01-31');
  const [selectedItem, setSelectedItem] = useState('All Items');
  const [reportType, setReportType] = useState<'item' | 'raw'>('item');

  const totalConsumption = reportData.reduce((acc, item) => acc + item.consumed, 0);
  const totalCost = reportData.reduce((acc, item) => acc + item.cost, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Item Consumption Report</h1>
          <p className="text-slate-500 mt-1">View and analyze food consumption data</p>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-white border border-slate-200 shadow-sm">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-lg font-semibold text-slate-800">Report Filters</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>From Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>To Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Item Name</Label>
              <div className="relative">
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700"
                >
                  {items.map(item => <option key={item} value={item}>{item}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Report Type</Label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reportType"
                    checked={reportType === 'item'}
                    onChange={() => setReportType('item')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-slate-700">Item Wise</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reportType"
                    checked={reportType === 'raw'}
                    onChange={() => setReportType('raw')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-slate-700">Raw Material Wise</span>
                </label>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button className="bg-gradient-to-r from-blue-500 to-indigo-600">
              <Eye className="w-4 h-4 mr-2" />
              View
            </Button>
            <Button variant="outline">
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-slate-500">Total Items</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{reportData.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-slate-500">Total Consumption</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{totalConsumption} kg</p>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-slate-500">Total Cost</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">₹{totalCost.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-slate-500">Avg Cost/Item</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">₹{Math.round(totalCost / reportData.length)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card className="bg-white border border-slate-200 shadow-sm">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-lg font-semibold text-slate-800">Consumption Chart</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="item" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: '12px' }} />
                <Bar dataKey="consumed" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Consumption (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="bg-white border border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-lg font-semibold text-slate-800">Detailed Report</CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Item Name</th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Consumed Qty</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Cost (₹)</th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reportData.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-slate-800">{item.item}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-slate-700">{item.consumed} kg</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-semibold text-slate-800">₹{item.cost.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600">
                      Completed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 border-t-2 border-slate-200">
              <tr>
                <td className="px-6 py-4 font-bold text-slate-800">Total</td>
                <td className="px-6 py-4 text-center font-bold text-slate-800">{totalConsumption} kg</td>
                <td className="px-6 py-4 text-right font-bold text-emerald-600">₹{totalCost.toLocaleString()}</td>
                <td className="px-6 py-4"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  );
}