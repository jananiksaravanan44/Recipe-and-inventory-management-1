import { useState } from 'react';
import { Calendar, Download, TrendingUp, TrendingDown, Utensils, Package, DollarSign, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const weeklyConsumption = [
  { day: 'Mon', breakfast: 245, lunch: 312, dinner: 298, cost: 18500 },
  { day: 'Tue', breakfast: 256, lunch: 320, dinner: 305, cost: 19200 },
  { day: 'Wed', breakfast: 248, lunch: 315, dinner: 290, cost: 18800 },
  { day: 'Thu', breakfast: 260, lunch: 330, dinner: 310, cost: 20100 },
  { day: 'Fri', breakfast: 252, lunch: 325, dinner: 300, cost: 19500 },
  { day: 'Sat', breakfast: 180, lunch: 240, dinner: 220, cost: 14200 },
  { day: 'Sun', breakfast: 150, lunch: 200, dinner: 185, cost: 11800 },
];

const itemConsumption = [
  { name: 'Rice', consumed: 85, unit: 'kg', cost: 3825 },
  { name: 'Wheat Flour', consumed: 45, unit: 'kg', cost: 1575 },
  { name: 'Vegetables', consumed: 120, unit: 'kg', cost: 6000 },
  { name: 'Cooking Oil', consumed: 18, unit: 'liter', cost: 2160 },
  { name: 'Dairy', consumed: 50, unit: 'liter', cost: 2750 },
];

const monthlyTrend = [
  { month: 'Jan', meals: 24500, cost: 485000 },
  { month: 'Feb', meals: 25200, cost: 498000 },
  { month: 'Mar', meals: 24800, cost: 492000 },
  { month: 'Apr', meals: 25500, cost: 512000 },
  { month: 'May', meals: 26100, cost: 525000 },
  { month: 'Jun', meals: 25800, cost: 518000 },
];

const mealDistribution = [
  { name: 'Breakfast', value: 30, color: '#F59E0B' },
  { name: 'Lunch', value: 40, color: '#10B981' },
  { name: 'Dinner', value: 25, color: '#3B82F6' },
  { name: 'Snacks', value: 5, color: '#8B5CF6' },
];

export function ConsumptionReports() {
  const [dateRange, setDateRange] = useState({ start: '2024-01-01', end: '2024-01-31' });
  const [reportType, setReportType] = useState<'summary' | 'detailed' | 'itemwise'>('summary');

  const totalMeals = weeklyConsumption.reduce((acc, day) => acc + day.breakfast + day.lunch + day.dinner, 0);
  const totalCost = weeklyConsumption.reduce((acc, day) => acc + day.cost, 0);
  const avgPerMeal = Math.round(totalCost / totalMeals);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Consumption Reports</h1>
          <p className="text-slate-500 mt-1">Analyze food consumption and cost trends</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
            <Calendar className="w-4 h-4 text-slate-500" />
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="bg-transparent border-none focus:outline-none text-sm text-slate-700 w-28"
            />
            <span className="text-slate-400">to</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="bg-transparent border-none focus:outline-none text-sm text-slate-700 w-28"
            />
          </div>
          <Button className="gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                <Utensils className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{totalMeals.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Total Meals</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">₹{totalCost.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Total Cost</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">₹{avgPerMeal}</p>
                <p className="text-xs text-slate-500">Avg Per Meal</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">1,245</p>
                <p className="text-xs text-slate-500">Active Students</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Type Tabs */}
      <div className="flex gap-2">
        {['summary', 'detailed', 'itemwise'].map((type) => (
          <button
            key={type}
            onClick={() => setReportType(type as any)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              reportType === type
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {type === 'itemwise' ? 'Item-wise' : type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-slate-800">Weekly Meal Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyConsumption}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="day" tick={{ fill: '#64748B', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: '12px' }}
                  />
                  <Bar dataKey="breakfast" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Breakfast" />
                  <Bar dataKey="lunch" fill="#10B981" radius={[4, 4, 0, 0]} name="Lunch" />
                  <Bar dataKey="dinner" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Dinner" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-slate-800">Meal Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mealDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {mealDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {mealDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-slate-600">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trend */}
      <Card className="bg-white border border-slate-200 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-slate-800">Monthly Cost Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: '12px' }}
                  formatter={(value) => [`₹${value}`, 'Cost']}
                />
                <Line type="monotone" dataKey="cost" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Item-wise Consumption Table */}
      <Card className="bg-white border border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-lg font-semibold text-slate-800">Item-wise Consumption</CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Item</th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Consumed</th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Unit</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {itemConsumption.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="font-medium text-slate-800">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-slate-700">{item.consumed}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
                      {item.unit}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium text-slate-800">₹{item.cost.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50">
              <tr>
                <td colSpan={3} className="px-6 py-4 text-sm font-semibold text-slate-700">Total</td>
                <td className="px-6 py-4 text-right text-sm font-bold text-slate-800">
                  ₹{itemConsumption.reduce((acc, item) => acc + item.cost, 0).toLocaleString()}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  );
}