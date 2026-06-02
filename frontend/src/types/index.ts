export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'user';
  status?: 'pending' | 'approved';
  createdAt?: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  dateTime: string;
  doctor: string;
  type: AppointmentType;
  status: AppointmentStatus;
  notes?: string;
  userId: string;
  user?: User;
  createdAt?: string;
}

export type AppointmentType = 'clinica_geral' | 'cardiologia' | 'pediatria' | 'dermatologia' | 'ortopedia';
export type AppointmentStatus = 'agendado' | 'cancelado' | 'concluido';

export const APPOINTMENT_TYPE_LABELS: Record<AppointmentType, string> = {
  clinica_geral: 'Clínica Geral',
  cardiologia: 'Cardiologia',
  pediatria: 'Pediatria',
  dermatologia: 'Dermatologia',
  ortopedia: 'Ortopedia',
};

export const DOCTORS = [
  'Dr. Ricardo Alves',
  'Dra. Fernanda Lima',
  'Dr. Marcelo Costa',
  'Dra. Patrícia Mendes',
  'Dr. Bruno Teixeira',
  'Dra. Camila Nunes',
];
