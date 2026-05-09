import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { CalendarDays, Users, UserCog, IndianRupee, Clock, CheckCircle } from 'lucide-react';

export default function AdminOverview() {
  const { api } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then(({ data }) => data.success && setStats(data.stats)).catch(console.error);
  }, [api]);

  const cards = stats ? [
    { label: 'Total Bookings', value: stats.totalBookings, icon: CalendarDays, color: 'bg-blue-500' },
    { label: 'Pending', value: stats.pendingBookings, icon: Clock, color: 'bg-amber-500' },
    { label: 'Completed', value: stats.completedBookings, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Revenue', value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`, icon: IndianRupee, color: 'bg-deep-pink' },
    { label: 'Customers', value: stats.totalCustomers, icon: Users, color: 'bg-purple-500' },
    { label: 'Employees', value: stats.totalEmployees, icon: UserCog, color: 'bg-gold' },
  ] : [];

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-6">Dashboard Overview</h1>

      {!stats ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="h-28 bg-white rounded-card animate-pulse" />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="bg-white rounded-card p-5 shadow-card hover:shadow-card-hover transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-body text-sm text-medium-text">{c.label}</p>
                      <p className="font-heading text-2xl font-bold text-dark-text mt-1">{c.value}</p>
                    </div>
                    <div className={`w-12 h-12 ${c.color} rounded-xl flex items-center justify-center`}>
                      <Icon size={22} className="text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-card shadow-card p-6">
            <h2 className="font-heading text-lg font-semibold text-dark-text mb-4">Recent Bookings</h2>
            {stats.recentBookings.length === 0 ? (
              <p className="font-body text-sm text-medium-text">No bookings yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full font-body text-sm">
                  <thead><tr className="text-left text-medium-text border-b">
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Service</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Date</th>
                  </tr></thead>
                  <tbody>
                    {stats.recentBookings.map((b) => (
                      <tr key={b._id} className="border-b border-gray-50">
                        <td className="py-3">{b.customer?.name || 'N/A'}</td>
                        <td className="py-3">{b.service}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            b.status === 'completed' ? 'bg-green-100 text-green-700' :
                            b.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                            b.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                            b.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>{b.status}</span>
                        </td>
                        <td className="py-3 text-medium-text">{b.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
