import React from 'react';
import { 
  CheckCircle2, Calendar, Clock, MapPin, 
  User, Download, Share2, Phone, 
  ArrowLeft, Mail, Printer
} from 'lucide-react';
import { View } from '../types';

interface BookingConfirmationPageProps {
  onNavigate: (view: View) => void;
}

export default function BookingConfirmationPage({ onNavigate }: BookingConfirmationPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        {/* Success Header */}
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-500/5 overflow-hidden border border-slate-100 mb-8">
          <div className="bg-blue-500 p-8 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 size-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 size-48 bg-blue-400/20 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="size-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg animate-bounce-subtle">
                <CheckCircle2 className="size-12 text-blue-500" />
              </div>
              <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">¡Cita Confirmada!</h1>
              <p className="text-blue-50 text-lg font-medium">Tu cita ha sido agendada con éxito en Aurora Dental.</p>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Appointment Details */}
              <div className="space-y-6">
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Detalles de la Cita</h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <User className="size-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Especialista</p>
                      <p className="text-slate-900 font-bold">Dr. Sarah Jenkins</p>
                      <p className="text-xs text-slate-500">Odontología General</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Calendar className="size-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Fecha</p>
                      <p className="text-slate-900 font-bold">Jueves, 5 de Octubre, 2023</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Clock className="size-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Horario</p>
                      <p className="text-slate-900 font-bold">10:00 AM - 11:00 AM</p>
                      <p className="text-xs text-slate-500">Duración: 60 minutos</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <MapPin className="size-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Ubicación</p>
                      <p className="text-slate-900 font-bold">Sede Principal Aurora</p>
                      <p className="text-xs text-slate-500">Av. Salud #123, Edificio Prisma</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions & Next Steps */}
              <div className="space-y-6">
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Acciones Rápidas</h2>
                
                <div className="grid grid-cols-1 gap-3">
                  <button className="flex items-center gap-3 w-full p-4 rounded-2xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                    <Calendar className="size-5 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600">Añadir a mi Calendario</span>
                  </button>
                  
                  <button className="flex items-center gap-3 w-full p-4 rounded-2xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                    <Download className="size-5 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600">Descargar PDF de Cita</span>
                  </button>

                  <button className="flex items-center gap-3 w-full p-4 rounded-2xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                    <Share2 className="size-5 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600">Compartir Detalles</span>
                  </button>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-500 mb-3 font-medium flex items-center gap-2">
                    <Mail className="size-3" />
                    Te hemos enviado un correo de confirmación.
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Por favor, llega 10 minutos antes de tu cita para completar el registro inicial.
                  </p>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-2">¿Necesitas ayuda?</p>
                    <button className="text-blue-500 text-xs font-bold hover:underline">Contactar a Soporte</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img 
                    key={i}
                    src={`https://images.unsplash.com/photo-${1500000000000 + i}?w=50&h=50&fit=crop`} 
                    className="size-8 rounded-full border-2 border-white object-cover"
                    alt="Staff"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500 font-medium">Nuestro equipo te espera.</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors">
                <Printer className="size-5" />
              </button>
              <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors">
                <Phone className="size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold text-sm transition-colors group"
          >
            <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
            Volver al Inicio
          </button>
          <div className="hidden sm:block h-4 w-px bg-slate-300"></div>
          <button 
            onClick={() => onNavigate('booking')}
            className="text-blue-500 hover:text-blue-600 font-bold text-sm transition-colors"
          >
            Agendar otra cita
          </button>
        </div>
      </div>
    </div>
  );
}
