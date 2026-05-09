import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const statusColors = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  'in-progress': 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminBookings() {
  const { api } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/admin/bookings').then(({ data }) => data.success && setBookings(data.bookings)).catch(console.error);
    api.get('/admin/users?role=employee').then(({ data }) => data.success && setEmployees(data.users)).catch(console.error);
  }, [api]);

  const updateBooking = async (id, updates) => {
    try {
      const { data } = await api.put(`/admin/bookings/${id}`, updates);
      if (data.success) {
        setBookings(bookings.map((b) => (b._id === id ? data.booking : b)));
        toast.success('Booking updated');
      }
    } catch { toast.error('Update failed'); }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-2">Bookings</h1>
      <p className="font-body text-sm text-medium-text mb-6">Manage all customer appointments.</p>

      <div className="flex gap-2 mb-6 flex-wrap">
        {['all', 'pending', 'confirmed', 'in-progress', 'completed', 'cancelled'].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full font-body text-xs font-medium capitalize transition-all ${filter === s ? 'bg-deep-pink text-white' : 'bg-white text-medium-text border hover:bg-light-pink'}`}>
            {s} {s !== 'all' && `(${bookings.filter((b) => b.status === s).length})`}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-card shadow-card overflow-hidden">
        {filtered.length === 0 ? (
          <p className="font-body text-sm text-medium-text text-center py-12">No bookings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full font-body text-sm">
              <thead><tr className="text-left text-medium-text bg-gray-50 border-b">
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Service</th>
                <th className="p-4 font-medium">Date / Time</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Employee</th>
                <th className="p-4 font-medium">Amount</th>
              </tr></thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4">
                      <p className="font-medium">{b.customer?.name || 'N/A'}</p>
                      <p className="text-xs text-medium-text">{b.customer?.phone}</p>
                    </td>
                    <td className="p-4">{b.service}</td>
                    <td className="p-4">{b.date}<br /><span className="text-xs text-medium-text">{b.time}</span></td>
                    <td className="p-4">
                      <select value={b.status} onChange={(e) => updateBooking(b._id, { status: e.target.value })}
                        className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[b.status]} border-0 cursor-pointer`}>
                        {Object.keys(statusColors).map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="p-4">
                      <select value={b.assignedEmployee?._id || ''} onChange={(e) => updateBooking(b._id, { assignedEmployee: e.target.value || null })}
                        className="px-2 py-1 rounded border border-gray-200 text-xs bg-white">
                        <option value="">Unassigned</option>
                        {employees.map((emp) => <option key={emp._id} value={emp._id}>{emp.name}</option>)}
                      </select>
                    </td>
                    <td className="p-4 font-medium">₹{(b.amount || 0).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
