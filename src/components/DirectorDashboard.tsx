import React from 'react';
import { 
  Plus, FileText, TrendingUp, Calendar, 
  AlertTriangle, Stethoscope, BarChart3,
  CheckCircle2, Clock, UserPlus, ArrowUpRight
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';

const data = [
  { name: 'Week 1', value: 35 },
  { name: 'Week 2', value: 25 },
  { name: 'Week 3', value: 45 },
  { name: 'Week 4', value: 30 },
];

const pieData = [
  { name: 'Adults', value: 45, color: '#2b8cee' },
  { name: 'Seniors', value: 30, color: '#fb923c' },
  { name: 'Pediatric', value: 25, color: '#a855f7' },
];

export default function DirectorDashboard() {
  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-8 bg-slate-50">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Good Morning, Dr. Sarah</h1>
            <p className="text-slate-500 mt-1">Here is your daily clinic overview.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <Plus className="size-4" /> Add Doctor
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/30">
              <FileText className="size-4" /> Generate Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Today's Revenue", value: '$12,450', trend: '12%', icon: <TrendingUp />, color: 'green' },
            { label: 'Appointments', value: '50 Total', trend: '5%', icon: <Calendar />, color: 'blue' },
            { label: 'Inventory Alerts', value: '3 Low Stock', trend: 'Needs attention', icon: <AlertTriangle />, color: 'orange' },
            { label: 'Active Staff', value: '8/10 On Shift', trend: 'Normal capacity', icon: <Stethoscope />, color: 'purple' }
          ].map((kpi, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-32">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</h3>
                </div>
                <div className={`p-2 rounded-lg bg-${kpi.color}-50 text-${kpi.color}-600`}>
                  {kpi.icon}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-auto">
                {kpi.trend.includes('%') ? (
                  <span className={`flex items-center text-xs font-semibold text-${kpi.color}-600 bg-${kpi.color}-50 px-1.5 py-0.5 rounded`}>
                    <ArrowUpRight className="size-3 mr-0.5" /> {kpi.trend}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-400">{kpi.trend}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold">Monthly Financial Performance</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl font-bold">$345,000</span>
                  <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">+8.5%</span>
                </div>
              </div>
              <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg p-2">
                <option>This Month</option>
              </select>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2b8cee" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2b8cee" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                  <YAxis hide />
                  <Tooltip />
                  <Area type="monotone" dataKey="value" stroke="#2b8cee" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
            <h3 className="text-base font-bold mb-6">Patient Demographics</h3>
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold">1,240</span>
                  <span className="text-xs text-slate-500">Patients</span>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                    <span className="text-slate-600">{d.name}</span>
                  </div>
                  <span className="font-semibold">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-base font-bold">Operations & Activity</h3>
              <button className="text-blue-500 hover:text-blue-600 text-sm font-medium">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Time</th>
                    <th className="px-5 py-3 font-medium">Patient / Activity</th>
                    <th className="px-5 py-3 font-medium">Doctor / Staff</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { time: '09:00 AM', patient: 'John Doe', activity: 'Root Canal Surgery', staff: 'Dr. Smith', status: 'Completed', color: 'green' },
                    { time: '10:30 AM', patient: 'Mayor Johnson', activity: 'Routine Checkup', staff: 'Dr. Sarah', status: 'In Progress', color: 'blue' },
                    { time: '11:15 AM', patient: 'Inventory Restock', activity: 'Dental Implants', staff: 'Nurse Jackie', status: 'Pending', color: 'orange' }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4 text-slate-500">{row.time}</td>
                      <td className="px-5 py-4">
                        <div className="font-medium">{row.patient}</div>
                        <div className="text-xs text-slate-500">{row.activity}</div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{row.staff}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-${row.color}-50 text-${row.color}-700`}>{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-base font-bold mb-4">Recent Updates</h3>
            <div className="space-y-4">
              {[
                { icon: <CheckCircle2 className="text-blue-600" />, title: 'Appointment #4092 Completed', meta: '2 mins ago • Dr. Smith', color: 'blue' },
                { icon: <AlertTriangle className="text-red-600" />, title: 'Low Stock Warning: Anesthetics', meta: '15 mins ago • System', color: 'red' },
                { icon: <Clock className="text-slate-600" />, title: 'Dr. Emily clocked in', meta: '1 hour ago', color: 'slate' },
                { icon: <UserPlus className="text-green-600" />, title: 'New Patient Registered', meta: '2 hours ago • Front Desk', color: 'green' }
              ].map((update, i) => (
                <div key={i} className="flex gap-3">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-${update.color}-100 flex items-center justify-center`}>
                    {update.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{update.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{update.meta}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-xs font-medium text-slate-500 hover:text-blue-500 transition-colors border-t border-slate-100">
              View All Activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
