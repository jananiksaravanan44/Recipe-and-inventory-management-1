import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LoginPage } from './pages/LoginPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { AddMenu } from './pages/AddMenu';
import { DailyAttendance } from './pages/DailyAttendance';
import { KitchenStock } from './pages/KitchenStock';
import { ConsumptionEntry } from './pages/ConsumptionEntry';
import { ItemConsumptionReport } from './pages/ItemConsumptionReport';
import { UserManagement } from './pages/UserManagement';
import { Settings } from './pages/Settings';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'add-menu':
        return <AddMenu />;
      case 'daily-attendance':
        return <DailyAttendance />;
      case 'kitchen-stock':
        return <KitchenStock />;
      case 'consumption-entry':
        return <ConsumptionEntry />;
      case 'consumption-report':
        return <ItemConsumptionReport />;
      case 'users':
        return <UserManagement />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <DashboardLayout 
      currentPage={currentPage} 
      setCurrentPage={setCurrentPage} 
      onLogout={() => setIsLoggedIn(false)}
    >
      <AnimatePresence mode="wait">
        {renderPage()}
      </AnimatePresence>
    </DashboardLayout>
  );
}