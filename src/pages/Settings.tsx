import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Bell, Shield, Palette, Database } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function Settings() {
  const [settings, setSettings] = useState({
    hostelName: 'ABC Hostel',
    totalStudents: '1248',
    breakfastTime: '7:00 AM - 9:00 AM',
    lunchTime: '12:00 PM - 2:00 PM',
    snacksTime: '4:00 PM - 5:00 PM',
    dinnerTime: '7:00 PM - 9:00 PM',
    notifications: true,
    lowStockAlerts: true,
    dailyReports: true,
  });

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
          <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
          <p className="text-slate-500 mt-1">System configuration</p>
        </div>
        <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </motion.div>

      {/* General Settings */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-500" />
              <CardTitle className="text-lg">General Settings</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Hostel Name</label>
                <input
                  type="text"
                  value={settings.hostelName}
                  onChange={(e) => setSettings({ ...settings, hostelName: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Total Students</label>
                <input
                  type="number"
                  value={settings.totalStudents}
                  onChange={(e) => setSettings({ ...settings, totalStudents: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Meal Timings */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-amber-500" />
              <CardTitle className="text-lg">Meal Timings</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { key: 'breakfastTime', label: 'Breakfast Time' },
                { key: 'lunchTime', label: 'Lunch Time' },
                { key: 'snacksTime', label: 'Snacks Time' },
                { key: 'dinnerTime', label: 'Dinner Time' },
              ].map((item) => (
                <div key={item.key}>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{item.label}</label>
                  <input
                    type="text"
                    value={settings[item.key as keyof typeof settings] as string}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notification Settings */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-emerald-500" />
              <CardTitle className="text-lg">Notification Settings</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { key: 'notifications', label: 'Enable Notifications', description: 'Receive system notifications' },
                { key: 'lowStockAlerts', label: 'Low Stock Alerts', description: 'Get alerts when stock is low' },
                { key: 'dailyReports', label: 'Daily Reports', description: 'Receive daily summary reports' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div>
                    <p className="font-medium text-slate-800">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings[item.key as keyof typeof settings] as boolean}
                      onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}