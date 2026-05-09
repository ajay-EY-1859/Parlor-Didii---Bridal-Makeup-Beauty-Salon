import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, CalendarDays, Share2, Settings, Users, UserCog, LogOut, ChevronLeft } from 'lucide-react';

const links = [
  { to: '/admin', icon: LayoutDashboard, label: 'Overview', end: true },
  { to: '/admin/bookings', icon: CalendarDays, label: 'Bookings' },
  { to: '/admin/social-links', icon: Share2, label: 'Social Links' },
  { to: '/admin/site-settings', icon: Settings, label: 'Site Settings' },
  { to: '/admin/employees', icon: UserCog, label: 'Employees' },
  { to: '/admin/customers', icon: Users, label: 'Customers' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-text text-white flex flex-col fixed h-full z-30">
        <div className="p-6 border-b border-white/10">
          <span className="text-xl font-heading font-bold text-gradient-pink">Parlor Didii</span>
          <p className="font-body text-xs text-white/40 mt-1">Admin Dashboard</p>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {links.map((l) => {
            const Icon = l.icon;
            return (
              <NavLink key={l.to} to={l.to} end={l.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm transition-all duration-200 ${
                    isActive ? 'bg-deep-pink/20 text-deep-pink font-medium' : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`
                }>
                <Icon size={18} />
                {l.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-deep-pink/20 flex items-center justify-center text-deep-pink font-bold text-sm">
              {user?.name?.[0] || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="font-body text-xs text-white/40 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-white/50 hover:text-red-400 hover:bg-red-400/10 rounded-lg font-body text-sm transition-all">
            <LogOut size={16} /> Logout
          </button>
          <a href="/" className="w-full flex items-center gap-2 px-4 py-2 text-white/50 hover:text-white hover:bg-white/5 rounded-lg font-body text-sm transition-all mt-1">
            <ChevronLeft size={16} /> Back to Site
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
