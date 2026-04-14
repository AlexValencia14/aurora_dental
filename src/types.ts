import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type View = 'landing' | 'crm' | 'agenda' | 'inventory' | 'booking' | 'dashboard' | 'login' | 'booking-confirmation' | 'patient-dashboard';

export interface Patient {
  id: string;
  name: string;
  avatar?: string;
  status: 'active' | 'pending' | 'inactive';
  nextAppointment?: string;
  lastVisit?: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  allergies?: string[];
  notes?: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  time: string;
  duration: string;
  dentist: string;
  type: string;
  status: 'confirmed' | 'checked-in' | 'active' | 'cancelled' | 'pending';
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  unit: string;
  status: 'critical' | 'low' | 'in-stock';
  image?: string;
}
