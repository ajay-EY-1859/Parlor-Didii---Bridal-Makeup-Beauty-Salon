import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { CalendarDays, Clock, CheckCircle } from 'lucide-react';

export default function EmployeeOverview() {
  const { user, api } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/employee/bookings').then(({ data }) => data.success && setBookings(data.bookings)).catch(console.error);
  }, [api]);

  const today = new Date().toISOString().split('T')[0];
  const todayBookings = bookings.filter((b) => b.date === today && !['cancelled', 'completed'].includes(b.status));
  const pending = bookings.filter((b) => ['confirmed', 'in-progress'].includes(b.status)).length;
  const done = bookings.filter((b) => b.status === 'completed').length;

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-1">Hello, {user?.name}! 💅</h1>
      <p className="font-body text-sm text-medium-text mb-8">Here's your work overview.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-medium-text">Today</p><p className="font-heading text-2xl font-bold text-dark-text mt-1">{todayBookings.length}</p></div>
            <div className="w-12 h-12 bg-deep-pink rounded-xl flex items-center justify-center"><CalendarDays size={22} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-medium-text">Active</p><p className="font-heading text-2xl font-bold text-dark-text mt-1">{pending}</p></div>
            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center"><Clock size={22} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-medium-text">Completed</p><p className="font-heading text-2xl font-bold text-dark-text mt-1">{done}</p></div>
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center"><CheckCircle size={22} className="text-white" /></div>
          </div>
        </div>
      </div>

      {todayBookings.length > 0 && (
        <div className="bg-white rounded-card shadow-card p-6">
          <h2 className="font-heading text-lg font-semibold text-dark-text mb-4">Today's Appointments</h2>
          {todayBookings.map((b) => (
            <div key={b._id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div>
                <p className="font-body text-sm font-medium">{b.service}</p>
                <p className="font-body text-xs text-medium-text">🕐 {b.time} — 👤 {b.customer?.name}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${b.status === 'in-progress' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>{b.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
