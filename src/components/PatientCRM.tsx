import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, Calendar, Phone, Mail, 
  AlertTriangle, Info, CheckCircle2, Edit, 
  CalendarPlus, History, Image as ImageIcon, 
  CreditCard, FileText, ChevronRight,
  Stethoscope,
  AlertCircle,
  Loader2,
  User
} from 'lucide-react';
import { Patient } from '../types';
import { cn } from '../types';
import { supabase } from '../lib/supabase';

export default function PatientCRM() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPatients();

    // Subscribe to real-time changes
    const subscription = supabase
      .channel('patients_changes')
      .on('postgres_changes' as any, { event: '*', table: 'patients' }, () => {
        fetchPatients();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const fetchPatients = async () => {
    try {
      const { data, error } = await supabase
        .from('patients')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      
      const formattedPatients: Patient[] = (data || []).map(p => ({
        id: p.id,
        name: p.name,
        email: p.email,
        phone: p.phone || '',
        age: p.age || 0,
        gender: p.gender || '',
        status: p.status as 'active' | 'pending' | 'inactive',
        avatar: p.avatar_url,
        allergies: p.allergies || [],
        notes: p.notes || []
      }));

      setPatients(formattedPatients);
      if (!selectedPatient && formattedPatients.length > 0) {
        setSelectedPatient(formattedPatients[0]);
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="size-8 text-blue-500 animate-spin" />
          <p className="text-slate-500 font-medium">Cargando pacientes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full bg-slate-50 overflow-hidden">
      {/* Patient List Sidebar */}
      <div className="w-96 flex flex-col border-r border-slate-200 bg-white shrink-0 z-10">
        <div className="p-4 border-b border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Patients</h2>
            <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
              <Plus className="size-5" />
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
            <input 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500/50 focus:ring-0 rounded-lg text-sm transition-all placeholder:text-slate-400" 
              placeholder="Search name, ID, phone..." 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button className="px-3 py-1.5 bg-blue-500 text-white text-xs font-medium rounded-full whitespace-nowrap">All Patients</button>
            <button className="px-3 py-1.5 bg-slate-100 text-slate-600 text-xs font-medium rounded-full hover:bg-slate-200 whitespace-nowrap transition-colors">Active Treatment</button>
            <button className="px-3 py-1.5 bg-slate-100 text-slate-600 text-xs font-medium rounded-full hover:bg-slate-200 whitespace-nowrap transition-colors">Check-ups</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredPatients.map((patient) => (
            <div 
              key={patient.id}
              onClick={() => setSelectedPatient(patient)}
              className={cn(
                "p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors border-l-4",
                selectedPatient?.id === patient.id ? "bg-blue-50 border-l-blue-500" : "border-l-transparent"
              )}
            >
              <div className="flex items-start justify-between mb-1">
                <div className="flex items-center gap-3">
                  {patient.avatar ? (
                    <img className="w-10 h-10 rounded-full object-cover" src={patient.avatar} alt={patient.name} />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-sm text-slate-900">{patient.name}</h3>
                    <p className="text-xs text-slate-500 truncate max-w-[150px]">ID: {patient.id}</p>
                  </div>
                </div>
                <span className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide",
                  patient.status === 'active' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                )}>
                  {patient.status}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <Calendar className="size-3.5" />
                <span>{patient.nextAppointment || patient.lastVisit || 'No visits recorded'}</span>
              </div>
            </div>
          ))}
          {filteredPatients.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-sm">
              No patients found.
            </div>
          )}
        </div>
      </div>

      {/* Patient Details */}
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        {selectedPatient ? (
          <>
            <header className="bg-white border-b border-slate-200 p-6 shadow-sm z-10">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    {selectedPatient.avatar ? (
                      <img className="w-20 h-20 rounded-xl object-cover shadow-sm ring-4 ring-slate-50" src={selectedPatient.avatar} alt={selectedPatient.name} />
                    ) : (
                      <div className="w-20 h-20 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-2xl shadow-sm ring-4 ring-slate-50">
                        {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1 rounded-full border-2 border-white">
                      <CheckCircle2 className="size-3.5" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">{selectedPatient.name}</h1>
                    <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                      <span>{selectedPatient.gender}, {selectedPatient.age}y</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                      <span className="flex items-center gap-1">
                        <Phone className="size-3.5" />
                        {selectedPatient.phone}
                      </span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                      <span className="flex items-center gap-1">
                        <Mail className="size-3.5" />
                        {selectedPatient.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      {selectedPatient.allergies?.map(a => (
                        <span key={a} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-50 text-red-600 text-xs font-medium border border-red-100">
                          <AlertCircle className="size-3.5" />
                          {a}
                        </span>
                      ))}
                      {selectedPatient.notes?.map(n => (
                        <span key={n} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-600 text-xs font-medium border border-blue-100">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                    <Edit className="size-4" />
                    Edit Profile
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-md shadow-blue-200">
                    <CalendarPlus className="size-4" />
                    Book Appointment
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-6 -mb-6">
                <button className="pb-4 border-b-2 border-blue-500 text-blue-500 font-medium text-sm flex items-center gap-2">
                  <FileText className="size-4" />
                  Clinical Notes
                </button>
                <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-slate-700 font-medium text-sm transition-colors flex items-center gap-2">
                  <History className="size-4" />
                  History
                </button>
                <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-slate-700 font-medium text-sm transition-colors flex items-center gap-2">
                  <ImageIcon className="size-4" />
                  X-Rays & Docs
                </button>
                <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-slate-700 font-medium text-sm transition-colors flex items-center gap-2">
                  <CreditCard className="size-4" />
                  Billing
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-12 gap-6 max-w-7xl mx-auto">
                <div className="col-span-12 lg:col-span-8 space-y-6">
                  {/* Note Input */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-1">
                    <div className="p-3 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-700">New Clinical Note</span>
                      <span className="text-xs text-slate-400">Draft saved 2m ago</span>
                    </div>
                    <textarea 
                      className="w-full border-none focus:ring-0 bg-transparent p-4 min-h-[120px] text-sm text-slate-700 placeholder:text-slate-400 resize-none" 
                      placeholder="Start typing clinical observations..."
                    ></textarea>
                    <div className="p-2 bg-slate-50 rounded-b-lg flex items-center justify-between">
                      <div className="flex gap-2">
                        <button className="p-1.5 hover:bg-slate-200 rounded text-slate-500 transition-colors"><Edit className="size-4" /></button>
                      </div>
                      <button className="px-3 py-1.5 bg-blue-500 text-white text-xs font-semibold rounded hover:bg-blue-600 transition-colors">Save Note</button>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="relative pl-4 space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-200">
                    <div className="relative pl-8">
                      <div className="absolute left-0 top-1 w-10 h-10 bg-white border-2 border-blue-500 rounded-full flex items-center justify-center z-10 shadow-sm">
                        <Stethoscope className="text-blue-500 size-5" />
                      </div>
                      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-bold text-slate-900">Routine Checkup & Cleaning</h4>
                            <p className="text-xs text-slate-500">Dr. Roberts • Hygienist: Sarah M.</p>
                          </div>
                          <span className="text-xs font-medium text-slate-400">Oct 10, 2023</span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Patient presented for routine prophylaxis. Plaque index 15%. Moderate calculus on lingual of lower anteriors. Probing depths WNL except #14 DL (4mm). Patient complained of sensitivity in upper right quadrant. X-rays negative for decay.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-4 space-y-6">
                  <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <h3 className="font-bold text-sm text-slate-900 mb-4 flex items-center gap-2">
                      <Calendar className="text-blue-500 size-4" />
                      Next Appointment
                    </h3>
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                      <div className="text-center mb-3">
                        <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">October</p>
                        <p className="text-3xl font-bold text-slate-900">24</p>
                        <p className="text-sm text-slate-500">Tuesday, 10:00 AM</p>
                      </div>
                      <div className="border-t border-slate-200 pt-3 mt-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-500">Duration</span>
                          <span className="font-medium">60 min</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Provider</span>
                          <span className="font-medium">Dr. Roberts</span>
                        </div>
                      </div>
                    </div>
                    <button className="w-full mt-3 py-2 text-sm text-blue-500 font-medium hover:bg-blue-50 rounded-lg transition-colors">Reschedule</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="size-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <User size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Select a patient</h3>
              <p className="text-slate-500 text-sm">Choose a patient from the list to view their clinical records.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
