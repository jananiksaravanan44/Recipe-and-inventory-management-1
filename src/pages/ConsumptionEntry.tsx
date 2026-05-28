import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { consumptionData, foodItems } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function ConsumptionEntry() {
  const [selectedMeal, setSelectedMeal] = useState('breakfast');
  const [selectedItem, setSelectedItem] = useState('');
  const [quantity, setQuantity] = useState('');

  const meals = [
    { id: 'breakfast', label: 'Breakfast', icon: '🌅' },
    { id: 'lunch', label: 'Lunch', icon: '☀️' },
    { id: 'snacks', label: 'Snacks', icon: '🍵' },
    { id: 'dinner', label: 'Dinner', icon: '🌙' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Consumption Entry</h1>
          <p className="text-slate-500 mt-1">Record food consumption</p>
        </div>
      </motion.div>

      {/* Entry Form */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Add Consumption Record</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Meal Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Meal</label>
                <div className="grid grid-cols-2 gap-2">
                  {meals.map((meal) => (
                    <button
                      key={meal.id}
                      onClick={() => setSelectedMeal(meal.id)}
                      className={`p-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                        selectedMeal === meal.id
                          ? 'bg-indigo-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <span>{meal.icon}</span>
                      {meal.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Item Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Item</label>
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >
                  <option value="">Select Item</option>
                  {foodItems.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Quantity</label>
                <input
                  type="number"
                  placeholder="Enter quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* Submit */}
              <div className="flex items-end">
                <Button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Entry
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Entries */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Recent Entries</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Date</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Meal</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Item</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Quantity</th>
                    <th className="text-center p-4 text-sm font-semibold text-slate-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {consumptionData.map((entry) => (
                    <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-4 text-slate-600">{entry.date}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          entry.meal === 'Breakfast' ? 'bg-amber-100 text-amber-600' :
                          entry.meal === 'Lunch' ? 'bg-emerald-100 text-emerald-600' :
                          entry.meal === 'Snacks' ? 'bg-violet-100 text-violet-600' :
                          'bg-indigo-100 text-indigo-600'
                        }`}>
                          {entry.meal}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-slate-800">{entry.item}</td>
                      <td className="p-4 text-slate-600">{entry.quantity} {entry.unit}</td>
                      <td className="p-4 text-center">
                        <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}