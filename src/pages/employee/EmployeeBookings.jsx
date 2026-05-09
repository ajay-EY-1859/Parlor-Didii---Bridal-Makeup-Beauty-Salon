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

export default function EmployeeBookings() {
  const { api } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/employee/bookings').then(({ data }) => data.success && setBookings(data.bookings)).catch(console.error);
  }, [api]);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.put(`/employee/bookings/${id}`, { status });
      if (data.success) {
        setBookings(bookings.map((b) => (b._id === id ? { ...b, status } : b)));
        toast.success(`Marked as ${status}`);
      }
    } catch { toast.error('Update failed'); }
  };

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-2">Assigned Bookings</h1>
      <p className="font-body text-sm text-medium-text mb-6">All appointments assigned to you.</p>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-card shadow-card p-12 text-center">
          <p className="font-body text-medium-text">No bookings assigned yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="bg-white rounded-card shadow-card p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-body text-base font-semibold text-dark-text">{b.service}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[b.status]}`}>{b.status}</span>
                  </div>
                  <p className="font-body text-sm text-medium-text">📅 {b.date} at {b.time}</p>
                  <p className="font-body text-sm text-medium-text">👤 {b.customer?.name} — 📞 {b.customer?.phone || 'N/A'}</p>
                </div>
                <div className="flex gap-2">
                  {b.status === 'confirmed' && (
                    <button onClick={() => updateStatus(b._id, 'in-progress')} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-btn font-body text-xs font-medium hover:bg-purple-200 transition-all">Start</button>
                  )}
                  {['confirmed', 'in-progress'].includes(b.status) && (
                    <button onClick={() => updateStatus(b._id, 'completed')} className="px-4 py-2 bg-green-100 text-green-700 rounded-btn font-body text-xs font-medium hover:bg-green-200 transition-all">Complete</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
