import { Patient, Appointment, InventoryItem } from './types';

export const PATIENTS: Patient[] = [
  {
    id: '#9921',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    status: 'active',
    nextAppointment: 'Oct 24, 2023 • 10:00 AM',
    age: 34,
    gender: 'Female',
    phone: '(555) 123-4567',
    email: 'sarah.j@example.com',
    allergies: ['Penicillin Allergy'],
    notes: ['High Anxiety']
  },
  {
    id: '#9922',
    name: 'Michael Ross',
    status: 'pending',
    nextAppointment: 'Nov 02, 2023 • 2:30 PM',
    age: 42,
    gender: 'Male',
    phone: '(555) 987-6543',
    email: 'm.ross@example.com'
  },
  {
    id: '#9845',
    name: 'Emily Chen',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    status: 'active',
    lastVisit: '6 months ago',
    age: 28,
    gender: 'Female',
    phone: '(555) 456-7890',
    email: 'emily.c@example.com'
  },
  {
    id: '#9901',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    status: 'active',
    nextAppointment: 'Tomorrow • 9:15 AM',
    age: 45,
    gender: 'Male',
    phone: '(555) 222-3333',
    email: 'd.kim@example.com'
  }
];

export const APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    patientName: 'Michael Brown',
    time: '8:15 AM - 9:00 AM',
    duration: '45 min',
    dentist: 'Dr. Sarah Smith',
    type: 'Root Canal Treatment',
    status: 'confirmed'
  },
  {
    id: '2',
    patientName: 'David Miller',
    time: '8:30 AM - 9:15 AM',
    duration: '45 min',
    dentist: 'Hyg. Emily Clark',
    type: 'Cleaning',
    status: 'confirmed'
  },
  {
    id: '3',
    patientName: 'Jenny Wilson',
    time: '9:00 AM - 9:45 AM',
    duration: '45 min',
    dentist: 'Dr. James Wilson',
    type: 'Consultation',
    status: 'confirmed'
  },
  {
    id: '4',
    patientName: 'Sarah Connor',
    time: '9:15 AM - 10:00 AM',
    duration: '45 min',
    dentist: 'Hyg. Emily Clark',
    type: 'Cleaning',
    status: 'confirmed'
  },
  {
    id: '5',
    patientName: 'Susan Lee',
    time: '10:00 AM - 10:45 AM',
    duration: '45 min',
    dentist: 'Dr. Sarah Smith',
    type: 'Checkup',
    status: 'checked-in'
  },
  {
    id: '6',
    patientName: 'Robert Taylor',
    time: '11:30 AM - 12:45 PM',
    duration: '75 min',
    dentist: 'Dr. Sarah Smith',
    type: 'Crown Preparation',
    status: 'active'
  }
];

export const INVENTORY: InventoryItem[] = [
  {
    id: '1',
    name: 'Nitrile Gloves (Medium)',
    sku: 'GLV-M-200',
    category: 'PPE / Consumables',
    stock: 3,
    unit: 'Boxes',
    status: 'critical',
    image: 'https://picsum.photos/seed/gloves/100/100'
  },
  {
    id: '2',
    name: 'Lidocaine 2% w/ Epi',
    sku: 'ANE-LID-2',
    category: 'Anesthetics',
    stock: 8,
    unit: 'Cartridges',
    status: 'low',
    image: 'https://picsum.photos/seed/lidocaine/100/100'
  },
  {
    id: '3',
    name: 'Composite Resin A2',
    sku: 'COM-A2-FIL',
    category: 'Restorative',
    stock: 12,
    unit: 'Syringes',
    status: 'in-stock',
    image: 'https://picsum.photos/seed/resin/100/100'
  },
  {
    id: '4',
    name: 'Mouth Mirror (#4)',
    sku: 'INS-MIR-4',
    category: 'Instruments',
    stock: 45,
    unit: 'Units',
    status: 'in-stock',
    image: 'https://picsum.photos/seed/mirror/100/100'
  }
];
