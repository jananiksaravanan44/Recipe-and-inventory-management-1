import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Settings, User, LogOut, Menu, ChevronDown, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onMenuClick: () => void;
}

const pageNames: Record<string, { name: string; description: string }> = {
  dashboard: { name: 'Dashboard', description: 'Overview of all operations' },
  attendance: { name: 'Daily Attendance', description: 'Track student meal attendance' },
  menu: { name: 'Menu Management', description: 'Plan weekly meal menus' },
  stock: { name: 'Kitchen Stock', description: 'Manage inventory levels' },
  consumption: { name: 'Consumption', description: 'Record food consumption' },
  reports: { name: 'Reports & Analytics', description: 'Insights and analytics' },
  users: { name: 'User Management', description: 'Manage system users' },
  settings: { name: 'Settings', description: 'System configuration' },
};

export function Header({ currentPage, onMenuClick }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    { id: 1, title: 'Low Stock Alert', message: 'Rice stock is below minimum', time: '5 min ago', color: 'bg-amber-500' },
    { id: 2, title: 'Attendance Marked', message: 'Breakfast attendance completed', time: '1 hour ago', color: 'bg-emerald-500' },
    { id: 3, title: 'Report Ready', message: 'Weekly report generated', time: '2 hours ago', color: 'bg-blue-500' },
  ];

  const pageInfo = pageNames[currentPage] || pageNames.dashboard;

  return (
    <header className="fixed top-0 right-0 h-16 bg-white border-b border-slate-200 z-40 flex items-center justify-between px-6">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div>
          <h1 className="text-lg font-bold text-slate-800">{pageInfo.name}</h1>
          <p className="text-xs text-slate-500">{pageInfo.description}</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-64 pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        {/* Quick Add */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium shadow-lg shadow-indigo-500/20"
        >
          <Sparkles className="w-4 h-4" />
          Quick Add
        </motion.button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
              >
                <div className="p-4 border-b border-slate-100">
                  <h3 className="font-semibold text-slate-800">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-4 border-b border-slate-50 hover:bg-slate-50">
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full ${n.color} mt-2`} />
                        <div>
                          <p className="font-medium text-slate-800 text-sm">{n.title}</p>
                          <p className="text-xs text-slate-500">{n.message}</p>
                          <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
              A
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-slate-800">Admin</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
              >
                <div className="p-4 border-b border-slate-100">
                  <p className="font-semibold text-slate-800">Admin User</p>
                  <p className="text-sm text-slate-500">admin@hostel.com</p>
                </div>
                <div className="p-2">
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50">
                    <User className="w-4 h-4" />
                    <span className="text-sm">Profile</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50">
                    <Settings className="w-4 h-4" />
                    <span className="text-sm">Settings</span>
                  </button>
                </div>
                <div className="p-2 border-t border-slate-100">
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50">
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}