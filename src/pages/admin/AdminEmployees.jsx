import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserPlus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminEmployees() {
  const { api } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', specialization: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    api.get('/admin/users?role=employee').then(({ data }) => data.success && setEmployees(data.users)).catch(console.error);
  }, [api]);

  const create = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/admin/employees', form);
      if (data.success) {
        setEmployees([data.user, ...employees]);
        setForm({ name: '', email: '', password: '', phone: '', specialization: '' });
        setShowForm(false);
        toast.success('Employee created');
      }
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const remove = async (id) => {
    if (!confirm('Delete this employee?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      setEmployees(employees.filter((e) => e._id !== id));
      toast.success('Deleted');
    } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-dark-text">Employees</h1>
          <p className="font-body text-sm text-medium-text mt-1">Manage your team members.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 bg-deep-pink text-white rounded-btn font-body text-sm font-semibold shadow-btn hover:bg-deep-pink-hover transition-all">
          <UserPlus size={16} /> Add Employee
        </button>
      </div>

      {showForm && (
        <form onSubmit={create} className="bg-white rounded-card shadow-card p-6 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { k: 'name', l: 'Name', t: 'text', p: 'Full name', r: true },
            { k: 'email', l: 'Email', t: 'email', p: 'employee@email.com', r: true },
            { k: 'password', l: 'Password', t: 'password', p: 'Min 6 chars', r: true },
            { k: 'phone', l: 'Phone', t: 'tel', p: '+91 ...', r: false },
            { k: 'specialization', l: 'Specialization', t: 'text', p: 'e.g. Bridal Makeup', r: false },
          ].map((f) => (
            <div key={f.k}>
              <label className="block font-body text-sm font-medium text-dark-text mb-1">{f.l}</label>
              <input type={f.t} value={form[f.k]} onChange={set(f.k)} required={f.r} placeholder={f.p}
                className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
            </div>
          ))}
          <div className="sm:col-span-2 flex gap-3">
            <button type="submit" className="px-6 py-2.5 bg-deep-pink text-white rounded-btn font-body text-sm font-semibold shadow-btn hover:bg-deep-pink-hover transition-all">Create</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 bg-gray-100 text-dark-text rounded-btn font-body text-sm hover:bg-gray-200 transition-all">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((emp) => (
          <div key={emp._id} className="bg-white rounded-card shadow-card p-5 hover:shadow-card-hover transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-deep-pink to-gold flex items-center justify-center text-white font-bold">
                  {emp.name[0]}
                </div>
                <div>
                  <p className="font-body text-sm font-semibold text-dark-text">{emp.name}</p>
                  <p className="font-body text-xs text-medium-text">{emp.email}</p>
                </div>
              </div>
              <button onClick={() => remove(emp._id)} className="p-1.5 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                <Trash2 size={16} />
              </button>
            </div>
            {emp.specialization && (
              <span className="inline-block mt-3 px-3 py-1 bg-light-pink text-deep-pink rounded-full text-xs font-medium">{emp.specialization}</span>
            )}
            {emp.phone && <p className="font-body text-xs text-medium-text mt-2">📞 {emp.phone}</p>}
          </div>
        ))}
        {employees.length === 0 && <p className="font-body text-sm text-medium-text col-span-full text-center py-8">No employees yet.</p>}
      </div>
    </div>
  );
}
