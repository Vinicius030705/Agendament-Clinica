import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../lib/axios';
import { Appointment } from '../types';
import AppointmentForm from '../components/AppointmentForm';
import { Layout } from '../components/Layout';

export default function EditAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  useEffect(() => {
    api.get(`/appointments/${id}`).then((r) => {
      if (r.data.status !== 'agendado') {
        navigate('/appointments');
        return;
      }
      setAppointment(r.data);
    }).catch(() => navigate('/appointments'));
  }, [id]);

  if (!appointment) return <Layout><p className="text-gray-500">Carregando...</p></Layout>;
  return <AppointmentForm appointment={appointment} />;
}
