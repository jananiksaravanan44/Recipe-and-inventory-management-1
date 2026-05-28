import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { menuItems } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function MenuManagement() {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const currentMenu = menuItems.find(m => m.day === selectedDay);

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
          <h1 className="text-2xl font-bold text-slate-800">Menu Management</h1>
          <p className="text-slate-500 mt-1">Manage weekly meal menus</p>
        </div>
        <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Menu Item
        </Button>
      </motion.div>

      {/* Day Selection */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedDay === day
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Menu Details */}
      {currentMenu && (
        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Breakfast */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌅</span>
                    <CardTitle className="text-lg">Breakfast</CardTitle>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-400">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{currentMenu.breakfast}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Lunch */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">☀️</span>
                    <CardTitle className="text-lg">Lunch</CardTitle>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-400">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{currentMenu.lunch}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Snacks */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🍵</span>
                    <CardTitle className="text-lg">Snacks</CardTitle>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-400">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{currentMenu.snacks}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Dinner */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌙</span>
                    <CardTitle className="text-lg">Dinner</CardTitle>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-400">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{currentMenu.dinner}</p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}

      {/* Weekly Overview */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Weekly Menu Overview</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Day</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Breakfast</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Lunch</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Snacks</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Dinner</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map((menu) => (
                    <tr key={menu.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-4 font-medium text-slate-800">{menu.day}</td>
                      <td className="p-4 text-slate-600 text-sm">{menu.breakfast}</td>
                      <td className="p-4 text-slate-600 text-sm">{menu.lunch}</td>
                      <td className="p-4 text-slate-600 text-sm">{menu.snacks}</td>
                      <td className="p-4 text-slate-600 text-sm">{menu.dinner}</td>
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