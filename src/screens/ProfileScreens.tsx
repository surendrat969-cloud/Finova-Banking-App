import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronRight,
  Copy,
  Fingerprint,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import type { ScreenId, UserProfile } from '../types';

interface ProfileProps {
  user: UserProfile;
  txCount: number;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onNavigate: (screen: ScreenId) => void;
  onSignOut: () => void;
}

export const ProfileScreen: React.FC<ProfileProps> = ({
  user,
  txCount,
  onUpdateUser,
  onNavigate,
  onSignOut,
}) => {
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [location, setLocation] = useState(user.location);
  const [editError, setEditError] = useState('');
  const [savedToast, setSavedToast] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const initials = user.fullName
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const toggleEditing = () => {
    if (!editing) {
      setFullName(user.fullName);
      setPhone(user.phone);
      setLocation(user.location);
      setEditError('');
    }
    setEditing(!editing);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setEditError('Please enter at least 2 characters for your full name.');
      return;
    }
    setEditError('');
    onUpdateUser({ fullName: fullName.trim(), phone: phone.trim(), location: location.trim() });
    setEditing(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="px-5 pt-5 pb-24 space-y-5 overflow-y-auto no-scrollbar h-full bg-slate-50">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold text-navy-900">Profile</h1>
        <button
          onClick={toggleEditing}
          className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
        >
          {editing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Hero Profile Card */}
      <div className="bg-gradient-to-br from-navy-900 to-navy-700 rounded-3xl p-5 text-white shadow-card flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-navy-950 font-extrabold text-lg flex items-center justify-center shrink-0">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-base font-extrabold truncate">{user.fullName}</p>
          <p className="text-xs text-navy-200 truncate">{user.email}</p>
          <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200">
            <Sparkles className="w-3 h-3" /> {user.tier}
          </span>
        </div>
      </div>

      {savedToast && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs px-3.5 py-2 font-semibold flex items-center gap-1.5">
          <Check className="w-4 h-4" /> Profile updated in demo session.
        </div>
      )}

      {editing ? (
        <form onSubmit={handleSave} className="bg-white rounded-3xl p-4 border border-slate-200 space-y-3">
          <div>
            <label className="text-[11px] font-bold text-slate-500">Full Name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-500">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-500">Location</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
          {editError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3 py-2 font-medium">
              {editError}
            </div>
          )}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition"
          >
            Save Changes
          </button>
        </form>
      ) : (
        <div className="bg-white rounded-3xl p-4 border border-slate-200/80 divide-y divide-slate-100 text-xs">
          <div className="flex items-center gap-3 py-2.5">
            <Mail className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 flex-1">Email</span>
            <span className="font-semibold text-navy-900 truncate max-w-[180px]">{user.email}</span>
          </div>
          <div className="flex items-center gap-3 py-2.5">
            <Phone className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 flex-1">Phone</span>
            <span className="font-semibold text-navy-900">{user.phone}</span>
          </div>
          <div className="flex items-center gap-3 py-2.5">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 flex-1">Location</span>
            <span className="font-semibold text-navy-900">{user.location}</span>
          </div>
          <div className="flex items-center gap-3 py-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-slate-500 flex-1">Customer ID</span>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(user.customerId).catch(() => {});
                setCopiedId(true);
                setTimeout(() => setCopiedId(false), 1500);
              }}
              className="font-mono font-semibold text-navy-900 inline-flex items-center gap-1"
            >
              {user.customerId}
              {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80">
          <p className="text-[11px] text-slate-500">Transactions</p>
          <p className="text-xl font-extrabold text-navy-900 tabular-nums">{txCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80">
          <p className="text-[11px] text-slate-500">Member Since</p>
          <p className="text-sm font-extrabold text-navy-900 mt-1">{user.memberSince}</p>
        </div>
      </div>

      {/* Links */}
      <div className="bg-white rounded-3xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
        <button
          onClick={() => onNavigate('settings')}
          className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-navy-900 hover:bg-slate-50"
        >
          <span className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-emerald-600" /> Settings & Security
          </span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
        <button
          onClick={() => onNavigate('notifications')}
          className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-navy-900 hover:bg-slate-50"
        >
          <span className="flex items-center gap-2.5">
            <Bell className="w-4 h-4 text-navy-600" /> Notification Center
          </span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
        <button
          onClick={onSignOut}
          className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-rose-600 hover:bg-rose-50/50"
        >
          <span className="flex items-center gap-2.5">
            <LogOut className="w-4 h-4" /> Sign Out of Demo
          </span>
          <ChevronRight className="w-4 h-4 text-rose-300" />
        </button>
      </div>
    </div>
  );
};

interface SettingsProps {
  primaryCardFrozen: boolean;
  onTogglePrimaryFreeze: () => void;
  dailyLimit: number;
  onChangeDailyLimit: (limit: number) => void;
  onBack: () => void;
  onSignOut: () => void;
}

const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; label: string }> = ({
  checked,
  onChange,
  label,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={onChange}
    className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
      checked ? 'bg-emerald-500' : 'bg-slate-300'
    }`}
  >
    <span
      className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
        checked ? 'translate-x-5' : 'translate-x-0'
      }`}
    />
  </button>
);

export const SettingsScreen: React.FC<SettingsProps> = ({
  primaryCardFrozen,
  onTogglePrimaryFreeze,
  dailyLimit,
  onChangeDailyLimit,
  onBack,
  onSignOut,
}) => {
  const [biometrics, setBiometrics] = useState(true);
  const [twoFA, setTwoFA] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [emailSummary, setEmailSummary] = useState(false);
  const [pinSaved, setPinSaved] = useState(false);

  return (
    <div className="px-5 pt-5 pb-24 space-y-4 overflow-y-auto no-scrollbar h-full bg-slate-50">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          aria-label="Back"
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-navy-900"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-navy-900">Settings & Security</h1>
          <p className="text-[11px] text-slate-500">Local demo preferences</p>
        </div>
      </div>

      {/* Security Controls */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 space-y-3.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Security Controls
        </p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Fingerprint className="w-4 h-4 text-emerald-600" />
            <div>
              <p className="text-xs font-bold text-navy-900">Biometric Unlock</p>
              <p className="text-[10px] text-slate-500">Require Face ID / Fingerprint</p>
            </div>
          </div>
          <ToggleSwitch checked={biometrics} onChange={() => setBiometrics(!biometrics)} label="Toggle Biometric Unlock" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <div>
              <p className="text-xs font-bold text-navy-900">Two-Factor Auth (2FA)</p>
              <p className="text-[10px] text-slate-500">Verify transfers above ₹10,000</p>
            </div>
          </div>
          <ToggleSwitch checked={twoFA} onChange={() => setTwoFA(!twoFA)} label="Toggle 2FA" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Snowflake className="w-4 h-4 text-sky-600" />
            <div>
              <p className="text-xs font-bold text-navy-900">Freeze Primary Card</p>
              <p className="text-[10px] text-slate-500">Pause card spending immediately</p>
            </div>
          </div>
          <ToggleSwitch checked={primaryCardFrozen} onChange={onTogglePrimaryFreeze} label="Toggle Freeze Card" />
        </div>
      </div>

      {/* Daily Transfer Limit */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-navy-900">Daily Transfer Limit</p>
          <span className="text-xs font-extrabold text-emerald-600 tabular-nums">
            ₹{dailyLimit.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={10000}
          max={200000}
          step={5000}
          value={dailyLimit}
          onChange={(e) => onChangeDailyLimit(Number(e.target.value))}
          className="w-full accent-emerald-500"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>₹10k</span>
          <span>₹2L</span>
        </div>
      </div>

      {/* Alerts */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Notifications
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-navy-900">Instant Payment Alerts</span>
          <ToggleSwitch checked={pushAlerts} onChange={() => setPushAlerts(!pushAlerts)} label="Toggle Push Alerts" />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-navy-900">Monthly PDF Summary</span>
          <ToggleSwitch checked={emailSummary} onChange={() => setEmailSummary(!emailSummary)} label="Toggle Email Summary" />
        </div>
      </div>

      {/* Reset Demo PIN */}
      <button
        onClick={() => {
          setPinSaved(true);
          setTimeout(() => setPinSaved(false), 2000);
        }}
        className="w-full py-3 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition"
      >
        {pinSaved ? 'Demo Security PIN Rotated ✓' : 'Rotate Demo Security PIN'}
      </button>

      <button
        onClick={onSignOut}
        className="w-full py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
      >
        Exit to Welcome Screen
      </button>
    </div>
  );
};
