import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

const LoginPage: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      // Simulate login (in real app, call API)
      if (form.email && form.password) {
        login(
          { id: '1', name: form.email.split('@')[0], email: form.email },
          'mock-jwt-token'
        );
        toast.success('Welcome back!');
        navigate('/account');
      }
    } else if (mode === 'register') {
      if (form.name && form.email && form.password) {
        login(
          { id: '1', name: form.name, email: form.email },
          'mock-jwt-token'
        );
        toast.success('Account created!');
        navigate('/account');
      }
    } else {
      toast.success('Reset link sent to your email');
      setMode('login');
    }
  };

  return (
    <div className="min-h-screen bg-off-white flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="text-4xl font-bold tracking-[0.15em] font-display">MFF</div>
          <div className="text-[9px] tracking-[0.4em] text-mid-grey uppercase mt-1">Madras Fashion Factory</div>
        </div>

        <div className="bg-white p-8 md:p-10">
          {/* Tabs */}
          {mode !== 'forgot' && (
            <div className="flex border-b border-light-grey mb-8">
              {(['login', 'register'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setMode(tab)}
                  className={`flex-1 pb-3 text-xs tracking-widest uppercase font-semibold transition-colors duration-200 ${
                    mode === tab ? 'border-b-2 border-black text-black' : 'text-mid-grey'
                  }`}
                >
                  {tab === 'login' ? 'Sign In' : 'Register'}
                </button>
              ))}
            </div>
          )}

          {mode === 'forgot' && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-1">Forgot Password?</h2>
              <p className="text-sm text-mid-grey">Enter your email to receive a reset link.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-mid-grey" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                  className="input-field pl-11"
                />
              </div>
            )}

            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-mid-grey" />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
                className="input-field pl-11"
              />
            </div>

            {mode !== 'forgot' && (
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-mid-grey" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  className="input-field pl-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-mid-grey hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-xs text-mid-grey hover:text-black transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button type="submit" className="btn-primary w-full text-center mt-6">
              {mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create Account' : 'Send Reset Link'}
            </button>

            {mode === 'forgot' && (
              <button
                type="button"
                onClick={() => setMode('login')}
                className="w-full text-center text-xs text-mid-grey hover:text-black transition-colors mt-2"
              >
                Back to Sign In
              </button>
            )}
          </form>

          {mode === 'login' && (
            <p className="text-center text-xs text-mid-grey mt-6">
              New to MFF?{' '}
              <button onClick={() => setMode('register')} className="text-black font-semibold underline underline-offset-2">
                Create Account
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
