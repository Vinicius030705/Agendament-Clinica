import { AppointmentStatus } from '../types';

const config: Record<AppointmentStatus, { label: string; class: string }> = {
  agendado: { label: 'Agendado', class: 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300' },
  cancelado: { label: 'Cancelado', class: 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300' },
  concluido: { label: 'Concluído', class: 'bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-300' },
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { label, class: cls } = config[status] || config.agendado;
  return <span className={`px-2 py-1 rounded-full text-xs font-medium ${cls}`}>{label}</span>;
}