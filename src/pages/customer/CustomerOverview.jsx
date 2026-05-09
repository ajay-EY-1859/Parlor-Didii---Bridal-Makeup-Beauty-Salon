import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CalendarPlus, Clock, CheckCircle } from 'lucide-react';

export default function CustomerOverview() {
  const { user, api } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/customer/bookings').then(({ data }) => data.success && setBookings(data.bookings)).catch(console.error);
  }, [api]);

  const upcoming = bookings.filter((b) => ['pending', 'confirmed'].includes(b.status));
  const completed = bookings.filter((b) => b.status === 'completed').length;

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-1">Welcome, {user?.name}! 👋</h1>
      <p className="font-body text-sm text-medium-text mb-8">Here's your beauty journey at a glance.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-medium-text">Total Bookings</p><p className="font-heading text-2xl font-bold text-dark-text mt-1">{bookings.length}</p></div>
            <div className="w-12 h-12 bg-deep-pink rounded-xl flex items-center justify-center"><CalendarPlus size={22} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-medium-text">Upcoming</p><p className="font-heading text-2xl font-bold text-dark-text mt-1">{upcoming.length}</p></div>
            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center"><Clock size={22} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-medium-text">Completed</p><p className="font-heading text-2xl font-bold text-dark-text mt-1">{completed}</p></div>
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center"><CheckCircle size={22} className="text-white" /></div>
          </div>
        </div>
      </div>

      <Link to="/customer/book" className="inline-flex items-center gap-2 px-6 py-3 bg-deep-pink text-white rounded-btn font-body font-semibold shadow-btn hover:bg-deep-pink-hover transition-all hover:scale-105">
        <CalendarPlus size={18} /> Book New Appointment
      </Link>

      {upcoming.length > 0 && (
        <div className="mt-8 bg-white rounded-card shadow-card p-6">
          <h2 className="font-heading text-lg font-semibold text-dark-text mb-4">Upcoming Appointments</h2>
          {upcoming.map((b) => (
            <div key={b._id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div>
                <p className="font-body text-sm font-medium">{b.service}</p>
                <p className="font-body text-xs text-medium-text">{b.date} at {b.time}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${b.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{b.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
