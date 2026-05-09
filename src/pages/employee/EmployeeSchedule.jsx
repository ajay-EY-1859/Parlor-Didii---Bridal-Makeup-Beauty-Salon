import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Calendar } from 'lucide-react';

export default function EmployeeSchedule() {
  const { api } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/employee/schedule').then(({ data }) => data.success && setBookings(data.bookings)).catch(console.error);
  }, [api]);

  // Group by date
  const grouped = bookings.reduce((acc, b) => {
    if (!acc[b.date]) acc[b.date] = [];
    acc[b.date].push(b);
    return acc;
  }, {});

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-2">Schedule</h1>
      <p className="font-body text-sm text-medium-text mb-6">Your upcoming confirmed appointments.</p>

      {Object.keys(grouped).length === 0 ? (
        <div className="bg-white rounded-card shadow-card p-12 text-center">
          <Calendar size={40} className="text-medium-text mx-auto mb-3" />
          <p className="font-body text-medium-text">No upcoming appointments.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([date, items]) => (
            <div key={date}>
              <h3 className="font-body text-sm font-semibold text-deep-pink mb-3 flex items-center gap-2">
                <Calendar size={14} />
                {new Date(date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </h3>
              <div className="space-y-2">
                {items.map((b) => (
                  <div key={b._id} className="bg-white rounded-lg shadow-sm p-4 flex items-center justify-between border-l-4 border-deep-pink">
                    <div>
                      <p className="font-body text-sm font-medium">{b.time} — {b.service}</p>
                      <p className="font-body text-xs text-medium-text">👤 {b.customer?.name} — 📞 {b.customer?.phone || 'N/A'}</p>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">{b.status}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
