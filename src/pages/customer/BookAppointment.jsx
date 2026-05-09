import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CalendarDays, Clock, FileText, IndianRupee } from 'lucide-react';
import services from '../../data/services';
import toast from 'react-hot-toast';

export default function BookAppointment() {
  const { api } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ service: '', date: '', time: '', notes: '', amount: 0 });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => {
    const val = e.target.value;
    const updates = { [k]: val };
    if (k === 'service') {
      const svc = services.find((s) => s.name === val);
      if (svc) updates.amount = svc.priceMin;
    }
    setForm({ ...form, ...updates });
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/customer/bookings', form);
      if (data.success) {
        toast.success('Appointment booked!');
        navigate('/customer/bookings');
      }
    } catch (err) { toast.error(err.response?.data?.message || 'Booking failed'); }
    finally { setLoading(false); }
  };

  // Min date = tomorrow
  const minDate = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-2">Book Appointment</h1>
      <p className="font-body text-sm text-medium-text mb-6">Choose a service, pick your date, and we'll take care of the rest!</p>

      <form onSubmit={submit} className="max-w-2xl bg-white rounded-card shadow-card p-6 space-y-5">
        <div>
          <label className="flex items-center gap-2 font-body text-sm font-medium text-dark-text mb-1.5">
            <CalendarDays size={16} className="text-deep-pink" /> Service
          </label>
          <select value={form.service} onChange={set('service')} required
            className="w-full px-3 py-3 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink bg-white">
            <option value="">Select a service...</option>
            {services.map((s) => (
              <option key={s.id} value={s.name}>{s.name} (₹{s.priceMin.toLocaleString('en-IN')} — ₹{s.priceMax.toLocaleString('en-IN')})</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 font-body text-sm font-medium text-dark-text mb-1.5">
              <CalendarDays size={16} className="text-deep-pink" /> Date
            </label>
            <input type="date" value={form.date} onChange={set('date')} min={minDate} required
              className="w-full px-3 py-3 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
          </div>
          <div>
            <label className="flex items-center gap-2 font-body text-sm font-medium text-dark-text mb-1.5">
              <Clock size={16} className="text-deep-pink" /> Time
            </label>
            <select value={form.time} onChange={set('time')} required
              className="w-full px-3 py-3 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink bg-white">
              <option value="">Select time...</option>
              {['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 font-body text-sm font-medium text-dark-text mb-1.5">
            <IndianRupee size={16} className="text-deep-pink" /> Expected Amount (₹)
          </label>
          <input type="number" value={form.amount} onChange={set('amount')}
            className="w-full px-3 py-3 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
        </div>

        <div>
          <label className="flex items-center gap-2 font-body text-sm font-medium text-dark-text mb-1.5">
            <FileText size={16} className="text-deep-pink" /> Notes (optional)
          </label>
          <textarea value={form.notes} onChange={set('notes')} rows={3} placeholder="Any special requests..."
            className="w-full px-3 py-3 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink resize-none" />
        </div>

        <button type="submit" disabled={loading}
          className="w-full py-3 bg-deep-pink text-white font-body font-semibold rounded-btn shadow-btn hover:bg-deep-pink-hover transition-all disabled:opacity-60">
          {loading ? 'Booking...' : 'Book Appointment ✨'}
        </button>
      </form>
    </div>
  );
}
