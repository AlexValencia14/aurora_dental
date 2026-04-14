import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, Calendar as CalendarIcon, 
  Clock, User, Phone, Mail, Lock, 
  ArrowRight, ShieldCheck, Smile, BellRing,
  Loader2, CheckCircle2
} from 'lucide-react';
import { cn, View, Appointment } from '../types';
import { supabase } from '../lib/supabase';

interface BookingPageProps {
  onNavigate: (view: View) => void;
}

export default function BookingPage({ onNavigate }: BookingPageProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    reason: 'General Checkup & Cleaning'
  });

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', 
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  useEffect(() => {
    fetchBookedSlots();
  }, [selectedDate]);

  const fetchBookedSlots = async () => {
    setLoading(true);
    try {
      const dateStr = selectedDate.toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('appointments')
        .select('time')
        .eq('date', dateStr);

      if (error) throw error;
      setBookedSlots((data || []).map(a => a.time));
    } catch (error) {
      console.error('Error fetching booked slots:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) return;

    setSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        alert('Please log in to book an appointment.');
        onNavigate('login');
        return;
      }

      // 1. Ensure patient exists or create one
      const { data: patientData, error: patientError } = await supabase
        .from('patients')
        .select('id')
        .eq('email', formData.email)
        .single();

      let patientId = patientData?.id;

      if (!patientId) {
        const { data: newPatient, error: newPatientError } = await supabase
          .from('patients')
          .insert({
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            last_visit: new Date().toISOString()
          })
          .select()
          .single();
        
        if (newPatientError) throw newPatientError;
        patientId = newPatient.id;
      }

      // 2. Create appointment
      const { error: appointmentError } = await supabase
        .from('appointments')
        .insert({
          patient_id: patientId,
          dentist: 'Dr. Sarah Wilson', // Default for now
          date: selectedDate.toISOString().split('T')[0],
          time: selectedTime,
          type: formData.reason,
          status: 'confirmed'
        });

      if (appointmentError) throw appointmentError;

      setSuccess(true);
      setTimeout(() => {
        onNavigate('patient-dashboard');
      }, 2000);

    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Failed to book appointment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const renderCalendar = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const days = daysInMonth(year, month);
    const firstDay = firstDayOfMonth(year, month);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const calendarDays = [];
    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="h-10 lg:h-12" />);
    }

    for (let d = 1; d <= days; d++) {
      const date = new Date(year, month, d);
      const isSelected = date.toDateString() === selectedDate.toDateString();
      const isPast = date < today;

      calendarDays.push(
        <button
          key={d}
          onClick={() => !isPast && setSelectedDate(date)}
          disabled={isPast}
          className={cn(
            "h-10 lg:h-12 w-full flex items-center justify-center rounded-lg text-sm font-medium transition-all",
            isSelected ? "bg-blue-500 text-white shadow-md font-bold" : 
            isPast ? "text-slate-300 cursor-not-allowed" : "text-slate-700 hover:bg-slate-100"
          )}
        >
          {d}
        </button>
      );
    }

    return calendarDays;
  };

  if (success) {
    return (
      <div className="flex-grow flex items-center justify-center p-8">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center animate-in fade-in zoom-in duration-300">
          <div className="size-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="size-12" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
          <p className="text-slate-500 mb-8">
            Your appointment has been scheduled successfully. Redirecting to your dashboard...
          </p>
          <Loader2 className="size-6 text-blue-500 animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 text-slate-900 font-sans min-h-screen flex flex-col">
      <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center md:text-left md:flex md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                Book Your Visit
              </h2>
              <p className="text-slate-500 text-lg">
                Select a time that works for you. All appointments are 60-minute blocks tailored to your needs.
              </p>
            </div>
            <div className="mt-6 md:mt-0 flex items-center gap-3 text-sm font-medium">
              <span className="flex items-center justify-center size-6 rounded-full bg-blue-500 text-white">1</span>
              <span className="text-blue-500">Select Time</span>
              <div className="w-8 h-px bg-slate-300"></div>
              <span className="flex items-center justify-center size-6 rounded-full bg-slate-200 text-slate-500">2</span>
              <span className="text-slate-500">Your Details</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold">
                      {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </h3>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => setSelectedDate(new Date(selectedDate.setMonth(selectedDate.getMonth() - 1)))}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                      >
                        <ChevronLeft className="size-5" />
                      </button>
                      <button 
                        onClick={() => setSelectedDate(new Date(selectedDate.setMonth(selectedDate.getMonth() + 1)))}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                      >
                        <ChevronRight className="size-5" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                      <span key={d} className="text-xs font-bold text-slate-400 uppercase tracking-wider py-2">{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 lg:gap-2">
                    {renderCalendar()}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Clock className="text-blue-500 size-5" />
                  Available Slots for {selectedDate.toLocaleDateString('default', { month: 'short', day: 'numeric' })}
                </h3>
                {loading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="size-6 text-blue-500 animate-spin" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {timeSlots.map(t => {
                        const isBooked = bookedSlots.includes(t);
                        return (
                          <label key={t} className={cn("cursor-pointer group", isBooked && "cursor-not-allowed opacity-50")}>
                            <input 
                              className="peer sr-only" 
                              name="time_slot" 
                              type="radio" 
                              disabled={isBooked}
                              checked={selectedTime === t}
                              onChange={() => setSelectedTime(t)}
                            />
                            <div className={cn(
                              "rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-medium transition-all",
                              isBooked ? "bg-slate-50 text-slate-300 border-slate-100" : 
                              "text-slate-700 bg-white hover:border-blue-500/50 peer-checked:bg-blue-500 peer-checked:text-white peer-checked:border-blue-500 peer-checked:shadow-md"
                            )}>
                              {t}
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 lg:p-8 sticky top-24">
                <div className="mb-6 pb-6 border-b border-slate-100">
                  <h3 className="text-xl font-bold mb-2">Patient Details</h3>
                  <p className="text-slate-500 text-sm">We need a few details to confirm your slot.</p>
                </div>
                <form onSubmit={handleBooking} className="space-y-5">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
                        <input 
                          required
                          className="block w-full pl-10 pr-3 py-2.5 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" 
                          placeholder="e.g. Jane Doe" 
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Phone</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
                          <input 
                            required
                            className="block w-full pl-10 pr-3 py-2.5 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" 
                            placeholder="(555) 000-0000" 
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
                          <input 
                            required
                            className="block w-full pl-10 pr-3 py-2.5 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" 
                            placeholder="jane@example.com" 
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Reason for Visit</label>
                      <select 
                        className="block w-full px-3 py-2.5 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        value={formData.reason}
                        onChange={(e) => setFormData({...formData, reason: e.target.value})}
                      >
                        <option>General Checkup & Cleaning</option>
                        <option>Tooth Pain / Emergency</option>
                        <option>Whitening Consultation</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-4 border border-blue-100">
                    <div className="flex items-start gap-3">
                      <CalendarIcon className="text-blue-500 mt-0.5 size-5" />
                      <div>
                        <p className="text-sm font-bold">
                          {selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                        <p className="text-sm text-slate-600">
                          {selectedTime ? `${selectedTime} - (60 min)` : 'Select a time slot'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <button 
                      disabled={!selectedTime || submitting}
                      className="w-full flex justify-center items-center gap-2 py-3.5 px-4 rounded-lg shadow-sm text-sm font-bold text-white bg-blue-500 hover:bg-blue-600 transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" 
                      type="submit"
                    >
                      {submitting ? (
                        <Loader2 className="size-5 animate-spin" />
                      ) : (
                        <>
                          Confirm Booking
                          <ArrowRight className="size-5" />
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-xs text-slate-400 flex items-center justify-center gap-1">
                      <Lock className="size-3" />
                      Your information is secure. No payment required today.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-slate-200 pt-8 pb-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              {[
                { icon: <ShieldCheck />, title: 'Insurance Accepted', desc: 'We work with most major providers.' },
                { icon: <Smile />, title: 'Anxiety-Free Care', desc: 'Comfortable environment & gentle staff.' },
                { icon: <BellRing />, title: 'Instant Reminders', desc: 'Get SMS & Email alerts for your visit.' }
              ].map((t, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center mb-3 text-slate-500">
                    {t.icon}
                  </div>
                  <h4 className="font-bold">{t.title}</h4>
                  <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
