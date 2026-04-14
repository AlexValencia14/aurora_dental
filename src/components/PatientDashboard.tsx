import React from 'react';
import { 
  User, Calendar, Clock, MapPin, 
  Phone, Mail, LogOut, Plus, 
  ChevronRight, FileText, Settings,
  Bell, ShieldCheck, Heart
} from 'lucide-react';
import { cn, View } from '../types';

interface PatientDashboardProps {
  onNavigate: (view: View) => void;
  onLogout: () => void;
}

export default function PatientDashboard({ onNavigate, onLogout }: PatientDashboardProps) {
  // Mock user data
  const user = {
    name: 'Alejandro Valencia',
    email: 'alejandro@ejemplo.com',
    phone: '+52 55 1234 5678',
    memberSince: 'Marzo 2024',
    avatar: 'https://picsum.photos/seed/patient-avatar/200/200'
  };

  // Mock appointments
  const upcomingAppointments = [
    {
      id: '1',
      date: '25 de Marzo, 2024',
      time: '10:30 AM',
      dentist: 'Dr. Ricardo Mendoza',
      type: 'Limpieza Dental',
      status: 'Confirmada'
    }
  ];

  const pastAppointments = [
    {
      id: '2',
      date: '10 de Febrero, 2024',
      time: '04:00 PM',
      dentist: 'Dra. Elena Vargas',
      type: 'Valoración Inicial',
      status: 'Completada'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
              </svg>
            </div>
            <span className="text-lg font-bold text-slate-900">Aurora Dental</span>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-1"></div>
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-red-500 transition-colors"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Profile & Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="size-24 rounded-full border-4 border-blue-50 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 right-0 size-7 bg-emerald-500 border-4 border-white rounded-full flex items-center justify-center">
                    <ShieldCheck className="text-white size-3.5" />
                  </div>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                <p className="text-sm text-slate-500 mb-6">Paciente desde {user.memberSince}</p>
                
                <div className="w-full space-y-4 text-left">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Mail size={18} className="text-blue-500" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Phone size={18} className="text-blue-500" />
                    <span className="text-sm">{user.phone}</span>
                  </div>
                </div>

                <button className="w-full mt-8 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <Settings size={16} />
                  Editar Perfil
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                <Heart className="text-blue-500 mb-2 size-6" />
                <p className="text-2xl font-bold text-blue-700">12</p>
                <p className="text-xs font-medium text-blue-600/80 uppercase tracking-wider">Puntos Salud</p>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                <FileText className="text-emerald-500 mb-2 size-6" />
                <p className="text-2xl font-bold text-emerald-700">3</p>
                <p className="text-xs font-medium text-emerald-600/80 uppercase tracking-wider">Recetas</p>
              </div>
            </div>
          </div>

          {/* Right Column: Appointments & Activity */}
          <div className="lg:col-span-2 space-y-8">
            {/* CTA: Book Appointment */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-lg shadow-blue-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-8 -mr-8 size-48 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">¿Necesitas una consulta?</h3>
                  <p className="text-blue-100">Agenda tu próxima cita en menos de 2 minutos.</p>
                </div>
                <button 
                  onClick={() => onNavigate('booking')}
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center gap-2 shadow-xl shadow-black/5 shrink-0"
                >
                  <Plus size={20} />
                  Agendar Cita
                </button>
              </div>
            </div>

            {/* Upcoming Appointments */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="text-blue-500 size-5" />
                  Próximas Citas
                </h3>
              </div>
              
              {upcomingAppointments.length > 0 ? (
                <div className="space-y-4">
                  {upcomingAppointments.map((apt) => (
                    <div key={apt.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-blue-500/30 transition-all shadow-sm">
                      <div className="flex items-start gap-4">
                        <div className="size-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                          <Calendar size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{apt.type}</h4>
                          <p className="text-sm text-slate-500">{apt.dentist}</p>
                          <div className="flex flex-wrap gap-4 mt-3">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-md">
                              <Clock size={14} />
                              {apt.date} a las {apt.time}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                              <ShieldCheck size={14} />
                              {apt.status}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button className="flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold text-blue-500 hover:bg-blue-50 transition-colors">
                          Ver Detalles
                        </button>
                        <button className="flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold text-slate-400 hover:text-red-500 transition-colors">
                          Reagendar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                  <Calendar className="mx-auto text-slate-300 mb-4 size-12" />
                  <p className="text-slate-500 font-medium">No tienes citas programadas próximamente.</p>
                </div>
              )}
            </section>

            {/* Past Activity */}
            <section>
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock className="text-slate-400 size-5" />
                Historial Reciente
              </h3>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                {pastAppointments.map((apt, i) => (
                  <div 
                    key={apt.id} 
                    className={cn(
                      "p-5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group",
                      i !== pastAppointments.length - 1 && "border-b border-slate-100"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{apt.type}</p>
                        <p className="text-xs text-slate-500">{apt.date} • {apt.dentist}</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
                <button className="w-full py-4 text-sm font-bold text-blue-500 hover:bg-blue-50 transition-colors border-t border-slate-100">
                  Ver Todo el Historial
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
