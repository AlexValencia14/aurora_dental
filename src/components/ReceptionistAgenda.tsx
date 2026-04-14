import React, { useState, useEffect } from 'react';
import { 
  Search, ChevronLeft, ChevronRight, 
  CheckCircle2, MapPin, AlertCircle,
  Edit, Plus, Bell, MessageSquare,
  Loader2,
  Clock
} from 'lucide-react';
import { Appointment } from '../types';
import { cn } from '../types';
import { supabase } from '../lib/supabase';

export default function ReceptionistAgenda() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const dentists = [
    { name: 'Dr. Sarah Smith', role: 'General Dentist', avatar: 'https://picsum.photos/seed/doc1/100/100' },
    { name: 'Dr. James Wilson', role: 'Orthodontist', avatar: 'https://picsum.photos/seed/doc2/100/100' },
    { name: 'Hyg. Emily Clark', role: 'Hygienist', avatar: 'https://picsum.photos/seed/doc3/100/100' }
  ];

  useEffect(() => {
    fetchAppointments();

    const subscription = supabase
      .channel('agenda_changes')
      .on('postgres_changes' as any, { event: '*', table: 'appointments' }, () => {
        fetchAppointments();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [selectedDate]);

  const fetchAppointments = async () => {
    try {
      const startOfDay = new Date(selectedDate);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(selectedDate);
      endOfDay.setHours(23, 59, 59, 999);

      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .gte('time', startOfDay.toISOString())
        .lte('time', endOfDay.toISOString());

      if (error) throw error;
      setAppointments(data || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAppointmentPosition = (timeStr: string) => {
    const date = new Date(timeStr);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    
    // Grid starts at 8 AM
    const startHour = 8;
    const hourHeight = 80; // height of each hour block in px
    
    const offsetMinutes = (hours - startHour) * 60 + minutes;
    return (offsetMinutes / 60) * hourHeight;
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-50">
        <Loader2 className="size-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-72 border-r border-slate-200 bg-white overflow-y-auto">
          <div className="p-6">
            <div className="bg-slate-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-900 text-lg">
                  {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h3>
                <div className="flex gap-1">
                  <button 
                    onClick={() => setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() - 1)))}
                    className="p-1 hover:bg-slate-200 rounded"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button 
                    onClick={() => setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() + 1)))}
                    className="p-1 hover:bg-slate-200 rounded"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-500 mb-2">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                {/* Simplified calendar view */}
                {Array.from({ length: 7 }).map((_, i) => {
                  const d = new Date(selectedDate);
                  d.setDate(d.getDate() - d.getDay() + i);
                  const isToday = d.toDateString() === new Date().toDateString();
                  const isSelected = d.toDateString() === selectedDate.toDateString();
                  return (
                    <span 
                      key={i}
                      onClick={() => setSelectedDate(new Date(d))}
                      className={cn(
                        "py-1 hover:bg-slate-200 rounded cursor-pointer",
                        isSelected ? "bg-blue-500 text-white font-bold shadow-md shadow-blue-500/30" : 
                        isToday ? "text-blue-500 font-bold" : "text-slate-900"
                      )}
                    >
                      {d.getDate()}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Dentists</h4>
              <div className="flex flex-col gap-2">
                {dentists.map(d => (
                  <label key={d.name} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                    <input defaultChecked className="form-checkbox text-blue-500 rounded border-slate-300 focus:ring-0" type="checkbox"/>
                    <img className="size-8 rounded-full object-cover" src={d.avatar} alt={d.name} />
                    <span className="text-sm font-medium text-slate-700 group-hover:text-blue-500">{d.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Today's Summary</h4>
              <div className="space-y-3">
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-blue-600">Appointments</span>
                    <span className="text-xs font-bold text-blue-700 bg-blue-200 px-1.5 rounded">{appointments.length}</span>
                  </div>
                  <div className="w-full bg-blue-200 h-1.5 rounded-full mt-1">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (appointments.length / 20) * 100)}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Schedule Grid */}
        <main className="flex-1 flex flex-col h-full overflow-hidden">
          <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                <button className="px-3 py-1.5 text-sm font-medium bg-white text-slate-900 shadow-sm rounded-md">Day</button>
                <button className="px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 rounded-md">Week</button>
                <button className="px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 rounded-md">Month</button>
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </h2>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-bold hover:bg-slate-50 transition-colors">
                <Edit className="size-4" /> Update Record
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-500/30 transition-all">
                <Plus className="size-4" /> New Appointment
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-slate-50 relative">
            <div className="flex min-w-[1000px]">
              {/* Time Column */}
              <div className="flex-none w-16 bg-white border-r border-slate-200 sticky left-0 z-20">
                <div className="h-14 border-b border-slate-200 bg-white"></div>
                <div className="flex flex-col text-xs text-slate-400 font-medium text-right pr-2">
                  {['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'].map(t => (
                    <div key={t} className="h-20 relative"><span className="absolute -top-2 right-2">{t}</span></div>
                  ))}
                </div>
              </div>

              {/* Columns */}
              <div className="flex-1 flex relative">
                {dentists.map((d, idx) => (
                  <div key={d.name} className="flex-1 min-w-[200px] border-r border-slate-200 relative group/col">
                    <div className="h-14 bg-white sticky top-0 z-20 flex items-center gap-3 px-4 border-b border-slate-200">
                      <img className="size-8 rounded-full object-cover" src={d.avatar} alt={d.name} />
                      <div>
                        <p className="font-bold text-sm text-slate-900">{d.name}</p>
                        <p className="text-xs text-slate-500">{d.role}</p>
                      </div>
                    </div>
                    <div className="relative h-full p-2 min-h-[800px]">
                      {/* Real Appointments from Supabase */}
                      {appointments
                        .filter(apt => apt.dentist === d.name)
                        .map(apt => (
                          <div 
                            key={apt.id}
                            style={{ top: `${getAppointmentPosition(apt.time)}px` }}
                            className={cn(
                              "absolute left-2 right-2 h-[75px] border-l-4 rounded-md p-2 hover:shadow-md transition-shadow cursor-pointer z-10",
                              apt.status === 'confirmed' ? "bg-blue-50 border-blue-500" :
                              apt.status === 'checked-in' ? "bg-green-50 border-green-500" :
                              "bg-slate-50 border-slate-500"
                            )}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-bold text-slate-500">
                                {new Date(apt.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              {apt.status === 'confirmed' && <CheckCircle2 className="size-3 text-blue-500" />}
                            </div>
                            <p className="text-xs font-bold text-slate-900 mt-0.5 truncate">{apt.patient_name}</p>
                            <p className="text-[10px] text-slate-500 truncate">{apt.type}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
