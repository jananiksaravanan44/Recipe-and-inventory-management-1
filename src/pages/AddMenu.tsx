import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Save, X, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select } from '../components/ui/select';
import { menuItems, daysOfWeek, mealTypes } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

interface MenuItem {
  id: string;
  day: string;
  type: string;
  noOfStudents: number;
  itemName: string;
  qty: number;
  active: string;
}

export function AddMenu() {
  const [menus, setMenus] = useState<MenuItem[]>(menuItems);
  const [day, setDay] = useState('');
  const [type, setType] = useState('');
  const [noOfStudents, setNoOfStudents] = useState('');
  const [itemName, setItemName] = useState('');
  const [active, setActive] = useState('Yes');

  const handleAdd = () => {
    if (!day || !type || !itemName) return;
    
    const newItem: MenuItem = {
      id: Date.now().toString(),
      day,
      type,
      noOfStudents: parseInt(noOfStudents) || 0,
      itemName,
      qty: 0,
      active
    };
    
    setMenus([...menus, newItem]);
    setDay('');
    setType('');
    setNoOfStudents('');
    setItemName('');
    setActive('Yes');
  };

  const handleRemove = (id: string) => {
    setMenus(menus.filter(m => m.id !== id));
  };

  const handleSave = () => {
    alert('Menu saved successfully!');
  };

  const handleCancel = () => {
    setDay('');
    setType('');
    setNoOfStudents('');
    setItemName('');
    setActive('Yes');
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Add Menu</h1>
          <p className="text-slate-500 mt-1">Manage daily menu items for meals</p>
        </div>
      </motion.div>

      {/* Form Card - Based on Screenshot */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Menu Entry Form</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Day */}
              <div>
                <Label className="mb-2 block">Day</Label>
                <Select value={day} onChange={(e) => setDay(e.target.value)}>
                  <option value="">Select Day</option>
                  {daysOfWeek.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </Select>
              </div>

              {/* Type */}
              <div>
                <Label className="mb-2 block">Type</Label>
                <Select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="">Select Type</option>
                  {mealTypes.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </Select>
              </div>

              {/* No Of Student */}
              <div>
                <Label className="mb-2 block">No Of Student</Label>
                <Input
                  type="number"
                  placeholder="Enter count"
                  value={noOfStudents}
                  onChange={(e) => setNoOfStudents(e.target.value)}
                />
              </div>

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

              {/* Active */}
              <div>
                <Label className="mb-2 block">Active</Label>
                <Select value={active} onChange={(e) => setActive(e.target.value)}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </Select>
              </div>
            </div>

            {/* Buttons - Based on Screenshot */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Button onClick={handleAdd} className="bg-indigo-500 hover:bg-indigo-600">
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
              <Button onClick={handleSave} variant="success">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button onClick={handleCancel} variant="outline">
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Menu Table - Based on Screenshot */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Menu Items</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Item Name</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Day</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Type</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Qty</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Active</th>
                    <th className="text-center p-4 text-sm font-semibold text-slate-600">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {menus.map((menu) => (
                    <tr key={menu.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-4 text-slate-800 font-medium">{menu.itemName}</td>
                      <td className="p-4 text-slate-600">{menu.day}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          menu.type === 'Breakfast' ? 'bg-amber-100 text-amber-600' :
                          menu.type === 'Lunch' ? 'bg-emerald-100 text-emerald-600' :
                          menu.type === 'Snacks' ? 'bg-purple-100 text-purple-600' :
                          'bg-indigo-100 text-indigo-600'
                        }`}>
                          {menu.type}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600">{menu.qty}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          menu.active === 'Yes' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                        }`}>
                          {menu.active}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleRemove(menu.id)}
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
            {menus.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                No menu items added yet
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}