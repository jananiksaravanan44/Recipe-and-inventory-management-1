import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  UtensilsCrossed, 
  Package, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChefHat,
  CalendarDays,
  TrendingUp
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'indigo' },
  { id: 'attendance', label: 'Attendance', icon: CalendarDays, color: 'emerald' },
  { id: 'menu', label: 'Menu', icon: UtensilsCrossed, color: 'amber' },
  { id: 'stock', label: 'Stock', icon: Package, color: 'blue' },
  { id: 'consumption', label: 'Consumption', icon: ChefHat, color: 'pink' },
  { id: 'reports', label: 'Reports', icon: BarChart3, color: 'violet' },
  { id: 'users', label: 'Users', icon: Users, color: 'cyan' },
  { id: 'settings', label: 'Settings', icon: Settings, color: 'slate' },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-500' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-500' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-500' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-500' },
  pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-500' },
  violet: { bg: 'bg-violet-50', text: 'text-violet-600', border: 'border-violet-500' },
  cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-500' },
  slate: { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-400' },
};

export function Sidebar({ currentPage, onPageChange, isOpen, onToggle }: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 280 : 80 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-white border-r border-slate-200 z-50 overflow-hidden"
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <ChefHat className="w-5 h-5 text-white" />
          </div>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <h1 className="text-lg font-bold text-slate-800">MessERP</h1>
              <p className="text-xs text-slate-500">Hostel Management</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = currentPage === item.id;
          const colors = colorMap[item.color];
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              whileHover={{ x: 4 }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? `${colors.bg} ${colors.text} font-semibold border-l-4 ${colors.border}` 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? colors.text : ''}`} />
              {isOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Pro Banner */}
      {isOpen && (
        <motion.div 
          className="absolute bottom-20 left-3 right-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-semibold">Pro Features</span>
            </div>
            <p className="text-xs text-white/80 mb-3">Unlock advanced analytics</p>
            <button className="w-full py-2 rounded-lg bg-white text-indigo-600 text-sm font-medium hover:bg-white/90 transition-colors">
              Upgrade Now
            </button>
          </div>
        </motion.div>
      )}

      {/* Collapse Toggle */}
      <button
        onClick={onToggle}
        className="absolute bottom-4 right-4 w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
      >
        <motion.div
          animate={{ rotate: isOpen ? 0 : 180 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.div>
      </button>
    </motion.aside>
  );
}