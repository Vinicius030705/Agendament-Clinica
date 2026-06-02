import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios';
import { User } from '../types';
import { Layout } from '../components/Layout';

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [tab, setTab] = useState<'pending' | 'approved'>('pending');

  const load = () => api.get(`/users?status=${tab}`).then((r) => setUsers(r.data));
  useEffect(() => { load(); }, [tab]);

  const approve = async (id: string) => {
    try { await api.patch(`/users/${id}/approve`); toast.success('Usuário aprovado!'); load(); }
    catch { toast.error('Erro ao aprovar'); }
  };

  const reject = async (id: string) => {
    if (!confirm('Rejeitar e remover este usuário?')) return;
    try { await api.patch(`/users/${id}/reject`); toast.success('Usuário rejeitado'); load(); }
    catch { toast.error('Erro ao rejeitar'); }
  };

  const remove = async (id: string) => {
    if (!confirm('Remover este usuário?')) return;
    try { await api.delete(`/users/${id}`); toast.success('Usuário removido'); load(); }
    catch { toast.error('Erro ao remover'); }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gerenciar Usuários</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Aprove ou rejeite cadastros</p>
      </div>

      <div className="flex gap-2 mb-6">
        {(['pending', 'approved'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === t ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
            {t === 'pending' ? 'Pendentes' : 'Aprovados'}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        {users.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm p-8 text-center">Nenhum usuário {tab === 'pending' ? 'pendente' : 'aprovado'}.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Nome</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Email</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Telefone</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Cadastro</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{u.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{u.email}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{u.phone}</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{u.createdAt ? format(new Date(u.createdAt), 'dd/MM/yyyy', { locale: ptBR }) : '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2 justify-end">
                      {tab === 'pending' ? (
                        <>
                          <button onClick={() => approve(u.id)} className="flex items-center gap-1 px-3 py-1.5 bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 rounded-lg text-xs font-medium hover:bg-green-100 dark:hover:bg-green-900 transition-colors">
                            <CheckCircle size={14} /> Aprovar
                          </button>
                          <button onClick={() => reject(u.id)} className="flex items-center gap-1 px-3 py-1.5 bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 rounded-lg text-xs font-medium hover:bg-red-100 dark:hover:bg-red-900 transition-colors">
                            <XCircle size={14} /> Rejeitar
                          </button>
                        </>
                      ) : (
                        <button onClick={() => remove(u.id)} className="flex items-center gap-1 px-3 py-1.5 bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 rounded-lg text-xs font-medium hover:bg-red-100 dark:hover:bg-red-900 transition-colors">
                          <XCircle size={14} /> Remover
                        </button>
                      )}
                    </div>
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