import { useEffect, useState } from 'react';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import api from '../lib/axios';
import { Appointment, APPOINTMENT_TYPE_LABELS } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { Layout } from '../components/Layout';
import { AiSummary } from '../components/AiSummary';
import { AiChat } from '../components/AiChat';

export default function Dashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => { api.get('/appointments').then((r) => setAppointments(r.data)); }, []);

  const total = appointments.length;
  const agendados = appointments.filter((a) => a.status === 'agendado').length;
  const concluidos = appointments.filter((a) => a.status === 'concluido').length;
  const cancelados = appointments.filter((a) => a.status === 'cancelado').length;
  const proximos = appointments.filter((a) => a.status === 'agendado' && new Date(a.dateTime) >= new Date()).slice(0, 5);

  const especialidades = Object.entries(
    appointments.reduce((acc: any, a) => {
      const label = APPOINTMENT_TYPE_LABELS[a.type] || a.type;
      acc[label] = (acc[label] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, total]) => ({ name, total }));

  const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

  const cards = [
    { label: 'Total', value: total, icon: Calendar, color: 'blue' },
    { label: 'Agendados', value: agendados, icon: Clock, color: 'yellow' },
    { label: 'Concluídos', value: concluidos, icon: CheckCircle, color: 'green' },
    { label: 'Cancelados', value: cancelados, icon: XCircle, color: 'red' },
  ];

  const colorMap: any = {
    blue: 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400',
    yellow: 'bg-yellow-50 dark:bg-yellow-950 text-yellow-600 dark:text-yellow-400',
    green: 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400',
    red: 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400',
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
      return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 shadow text-sm">
          <p className="font-medium text-gray-900 dark:text-white">{label}</p>
          <p className="text-blue-600 dark:text-blue-400">{payload[0].value} agendamento(s)</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Visão geral dos agendamentos</p>
      </div>

      <AiSummary appointments={appointments} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${colorMap[color]}`}><Icon size={22} /></div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Gráfico */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 mb-8">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Agendamentos por especialidade</h2>
        {especialidades.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-8">Nenhum dado disponível.</p>
        ) : (
          <div className="w-full overflow-x-auto">
            <BarChart width={600} height={220} data={especialidades} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59,130,246,0.05)' }} />
              <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                {especialidades.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
              </Bar>
            </BarChart>
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">Próximos agendamentos</h2>
        </div>
        {proximos.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm p-6">Nenhum agendamento futuro.</p>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {proximos.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{a.patientName}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{a.doctor} · {APPOINTMENT_TYPE_LABELS[a.type]}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {format(new Date(a.dateTime), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                  </p>
                  <StatusBadge status={a.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AiChat appointments={appointments} />
    </Layout>
  );
}