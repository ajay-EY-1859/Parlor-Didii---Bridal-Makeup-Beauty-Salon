import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, Eye, EyeOff, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      const data = await register(form.name, form.email, form.password, form.phone);
      if (data.success) {
        toast.success('Account created! Welcome!');
        navigate('/customer');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'name', label: 'Full Name', type: 'text', icon: User, ph: 'Your name' },
    { key: 'email', label: 'Email', type: 'email', icon: Mail, ph: 'you@example.com' },
    { key: 'phone', label: 'Phone', type: 'tel', icon: Phone, ph: '+91 98765 43210' },
  ];

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <span className="text-3xl font-heading font-bold text-gradient-pink">Parlor Didii</span>
          </Link>
          <p className="font-body text-medium-text mt-2">Create an account to book appointments.</p>
        </div>

        <div className="bg-white rounded-card shadow-card-hover p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.key}>
                  <label className="block font-body text-sm font-medium text-dark-text mb-1.5">{f.label}</label>
                  <div className="relative">
                    <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-medium-text" />
                    <input type={f.type} value={form[f.key]} onChange={set(f.key)} required={f.key !== 'phone'}
                      className="w-full pl-10 pr-4 py-3 rounded-btn border border-gold-light/50 font-body text-sm focus:outline-none focus:border-deep-pink focus:ring-2 focus:ring-deep-pink/20 transition-all"
                      placeholder={f.ph} />
                  </div>
                </div>
              );
            })}

            <div>
              <label className="block font-body text-sm font-medium text-dark-text mb-1.5">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-medium-text" />
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} required minLength={6}
                  className="w-full pl-10 pr-12 py-3 rounded-btn border border-gold-light/50 font-body text-sm focus:outline-none focus:border-deep-pink focus:ring-2 focus:ring-deep-pink/20 transition-all"
                  placeholder="Min 6 characters" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-medium-text hover:text-dark-text">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-deep-pink text-white font-body font-semibold rounded-btn shadow-btn hover:bg-deep-pink-hover transition-all duration-300 disabled:opacity-60 mt-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><UserPlus size={18} /> Create Account</>}
            </button>
          </form>

          <p className="font-body text-sm text-center text-medium-text mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-deep-pink font-semibold hover:underline">Sign In</Link>
          </p>
        </div>

        <p className="text-center font-body text-xs text-medium-text mt-6">
          <Link to="/" className="hover:text-deep-pink transition-colors">← Back to Home</Link>
        </p>
      </motion.div>
    </div>
  );
}
