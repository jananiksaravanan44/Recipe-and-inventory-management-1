import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Save, X, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select } from '../components/ui/select';
import { dailyAttendanceData, mealTypes } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

interface AttendanceRecord {
  sno: number;
  date: string;
  type: string;
  noOfStudents: number;
}

export function DailyAttendance() {
  const [records, setRecords] = useState<AttendanceRecord[]>(dailyAttendanceData);
  const [date, setDate] = useState('');
  const [type, setType] = useState('');
  const [noOfStudents, setNoOfStudents] = useState('');

  const handleAdd = () => {
    if (!date || !type || !noOfStudents) return;
    
    const newRecord: AttendanceRecord = {
      sno: records.length + 1,
      date,
      type,
      noOfStudents: parseInt(noOfStudents)
    };
    
    setRecords([...records, newRecord]);
    setDate('');
    setType('');
    setNoOfStudents('');
  };

  const handleRemove = (sno: number) => {
    setRecords(records.filter(r => r.sno !== sno));
  };

  const handleSave = () => {
    alert('Attendance saved successfully!');
  };

  const handleCancel = () => {
    setDate('');
    setType('');
    setNoOfStudents('');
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
          <h1 className="text-2xl font-bold text-slate-800">Daily Attendance</h1>
          <p className="text-slate-500 mt-1">Record daily meal attendance</p>
        </div>
      </motion.div>

      {/* Form Card - Based on Screenshot */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              Attendance Entry
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Date */}
              <div>
                <Label className="mb-2 block">Date</Label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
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

      {/* Attendance Table - Based on Screenshot */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Attendance Records</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">SNo</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Date</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">Type</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-600">No Of Student</th>
                    <th className="text-center p-4 text-sm font-semibold text-slate-600">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record) => (
                    <tr key={record.sno} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-4 text-slate-600">{record.sno}</td>
                      <td className="p-4 text-slate-800 font-medium">{record.date}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          record.type === 'Breakfast' ? 'bg-amber-100 text-amber-600' :
                          record.type === 'Lunch' ? 'bg-emerald-100 text-emerald-600' :
                          record.type === 'Snacks' ? 'bg-purple-100 text-purple-600' :
                          'bg-indigo-100 text-indigo-600'
                        }`}>
                          {record.type}
                        </span>
                      </td>
                      <td className="p-4 text-slate-800 font-semibold">{record.noOfStudents}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleRemove(record.sno)}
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
            {records.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                No attendance records yet
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}