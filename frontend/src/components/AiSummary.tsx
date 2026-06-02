import { useEffect, useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { format, isToday, isThisWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Appointment, APPOINTMENT_TYPE_LABELS } from '../types';

interface Props {
  appointments: Appointment[];
}

export function AiSummary({ appointments }: Props) {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generate = async () => {
    setLoading(true);
    setSummary('');

    const today = appointments.filter((a) => isToday(new Date(a.dateTime)));
    const week = appointments.filter((a) => isThisWeek(new Date(a.dateTime), { weekStartsOn: 1 }));
    const agendadosHoje = today.filter((a) => a.status === 'agendado');
    const canceladosSemana = week.filter((a) => a.status === 'cancelado');
    const concluidosSemana = week.filter((a) => a.status === 'concluido');

    const prompt = `Você é um assistente de clínica médica. Com base nos dados abaixo, gere um resumo executivo curto e profissional em português (máximo 4 frases) sobre a situação dos agendamentos. Seja direto e útil.

Dados de hoje (${format(new Date(), "dd 'de' MMMM", { locale: ptBR })}):
- Total de agendamentos hoje: ${today.length}
- Agendados para hoje: ${agendadosHoje.length}
- Pacientes hoje: ${agendadosHoje.map((a) => `${a.patientName} às ${format(new Date(a.dateTime), 'HH:mm')} com ${a.doctor} (${APPOINTMENT_TYPE_LABELS[a.type]})`).join(', ') || 'nenhum'}

Dados da semana:
- Total da semana: ${week.length}
- Concluídos: ${concluidosSemana.length}
- Cancelados: ${canceladosSemana.length}
- Agendados pendentes: ${week.filter((a) => a.status === 'agendado').length}

Gere o resumo agora:`;

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map((b: any) => b.text || '').join('') || 'Não foi possível gerar o resumo.';
      setSummary(text);
      setGenerated(true);
    } catch {
      setSummary('Erro ao conectar com a IA. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (appointments.length > 0 && !generated) generate();
  }, [appointments]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-xl border border-blue-200 dark:border-blue-800 p-6 mb-8">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-blue-600 dark:text-blue-400" />
          <h2 className="font-semibold text-blue-900 dark:text-blue-100">Resumo inteligente</h2>
        </div>
        <button
          onClick={generate}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 disabled:opacity-50 transition-colors"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Gerando...' : 'Atualizar'}
        </button>
      </div>

      {loading ? (
        <div className="space-y-2">
          <div className="h-3 bg-blue-200 dark:bg-blue-800 rounded animate-pulse w-full" />
          <div className="h-3 bg-blue-200 dark:bg-blue-800 rounded animate-pulse w-4/5" />
          <div className="h-3 bg-blue-200 dark:bg-blue-800 rounded animate-pulse w-3/5" />
        </div>
      ) : (
        <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
          {summary || 'Clique em Atualizar para gerar o resumo.'}
        </p>
      )}
    </div>
  );
}