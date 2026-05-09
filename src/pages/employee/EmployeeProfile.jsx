import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EmployeeProfile() {
  const { user, api } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', specialization: user?.specialization || '' });
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/employee/profile', form);
      if (data.success) toast.success('Profile updated');
    } catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-6">My Profile</h1>
      <div className="max-w-lg bg-white rounded-card shadow-card p-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-deep-pink to-gold flex items-center justify-center text-white text-2xl font-bold">{user?.name?.[0]}</div>
          <div>
            <p className="font-heading text-xl font-bold text-dark-text">{user?.name}</p>
            <p className="font-body text-sm text-medium-text">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 bg-light-pink text-deep-pink rounded-full text-xs font-medium">Employee</span>
          </div>
        </div>

        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block font-body text-sm font-medium text-dark-text mb-1">Name</label>
            <input type="text" value={form.name} onChange={set('name')} className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
          </div>
          <div>
            <label className="block font-body text-sm font-medium text-dark-text mb-1">Email</label>
            <input type="email" value={user?.email} disabled className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm bg-gray-50 text-medium-text" />
          </div>
          <div>
            <label className="block font-body text-sm font-medium text-dark-text mb-1">Phone</label>
            <input type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 ..." className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
          </div>
          <div>
            <label className="block font-body text-sm font-medium text-dark-text mb-1">Specialization</label>
            <input type="text" value={form.specialization} onChange={set('specialization')} placeholder="e.g. Bridal Makeup, Hair Styling" className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
          </div>
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 bg-deep-pink text-white rounded-btn font-body text-sm font-semibold shadow-btn hover:bg-deep-pink-hover transition-all disabled:opacity-60">
            <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
