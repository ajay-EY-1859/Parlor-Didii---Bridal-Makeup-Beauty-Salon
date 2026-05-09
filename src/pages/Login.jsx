import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(email, password);
      if (data.success) {
        toast.success(`Welcome back, ${data.user.name}!`);
        navigate(data.user.role === 'admin' ? '/admin' : data.user.role === 'employee' ? '/employee' : '/customer');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <span className="text-3xl font-heading font-bold text-gradient-pink">Parlor Didii</span>
          </Link>
          <p className="font-body text-medium-text mt-2">Welcome back! Sign in to continue.</p>
        </div>

        <div className="bg-white rounded-card shadow-card-hover p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block font-body text-sm font-medium text-dark-text mb-1.5">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-medium-text" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full pl-10 pr-4 py-3 rounded-btn border border-gold-light/50 font-body text-sm focus:outline-none focus:border-deep-pink focus:ring-2 focus:ring-deep-pink/20 transition-all"
                  placeholder="you@example.com" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block font-body text-sm font-medium text-dark-text mb-1.5">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-medium-text" />
                <input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required
                  className="w-full pl-10 pr-12 py-3 rounded-btn border border-gold-light/50 font-body text-sm focus:outline-none focus:border-deep-pink focus:ring-2 focus:ring-deep-pink/20 transition-all"
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-medium-text hover:text-dark-text">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-deep-pink text-white font-body font-semibold rounded-btn shadow-btn hover:bg-deep-pink-hover transition-all duration-300 disabled:opacity-60">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><LogIn size={18} /> Sign In</>}
            </button>
          </form>

          <p className="font-body text-sm text-center text-medium-text mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-deep-pink font-semibold hover:underline">Sign Up</Link>
          </p>
        </div>

        <p className="text-center font-body text-xs text-medium-text mt-6">
          <Link to="/" className="hover:text-deep-pink transition-colors">← Back to Home</Link>
        </p>
      </motion.div>
    </div>
  );
}
