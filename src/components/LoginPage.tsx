import React, { useState } from 'react';
import { 
  ShieldCheck, Mail, Lock, Eye, EyeOff, 
  ArrowRight, HelpCircle, Shield
} from 'lucide-react';
import { cn, View } from '../types';

interface LoginPageProps {
  onNavigate: (view: View) => void;
  onLoginSuccess: (defaultView: View) => void;
}

export default function LoginPage({ onNavigate, onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const ADMIN_EMAILS = ['admin@aurora.com', 'director@aurora.com'];
  const STAFF_EMAILS = ['staff@aurora.com', 'reception@aurora.com'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const lowerEmail = email.toLowerCase();

    // Check if email is an admin email
    if (ADMIN_EMAILS.includes(lowerEmail)) {
      onLoginSuccess('dashboard');
      return;
    }

    // Check if email is a staff email
    if (STAFF_EMAILS.includes(lowerEmail)) {
      onLoginSuccess('agenda');
      return;
    }

    // Default to patient dashboard for regular users
    onLoginSuccess('patient-dashboard');
  };

  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* Visual Sidebar (Left) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-blue-500/10">
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-blue-500/40 to-transparent"></div>
        <img 
          className="absolute inset-0 h-full w-full object-cover mix-blend-overlay opacity-80" 
          alt="Modern and clean dental clinic interior" 
          src="https://picsum.photos/seed/dental-login/1200/1200"
        />
        <div className="relative z-20 flex flex-col justify-end p-16 text-white">
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
            <ShieldCheck className="text-white size-8" />
          </div>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight">
            Cuidamos tu sonrisa con la mejor tecnología.
          </h1>
          <p className="mt-4 text-xl font-medium text-white/90 max-w-lg">
            Accede a tu historial, citas y planes de tratamiento de forma segura y profesional.
          </p>
        </div>
      </div>

      {/* Login Form Section (Right) */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-24 bg-white">
        <div className="mx-auto w-full max-w-md">
          {/* Logo & Header */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={() => onNavigate('landing')}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
                </svg>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Aurora Dental</h2>
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-2">Bienvenido de nuevo</h3>
            <p className="text-slate-500 text-base mb-10">Ingresa tus credenciales para acceder a tu cuenta.</p>
          </div>

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="email">Correo electrónico o usuario</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                  <Mail className="size-5" />
                </div>
                <input 
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none text-slate-900" 
                  id="email" 
                  placeholder="ejemplo@aurora.com" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="password">Contraseña</label>
                <a className="text-sm font-bold text-blue-500 hover:underline transition-all" href="#">¿Olvidaste tu contraseña?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                  <Lock className="size-5" />
                </div>
                <input 
                  className="w-full pl-11 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none text-slate-900" 
                  id="password" 
                  placeholder="••••••••" 
                  type={showPassword ? "text" : "password"}
                  required
                />
                <button 
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <input className="h-4 w-4 rounded border-slate-300 text-blue-500 focus:ring-blue-500" id="remember" type="checkbox"/>
              <label className="ml-2 block text-sm text-slate-600" htmlFor="remember">Recordar mi sesión</label>
            </div>
            <button 
              className="w-full py-4 px-6 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 group" 
              type="submit"
            >
              Iniciar Sesión
              <ArrowRight className="group-hover:translate-x-1 transition-transform size-5" />
            </button>
          </form>

          {/* Footer Info */}
          <div className="mt-12 text-center">
            <p className="text-sm text-slate-500">
              ¿No tienes una cuenta? <br/>
              <span className="font-medium">Contacta a tu administrador para solicitar acceso.</span>
            </p>
          </div>
          <div className="mt-8 flex justify-center gap-6">
            <a className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1" href="#">
              <HelpCircle className="size-3.5" />
              Ayuda
            </a>
            <a className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1" href="#">
              <Shield className="size-3.5" />
              Privacidad
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
