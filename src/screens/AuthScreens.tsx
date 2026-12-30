import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { FinovaLogo } from '../components/FinovaLogo';
import type { ScreenId, UserProfile } from '../types';

interface WelcomeProps {
  onNavigate: (screen: ScreenId) => void;
  onDemoLogin: () => void;
}

export const WelcomeScreen: React.FC<WelcomeProps> = ({ onNavigate, onDemoLogin }) => (
  <div className="flex flex-col h-full bg-white">
    <div className="flex items-center justify-between px-6 pt-6 pb-3">
      <FinovaLogo size="md" />
      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
        Demo Concept
      </span>
    </div>

    <div className="flex-1 flex flex-col justify-between px-6 pb-7 overflow-y-auto no-scrollbar">
      {/* Hero Card Stack Illustration */}
      <div className="relative my-5">
        <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-emerald-100/70 via-transparent to-navy-100/60 blur-xl" />
        <motion.div
          initial={{ opacity: 0, y: 14, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.5 }}
          className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white rounded-3xl p-5 shadow-card overflow-hidden"
        >
          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-emerald-400/20 blur-2xl" />
          <div className="flex items-center justify-between mb-6 relative">
            <span className="text-xs font-medium text-navy-200 tracking-wider uppercase">
              Finova Emerald
            </span>
            <CreditCard className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-xs text-navy-200 mb-1">Total Balance</p>
          <p className="text-3xl font-extrabold tracking-tight tabular-nums mb-5">
            ₹4,92,160<span className="text-emerald-400 text-xl">.45</span>
          </p>
          <div className="flex items-center justify-between text-xs text-navy-200">
            <span className="tracking-widest">•••• 4829</span>
            <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> +12.4% savings
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45 }}
          className="relative -mt-4 ml-6 bg-white rounded-2xl p-3.5 shadow-card border border-slate-100 flex items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-navy-900">Instant Transfer</p>
              <p className="text-[11px] text-slate-500">Zero fee simulation</p>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-600 tabular-nums">₹4,500</span>
        </motion.div>
      </div>

      {/* Headline & CTAs */}
      <div>
        <h1 className="text-[28px] leading-[1.15] font-extrabold text-navy-900 tracking-tight mb-3">
          Modern banking, <span className="text-emerald-600">calmly designed.</span>
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed mb-6">
          Track spending, manage virtual cards, and simulate instant money transfers in a focused mobile banking experience.
        </p>

        <div className="space-y-3">
          <button
            onClick={() => onNavigate('register')}
            className="w-full py-3.5 px-5 rounded-2xl bg-navy-900 hover:bg-navy-800 active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-soft transition"
          >
            Get Started Free <ArrowRight className="w-4 h-4" />
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => onNavigate('login')}
              className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-navy-900 font-semibold text-sm transition"
            >
              Sign In
            </button>
            <button
              onClick={onDemoLogin}
              className="py-3 px-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold text-sm transition"
            >
              Try Demo
            </button>
          </div>
        </div>

        <p className="mt-5 text-[11px] text-center text-slate-400 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          Simulated banking UI • No real accounts or payments
        </p>
      </div>
    </div>
  </div>
);

interface LoginProps {
  onNavigate: (screen: ScreenId) => void;
  onSuccess: () => void;
}

export const LoginScreen: React.FC<LoginProps> = ({ onNavigate, onSuccess }) => {
  const [email, setEmail] = useState('aarav.mehta@finova.demo');
  const [password, setPassword] = useState('finova2026');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    onSuccess();
  };

  return (
    <div className="flex flex-col h-full bg-white px-6 pt-5 pb-7 overflow-y-auto no-scrollbar">
      <button
        onClick={() => onNavigate('welcome')}
        aria-label="Back to welcome"
        className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-navy-900 mb-6 transition"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <FinovaLogo size="sm" />
      <h1 className="text-2xl font-extrabold text-navy-900 mt-5 mb-1.5">Welcome back</h1>
      <p className="text-sm text-slate-500 mb-6">
        Sign in to access your Finova demo wallet and transfer dashboard.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
        <div>
          <label className="block text-xs font-semibold text-navy-800 mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-navy-800">Password</label>
            <button
              type="button"
              onClick={() => {
                setEmail('aarav.mehta@finova.demo');
                setPassword('finova2026');
                setError('');
              }}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              Fill Demo
            </button>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-700"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3.5 py-2.5 font-medium">
            {error}
          </div>
        )}

        <div className="pt-2 space-y-3 mt-auto">
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm shadow-soft transition"
          >
            Sign In to Finova
          </button>
          <button
            type="button"
            onClick={onSuccess}
            className="w-full py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold text-sm transition"
          >
            Instant Demo Login
          </button>
          <p className="text-center text-xs text-slate-500 pt-1">
            New here?{' '}
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="text-emerald-600 font-bold hover:underline"
            >
              Create Account
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

interface RegisterProps {
  onNavigate: (screen: ScreenId) => void;
  onRegister: (profile: Partial<UserProfile>) => void;
}

export const RegisterScreen: React.FC<RegisterProps> = ({ onNavigate, onRegister }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Create a password with at least 6 characters.');
      return;
    }
    if (!accepted) {
      setError('Please acknowledge this is a simulated demo application.');
      return;
    }
    setError('');
    onRegister({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || '+91 90000 00000',
    });
  };

  return (
    <div className="flex flex-col h-full bg-white px-6 pt-5 pb-7 overflow-y-auto no-scrollbar">
      <button
        onClick={() => onNavigate('welcome')}
        aria-label="Back to welcome"
        className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-navy-900 mb-5 transition"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <h1 className="text-2xl font-extrabold text-navy-900 mb-1">Create your account</h1>
      <p className="text-sm text-slate-500 mb-5">
        Start exploring Finova with a pre-funded demo balance.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3.5 flex-1 flex flex-col">
        <div>
          <label className="block text-xs font-semibold text-navy-800 mb-1">Full Name</label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Rohan Kulkarni"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-navy-800 mb-1">Email</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-navy-800 mb-1">Mobile (optional)</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-navy-800 mb-1">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-xs text-slate-600 pt-1 cursor-pointer">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <span>I understand Finova is a simulated UI/UX banking demo with sample data only.</span>
        </label>

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3.5 py-2 font-medium">
            {error}
          </div>
        )}

        <div className="pt-2 mt-auto space-y-2.5">
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-soft transition"
          >
            Create Demo Account
          </button>
          <p className="text-center text-xs text-slate-500">
            Already registered?{' '}
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="text-navy-900 font-bold hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};
