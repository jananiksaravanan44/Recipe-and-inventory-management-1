// Students Data
export const students = [
  { id: '1', name: 'Rahul Kumar', room: 'A-101', course: 'B.Tech', status: 'active' },
  { id: '2', name: 'Priya Sharma', room: 'B-202', course: 'M.Tech', status: 'active' },
  { id: '3', name: 'Amit Singh', room: 'A-102', course: 'B.Tech', status: 'active' },
  { id: '4', name: 'Sneha Patel', room: 'C-301', course: 'MBA', status: 'active' },
  { id: '5', name: 'Vikram Reddy', room: 'B-203', course: 'B.Tech', status: 'active' },
  { id: '6', name: 'Anita Desai', room: 'A-103', course: 'M.Sc', status: 'active' },
  { id: '7', name: 'Rohan Mehta', room: 'C-302', course: 'B.Tech', status: 'active' },
  { id: '8', name: 'Kavitha Nair', room: 'B-204', course: 'M.Tech', status: 'active' },
  { id: '9', name: 'Deepak Yadav', room: 'A-104', course: 'B.Tech', status: 'active' },
  { id: '10', name: 'Meera Iyer', room: 'C-303', course: 'MBA', status: 'active' },
];

// Menu Items Data - Based on Screenshot
export const menuItems = [
  { id: '1', day: 'Monday', type: 'Breakfast', noOfStudents: 250, itemName: 'Poha', qty: 5, active: 'Yes' },
  { id: '2', day: 'Monday', type: 'Lunch', noOfStudents: 280, itemName: 'Rice, Dal, Sabzi', qty: 8, active: 'Yes' },
  { id: '3', day: 'Monday', type: 'Snacks', noOfStudents: 200, itemName: 'Samosa', qty: 3, active: 'Yes' },
  { id: '4', day: 'Monday', type: 'Dinner', noOfStudents: 290, itemName: 'Rice, Dal, Paneer', qty: 10, active: 'Yes' },
  { id: '5', day: 'Tuesday', type: 'Breakfast', noOfStudents: 245, itemName: 'Idli Sambar', qty: 6, active: 'Yes' },
  { id: '6', day: 'Tuesday', type: 'Lunch', noOfStudents: 275, itemName: 'Rice, Sambar, Rasam', qty: 8, active: 'Yes' },
];

// Kitchen Stock Data - Based on Screenshot
export const kitchenStock = [
  { itemCode: 'ITM001', itemName: 'Rice', stockQty: 45, unit: 'kg' },
  { itemCode: 'ITM002', itemName: 'Wheat Flour', stockQty: 30, unit: 'kg' },
  { itemCode: 'ITM003', itemName: 'Cooking Oil', stockQty: 15, unit: 'liters' },
  { itemCode: 'ITM004', itemName: 'Sugar', stockQty: 25, unit: 'kg' },
  { itemCode: 'ITM005', itemName: 'Milk', stockQty: 10, unit: 'liters' },
  { itemCode: 'ITM006', itemName: 'Toor Dal', stockQty: 35, unit: 'kg' },
  { itemCode: 'ITM007', itemName: 'Onion', stockQty: 20, unit: 'kg' },
  { itemCode: 'ITM008', itemName: 'Potato', stockQty: 25, unit: 'kg' },
  { itemCode: 'ITM009', itemName: 'Tomato', stockQty: 15, unit: 'kg' },
  { itemCode: 'ITM010', itemName: 'Salt', stockQty: 5, unit: 'kg' },
];

// Categories - Based on Screenshot
export const categories = [
  { id: '1', name: 'Food', items: 45 },
  { id: '2', name: 'Chinese', items: 12 },
  { id: '3', name: 'Continental', items: 8 },
  { id: '4', name: 'Cream', items: 5 },
  { id: '5', name: 'World', items: 15 },
  { id: '6', name: 'Indian', items: 30 },
  { id: '7', name: 'Pantry', items: 20 },
  { id: '8', name: 'Special Indian', items: 18 },
  { id: '9', name: 'South', items: 22 },
  { id: '10', name: 'Tandoori', items: 10 },
];

// Consumption Entry Data - used by ConsumptionEntry page
export const consumptionData = [
  { id: '1', date: '2024-01-15', meal: 'Breakfast', item: 'Rice', quantity: 10, unit: 'kg' },
  { id: '2', date: '2024-01-15', meal: 'Lunch', item: 'Wheat Flour', quantity: 8, unit: 'kg' },
  { id: '3', date: '2024-01-15', meal: 'Snacks', item: 'Cooking Oil', quantity: 2, unit: 'liters' },
  { id: '4', date: '2024-01-15', meal: 'Dinner', item: 'Toor Dal', quantity: 5, unit: 'kg' },
  { id: '5', date: '2024-01-14', meal: 'Breakfast', item: 'Sugar', quantity: 3, unit: 'kg' },
  { id: '6', date: '2024-01-14', meal: 'Lunch', item: 'Rice', quantity: 12, unit: 'kg' },
];

// Consumption Items - Based on Screenshot
export const consumptionItems = [
  { groupId: 'GRP001', group: 'Food', nameId: 'N001', name: 'Rice', quantity: 25, unitId: 'U001', unit: 'kg', amount: 1125 },
  { groupId: 'GRP001', group: 'Food', nameId: 'N002', name: 'Wheat Flour', quantity: 15, unitId: 'U001', unit: 'kg', amount: 525 },
  { groupId: 'GRP002', group: 'Indian', nameId: 'N003', name: 'Toor Dal', quantity: 10, unitId: 'U001', unit: 'kg', amount: 1200 },
  { groupId: 'GRP002', group: 'Indian', nameId: 'N004', name: 'Cooking Oil', quantity: 5, unitId: 'U002', unit: 'liters', amount: 750 },
  { groupId: 'GRP003', group: 'Chinese', nameId: 'N005', name: 'Soya Sauce', quantity: 2, unitId: 'U003', unit: 'bottles', amount: 180 },
];

// Daily Attendance Data - Based on Screenshot
export const dailyAttendanceData = [
  { sno: 1, date: '2024-01-15', type: 'Breakfast', noOfStudents: 245 },
  { sno: 2, date: '2024-01-15', type: 'Lunch', noOfStudents: 278 },
  { sno: 3, date: '2024-01-15', type: 'Snacks', noOfStudents: 198 },
  { sno: 4, date: '2024-01-15', type: 'Dinner', noOfStudents: 285 },
  { sno: 5, date: '2024-01-14', type: 'Breakfast', noOfStudents: 250 },
  { sno: 6, date: '2024-01-14', type: 'Lunch', noOfStudents: 280 },
];

// Consumption Report Data - Based on Screenshot
export const consumptionReportData = [
  { date: '2024-01-15', itemName: 'Rice', quantity: 25, unit: 'kg', amount: 1125 },
  { date: '2024-01-15', itemName: 'Wheat Flour', quantity: 15, unit: 'kg', amount: 525 },
  { date: '2024-01-15', itemName: 'Cooking Oil', quantity: 5, unit: 'liters', amount: 750 },
  { date: '2024-01-14', itemName: 'Rice', quantity: 28, unit: 'kg', amount: 1260 },
  { date: '2024-01-14', itemName: 'Toor Dal', quantity: 12, unit: 'kg', amount: 1440 },
];

// Users Data
export const users = [
  { id: '1', name: 'Admin User', email: 'admin@hostel.com', role: 'Admin', status: 'active' },
  { id: '2', name: 'Kitchen Manager', email: 'kitchen@hostel.com', role: 'Manager', status: 'active' },
  { id: '3', name: 'Cook Staff', email: 'cook@hostel.com', role: 'Staff', status: 'active' },
  { id: '4', name: 'Store Keeper', email: 'store@hostel.com', role: 'Staff', status: 'active' },
  { id: '5', name: 'Accountant', email: 'accounts@hostel.com', role: 'Accountant', status: 'inactive' },
];

// Stock Alerts Data
export const stockAlerts = [
  { item: 'Rice', current: 45, minimum: 100, unit: 'kg', status: 'low' },
  { item: 'Wheat Flour', current: 30, minimum: 50, unit: 'kg', status: 'low' },
  { item: 'Cooking Oil', current: 15, minimum: 20, unit: 'liters', status: 'critical' },
  { item: 'Sugar', current: 25, minimum: 40, unit: 'kg', status: 'low' },
  { item: 'Milk', current: 10, minimum: 30, unit: 'liters', status: 'critical' },
];

// Recent Activities Data
export const recentActivities = [
  { action: 'Breakfast attendance marked', time: '2 hours ago', user: 'Admin', type: 'success' },
  { action: 'Stock updated for Rice', time: '3 hours ago', user: 'Kitchen Staff', type: 'info' },
  { action: 'New menu added for Friday', time: '5 hours ago', user: 'Admin', type: 'success' },
  { action: 'Low stock alert: Cooking Oil', time: '6 hours ago', user: 'System', type: 'warning' },
  { action: 'Dinner consumption recorded', time: '8 hours ago', user: 'Kitchen Staff', type: 'success' },
];

// Weekly Consumption Data
export const weeklyConsumption = [
  { day: 'Mon', meals: 4200, expense: 65000 },
  { day: 'Tue', meals: 4350, expense: 68000 },
  { day: 'Wed', meals: 4100, expense: 62000 },
  { day: 'Thu', meals: 4500, expense: 72000 },
  { day: 'Fri', meals: 4650, expense: 75000 },
  { day: 'Sat', meals: 4800, expense: 78000 },
  { day: 'Sun', meals: 4950, expense: 82000 },
];

// Meal Attendance Data
export const mealAttendanceData = [
  { meal: 'Breakfast', present: 1156, absent: 92 },
  { meal: 'Lunch', present: 1189, absent: 59 },
  { meal: 'Snacks', present: 980, absent: 268 },
  { meal: 'Dinner', present: 1205, absent: 43 },
];

// Food Items Master Data
export const foodItems = [
  { id: '1', name: 'Rice', category: 'Food', unit: 'kg', rate: 45 },
  { id: '2', name: 'Wheat Flour', category: 'Food', unit: 'kg', rate: 35 },
  { id: '3', name: 'Cooking Oil', category: 'Food', unit: 'liter', rate: 150 },
  { id: '4', name: 'Sugar', category: 'Food', unit: 'kg', rate: 50 },
  { id: '5', name: 'Milk', category: 'Dairy', unit: 'liter', rate: 60 },
  { id: '6', name: 'Toor Dal', category: 'Pulses', unit: 'kg', rate: 120 },
  { id: '7', name: 'Onion', category: 'Vegetables', unit: 'kg', rate: 30 },
  { id: '8', name: 'Potato', category: 'Vegetables', unit: 'kg', rate: 25 },
];

// Days of week
export const daysOfWeek = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
];

// Meal Types
export const mealTypes = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];

// Units
export const units = ['kg', 'liters', 'pieces', 'bottles', 'packets', 'grams'];