
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  AlertCircle,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/authContext';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigation = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Incidents', path: '/incidents', icon: AlertCircle },
  ];

  return (
    <div className="flex min-h-screen bg-[#101B2C] text-[#E8EDF2]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-[#263D55] bg-[#142238] lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-[#263D55] px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#263D55]">
            <ShieldCheck size={21} className="text-[#65B6C8]" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            CloudOps Desk
          </span>
        </div>

        <div className="px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#8295AA]">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition ${
                      isActive
                        ? 'bg-[#263D55] font-medium text-white'
                        : 'text-[#A7B5C5] hover:bg-[#1B2B40] hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-[#263D55] p-4">
          <div className="flex items-center gap-3 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#263D55] text-sm font-semibold text-[#65B6C8]">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#E8EDF2]">
                {user?.name}
              </p>
              <p className="truncate text-xs text-[#8295AA]">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-[#A7B5C5] transition hover:bg-[#1B2B40] hover:text-white"
          >
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[#263D55] bg-[#142238] px-4 sm:px-6">
          <div>
            <p className="text-sm font-medium text-[#E8EDF2]">
              Operations workspace
            </p>
            <p className="text-xs text-[#8295AA]">
              Cloud incident management
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#A7B5C5]">
            <div className="h-2 w-2 rounded-full bg-[#65B6C8]" />
            Workspace active
          </div>
        </header>

        {/* Mobile and Tablet Bottom Navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[#263D55] bg-[#142238] lg:hidden">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                className={({ isActive }) =>
                  `flex min-h-16 flex-1 flex-col items-center justify-center gap-1 text-xs transition ${
                    isActive
                      ? 'text-[#65B6C8]'
                      : 'text-[#8295AA] hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}

          <button
            onClick={handleLogout}
            className="flex min-h-16 flex-1 flex-col items-center justify-center gap-1 text-xs text-[#8295AA] transition hover:text-white"
          >
            <LogOut size={20} />
            Sign out
          </button>
        </nav>

        <main className="flex-1 p-4 pb-24 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
