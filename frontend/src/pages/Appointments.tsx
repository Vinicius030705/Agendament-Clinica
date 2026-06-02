import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Plus, Edit, X } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios';
import { Appointment, APPOINTMENT_TYPE_LABELS } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { Layout } from '../components/Layout';
import { useAuthStore } from '../store/authStore';

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filterStatus, setFilterStatus] = useState('');
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const load = () => {
    const params: any = {};
    if (filterStatus) params.status = filterStatus;
    api.get('/appointments', { params }).then((r) => setAppointments(r.data));
  };

  useEffect(() => { load(); }, [filterStatus]);

  const cancel = async (id: string) => {
    if (!confirm('Cancelar este agendamento?')) return;
    try {
      await api.patch(`/appointments/${id}`, { status: 'cancelado' });
      toast.success('Agendamento cancelado');
      load();
    } catch { toast.error('Erro ao cancelar'); }
  };

  const remove = async (id: string) => {
    if (!confirm('Excluir este agendamento?')) return;
    try {
      await api.delete(`/appointments/${id}`);
      toast.success('Agendamento excluído');
      load();
    } catch { toast.error('Erro ao excluir'); }
  };

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agendamentos</h1>
          <p className="text-gray-500 text-sm mt-1">{user?.role === 'admin' ? 'Todos os agendamentos' : 'Seus agendamentos'}</p>
        </div>
        <button onClick={() => navigate('/appointments/new')}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Novo
        </button>
      </div>

      <div className="mb-4">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todos os status</option>
          <option value="agendado">Agendado</option>
          <option value="concluido">Concluído</option>
          <option value="cancelado">Cancelado</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {appointments.length === 0 ? (
          <p className="text-gray-500 text-sm p-8 text-center">Nenhum agendamento encontrado.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Paciente</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Médico</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Tipo</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Data/Hora</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                {user?.role === 'admin' && <th className="text-left px-4 py-3 font-medium text-gray-600">Criado por</th>}
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {appointments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{a.patientName}</td>
                  <td className="px-4 py-3 text-gray-600">{a.doctor}</td>
                  <td className="px-4 py-3 text-gray-600">{APPOINTMENT_TYPE_LABELS[a.type]}</td>
                  <td className="px-4 py-3 text-gray-600">{format(new Date(a.dateTime), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</td>
                  <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                  {user?.role === 'admin' && <td className="px-4 py-3 text-gray-500">{a.user?.name}</td>}
                  <td className="px-4 py-3">
                    {a.status === 'agendado' && (
                      <div className="flex gap-2">
                        <button onClick={() => navigate(`/appointments/${a.id}/edit`)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={15} /></button>
                        <button onClick={() => cancel(a.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><X size={15} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}
