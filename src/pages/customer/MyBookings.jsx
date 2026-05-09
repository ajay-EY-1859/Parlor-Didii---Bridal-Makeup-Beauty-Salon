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

export default function MyBookings() {
  const { api } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/customer/bookings').then(({ data }) => data.success && setBookings(data.bookings)).catch(console.error);
  }, [api]);

  const cancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    try {
      const { data } = await api.put(`/customer/bookings/${id}/cancel`);
      if (data.success) {
        setBookings(bookings.map((b) => (b._id === id ? data.booking : b)));
        toast.success('Booking cancelled');
      }
    } catch (err) { toast.error(err.response?.data?.message || 'Cannot cancel'); }
  };

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-2">My Bookings</h1>
      <p className="font-body text-sm text-medium-text mb-6">Track all your appointments.</p>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-card shadow-card p-12 text-center">
          <p className="font-body text-medium-text">No bookings yet. Book your first appointment!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="bg-white rounded-card shadow-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-body text-base font-semibold text-dark-text">{b.service}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[b.status]}`}>{b.status}</span>
                </div>
                <p className="font-body text-sm text-medium-text">📅 {b.date} at {b.time}</p>
                {b.assignedEmployee && <p className="font-body text-xs text-medium-text mt-1">👩‍🎨 Stylist: {b.assignedEmployee.name}</p>}
                {b.notes && <p className="font-body text-xs text-light-text mt-1">📝 {b.notes}</p>}
              </div>
              <div className="flex items-center gap-3">
                {b.amount > 0 && <span className="font-heading text-lg font-bold text-gradient-gold">₹{b.amount.toLocaleString('en-IN')}</span>}
                {b.status === 'pending' && (
                  <button onClick={() => cancel(b._id)} className="px-4 py-2 border border-red-200 text-red-500 rounded-btn font-body text-sm hover:bg-red-50 transition-all">Cancel</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
