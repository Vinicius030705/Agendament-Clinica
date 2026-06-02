import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { Calendar, LayoutDashboard, Users, Plus, LogOut, Stethoscope, Sun, Moon, Bell } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../lib/axios';

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuthStore();
  const { dark, toggle } = useThemeStore();
  const navigate = useNavigate();
  const [pendingUsers, setPendingUsers] = useState(0);
  const [todayAppointments, setTodayAppointments] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    // Buscar usuários pendentes (só admin)
    if (user?.role === 'admin') {
      api.get('/users?status=pending').then((r) => setPendingUsers(r.data.length)).catch(() => {});
    }
    // Buscar agendamentos de hoje
    api.get('/appointments').then((r) => {
      const hoje = new Date();
      const count = r.data.filter((a: any) => {
        const d = new Date(a.dateTime);
        return d.getDate() === hoje.getDate() &&
          d.getMonth() === hoje.getMonth() &&
          d.getFullYear() === hoje.getFullYear() &&
          a.status === 'agendado';
      }).length;
      setTodayAppointments(count);
    }).catch(() => {});
  }, [user]);

  const totalNotifications = pendingUsers + todayAppointments;

  const handleLogout = () => { logout(); navigate('/login'); };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
    }`;

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Stethoscope className="text-blue-600" size={24} />
              <span className="font-bold text-gray-900 dark:text-white">Clínica</span>
            </div>
            <div className="flex items-center gap-1">
              {/* Notificações */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
                  title="Notificações"
                >
                  <Bell size={16} />
                  {totalNotifications > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {totalNotifications}
                    </span>
                  )}
                </button>

                {/* Dropdown de notificações */}
                {showNotifications && (
                  <div className="absolute top-9 left-0 w-72 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50 overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">Notificações</p>
                    </div>
                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                      {todayAppointments > 0 && (
                        <button
                          onClick={() => { navigate('/appointments'); setShowNotifications(false); }}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center flex-shrink-0">
                              <Calendar size={14} className="text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {todayAppointments} agendamento{todayAppointments > 1 ? 's' : ''} hoje
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Clique para ver</p>
                            </div>
                          </div>
                        </button>
                      )}
                      {user?.role === 'admin' && pendingUsers > 0 && (
                        <button
                          onClick={() => { navigate('/admin/users'); setShowNotifications(false); }}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-950 rounded-full flex items-center justify-center flex-shrink-0">
                              <Users size={14} className="text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {pendingUsers} usuário{pendingUsers > 1 ? 's' : ''} pendente{pendingUsers > 1 ? 's' : ''}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Aguardando aprovação</p>
                            </div>
                          </div>
                        </button>
                      )}
                      {totalNotifications === 0 && (
                        <div className="px-4 py-6 text-center">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Nenhuma notificação</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Modo escuro */}
              <button
                onClick={toggle}
                className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                title={dark ? 'Modo claro' : 'Modo escuro'}
              >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{user?.name}</p>
          <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${user?.role === 'admin' ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300' : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'}`}>
            {user?.role === 'admin' ? 'Administrador' : 'Funcionário'}
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <NavLink to="/dashboard" className={navClass}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink to="/appointments" className={navClass}>
            <Calendar size={18} /> Agendamentos
          </NavLink>
          <NavLink to="/appointments/new" className={navClass}>
            <Plus size={18} /> Novo Agendamento
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin/users" className={navClass}>
              <Users size={18} /> Gerenciar Usuários
            </NavLink>
          )}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 w-full transition-colors">
            <LogOut size={18} /> Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto" onClick={() => setShowNotifications(false)}>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
