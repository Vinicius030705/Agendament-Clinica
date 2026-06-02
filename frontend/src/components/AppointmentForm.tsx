import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../lib/axios';
import { Appointment, DOCTORS, APPOINTMENT_TYPE_LABELS } from '../types';
import { Layout } from './Layout';

const schema = z.object({
  patientName: z.string().min(3, 'Nome obrigatório'),
  dateTime: z.string().min(1, 'Data e hora obrigatórias'),
  doctor: z.string().min(1, 'Médico obrigatório'),
  type: z.enum(['clinica_geral', 'cardiologia', 'pediatria', 'dermatologia', 'ortopedia']),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;
interface Props { appointment?: Appointment; }

export default function AppointmentForm({ appointment }: Props) {
  const navigate = useNavigate();
  const isEdit = !!appointment;

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: appointment ? {
      patientName: appointment.patientName,
      dateTime: appointment.dateTime?.slice(0, 16),
      doctor: appointment.doctor,
      type: appointment.type,
      notes: appointment.notes || '',
    } : undefined,
  });

  const onSubmit = async (data: FormData) => {
    try {
      if (isEdit) {
        await api.patch(`/appointments/${appointment.id}`, data);
        toast.success('Agendamento atualizado!');
      } else {
        await api.post('/appointments', data);
        toast.success('Agendamento criado!');
      }
      navigate('/appointments');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erro ao salvar agendamento');
    }
  };

  const inputClass = "w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 dark:placeholder-gray-500";

  return (
    <Layout>
      <div className="max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{isEdit ? 'Editar Agendamento' : 'Novo Agendamento'}</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{isEdit ? 'Atualize os dados abaixo' : 'Preencha os dados da consulta'}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do Paciente</label>
            <input {...register('patientName')} className={inputClass} placeholder="Nome completo" />
            {errors.patientName && <p className="text-red-500 text-xs mt-1">{errors.patientName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Data e Hora</label>
            <input {...register('dateTime')} type="datetime-local" className={inputClass} />
            {errors.dateTime && <p className="text-red-500 text-xs mt-1">{errors.dateTime.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Médico</label>
            <select {...register('doctor')} className={inputClass}>
              <option value="">Selecione um médico</option>
              {DOCTORS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.doctor && <p className="text-red-500 text-xs mt-1">{errors.doctor.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tipo de Consulta</label>
            <select {...register('type')} className={inputClass}>
              <option value="">Selecione o tipo</option>
              {Object.entries(APPOINTMENT_TYPE_LABELS).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
            {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Observações (opcional)</label>
            <textarea {...register('notes')} rows={3} className={inputClass} placeholder="Informações adicionais..." />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => navigate('/appointments')}
              className="flex-1 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg py-2.5 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={isSubmitting}
              className="flex-1 bg-blue-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors">
              {isSubmitting ? 'Salvando...' : isEdit ? 'Salvar alterações' : 'Criar agendamento'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}