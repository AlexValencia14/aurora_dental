import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, Calendar, Package, 
  Settings, LogOut, Menu, X, Bell, Search,
  ChevronRight, Globe
} from 'lucide-react';
import LandingPage from './components/LandingPage';
import PatientCRM from './components/PatientCRM';
import ReceptionistAgenda from './components/ReceptionistAgenda';
import InventoryManagement from './components/InventoryManagement';
import BookingPage from './components/BookingPage';
import BookingConfirmationPage from './components/BookingConfirmationPage';
import DirectorDashboard from './components/DirectorDashboard';
import LoginPage from './components/LoginPage';
import PatientDashboard from './components/PatientDashboard';
import { View, cn } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pendingView, setPendingView] = useState<View | null>(null);

  const isAdminView = ['dashboard', 'crm', 'agenda', 'inventory'].includes(currentView);

  const handleNavigate = (view: View) => {
    if (view === 'booking' && !isLoggedIn) {
      setPendingView(view);
      setCurrentView('login');
      return;
    }
    setCurrentView(view);
  };

  const handleLoginSuccess = (defaultView: View) => {
    setIsLoggedIn(true);
    if (pendingView) {
      setCurrentView(pendingView);
      setPendingView(null);
    } else {
      setCurrentView(defaultView);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('landing');
  };

  const renderView = () => {
    switch (currentView) {
      case 'landing': return <LandingPage onNavigate={handleNavigate} />;
      case 'crm': return <PatientCRM />;
      case 'agenda': return <ReceptionistAgenda />;
      case 'inventory': return <InventoryManagement />;
      case 'booking': return <BookingPage onNavigate={handleNavigate} />;
      case 'booking-confirmation': return <BookingConfirmationPage onNavigate={handleNavigate} />;
      case 'dashboard': return <DirectorDashboard />;
      case 'patient-dashboard': return <PatientDashboard onNavigate={handleNavigate} onLogout={handleLogout} />;
      case 'login': return <LoginPage onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
      default: return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  if (!isAdminView) {
    return (
      <div className="min-h-screen bg-white">
        {renderView()}
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Admin Sidebar */}
      <aside 
        className={cn(
          "bg-slate-900 text-slate-400 flex flex-col transition-all duration-300 z-50",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={cn("flex items-center gap-3 overflow-hidden transition-all", !isSidebarOpen && "opacity-0 invisible w-0")}>
            <div className="size-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
              <Globe size={20} />
            </div>
            <span className="font-bold text-white text-lg whitespace-nowrap">Aurora Dental</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors text-slate-400"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'crm', icon: Users, label: 'Patient CRM' },
            { id: 'agenda', icon: Calendar, label: 'Schedule' },
            { id: 'inventory', icon: Package, label: 'Inventory' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id as View)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all group",
                currentView === item.id 
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon size={20} className={cn("shrink-0", currentView === item.id ? "text-white" : "group-hover:text-blue-400")} />
              <span className={cn("font-medium whitespace-nowrap transition-all", !isSidebarOpen && "opacity-0 invisible w-0")}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-1">
          <button 
            onClick={() => handleNavigate('landing')}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-all group"
          >
            <Globe size={20} className="shrink-0 group-hover:text-emerald-400" />
            <span className={cn("font-medium whitespace-nowrap transition-all", !isSidebarOpen && "opacity-0 invisible w-0")}>
              Public Site
            </span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-all group">
            <Settings size={20} className="shrink-0 group-hover:text-slate-200" />
            <span className={cn("font-medium whitespace-nowrap transition-all", !isSidebarOpen && "opacity-0 invisible w-0")}>
              Settings
            </span>
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all group"
          >
            <LogOut size={20} className="shrink-0" />
            <span className={cn("font-medium whitespace-nowrap transition-all", !isSidebarOpen && "opacity-0 invisible w-0")}>
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-40">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500/50 rounded-lg text-sm transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Dr. Sarah Jenkins</p>
                <p className="text-xs text-slate-500">Clinic Director</p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" 
                alt="Profile" 
                className="size-10 rounded-full border-2 border-white shadow-sm object-cover"
              />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-hidden relative">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
