import React, { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  History,
  MapPin,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import { CategoryIcon } from '../components/CategoryIcon';
import {
  CASHFLOW_SERIES,
  SPENDING_BREAKDOWN,
  formatINR,
} from '../data/mockData';
import type {
  AccountCard,
  NotificationItem,
  ScreenId,
  Transaction,
  TransactionCategory,
  UserProfile,
} from '../types';

interface HomeProps {
  user: UserProfile;
  accounts: AccountCard[];
  transactions: Transaction[];
  unreadCount: number;
  hideBalance: boolean;
  onToggleHide: () => void;
  onNavigate: (screen: ScreenId) => void;
  onSelectTx: (tx: Transaction) => void;
}

export const HomeDashboard: React.FC<HomeProps> = ({
  user,
  accounts,
  transactions,
  unreadCount,
  hideBalance,
  onToggleHide,
  onNavigate,
  onSelectTx,
}) => {
  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);
  const monthlyIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpense = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning,' : hour < 17 ? 'Good afternoon,' : 'Good evening,';

  const cashflowData = useMemo(
    () =>
      CASHFLOW_SERIES.map((item) =>
        item.month === 'Dec'
          ? {
              month: 'Dec',
              income: Math.round(monthlyIncome),
              expense: Math.round(monthlyExpense),
            }
          : item
      ),
    [monthlyIncome, monthlyExpense]
  );

  const initials = user.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="px-5 pt-5 pb-24 space-y-5 overflow-y-auto no-scrollbar h-full bg-slate-50">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('profile')}
            className="w-10 h-10 rounded-full bg-navy-900 text-white font-bold text-sm flex items-center justify-center ring-2 ring-emerald-400/40"
          >
            {initials}
          </button>
          <div>
            <p className="text-[11px] text-slate-500 font-medium">{greeting}</p>
            <h1 className="text-base font-bold text-navy-900 leading-tight">
              {user.fullName.split(' ')[0]}
            </h1>
          </div>
        </div>
        <button
          onClick={() => onNavigate('notifications')}
          aria-label="Notifications"
          className="relative w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-navy-800 hover:bg-slate-100 transition shadow-sm"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] px-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Main Balance Card */}
      <div className="relative rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white p-5 shadow-card overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-emerald-400/20 blur-2xl" />
        <div className="flex items-center justify-between mb-1.5 relative">
          <span className="text-xs text-navy-200 font-medium">Total Portfolio Balance</span>
          <button
            onClick={onToggleHide}
            aria-label={hideBalance ? 'Show balance' : 'Hide balance'}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 transition"
          >
            {hideBalance ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        </div>
        <p className="text-[30px] font-extrabold tracking-tight tabular-nums mb-4 relative">
          {hideBalance ? '₹ ••,••,•••' : formatINR(totalBalance)}
        </p>

        <div className="grid grid-cols-2 gap-2.5 relative">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3">
            <div className="flex items-center gap-1.5 text-emerald-300 text-[11px] font-semibold mb-1">
              <ArrowDownLeft className="w-3.5 h-3.5" /> Income
            </div>
            <p className="text-sm font-bold tabular-nums">
              {hideBalance ? '••••' : formatINR(monthlyIncome)}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3">
            <div className="flex items-center gap-1.5 text-rose-300 text-[11px] font-semibold mb-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> Expenses
            </div>
            <p className="text-sm font-bold tabular-nums">
              {hideBalance ? '••••' : formatINR(monthlyExpense)}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-2.5">
        {[
          { label: 'Send', icon: Send, target: 'transfer' as ScreenId, accent: true },
          { label: 'Accounts', icon: CreditCard, target: 'balance' as ScreenId, accent: false },
          { label: 'History', icon: History, target: 'history' as ScreenId, accent: false },
          { label: 'Security', icon: ShieldCheck, target: 'settings' as ScreenId, accent: false },
        ].map((action) => (
          <button
            key={action.label}
            onClick={() => onNavigate(action.target)}
            className="flex flex-col items-center gap-1.5 group"
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center transition shadow-sm ${
                action.accent
                  ? 'bg-emerald-500 text-white group-hover:bg-emerald-600'
                  : 'bg-white text-navy-900 border border-slate-200/80 group-hover:border-emerald-300'
              }`}
            >
              <action.icon className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-navy-800">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Cashflow Mini Chart */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/70 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-sm font-bold text-navy-900">Cashflow Overview</h2>
            <p className="text-[11px] text-slate-500">Income vs. expenses (6 months)</p>
          </div>
          <button
            onClick={() => onNavigate('balance')}
            className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700"
          >
            Details
          </button>
        </div>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflowData} barGap={4}>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#64748B' }}
              />
              <Tooltip
                cursor={{ fill: '#F1F5F9' }}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid #E2E8F0',
                  fontSize: 11,
                }}
                formatter={(val: number) => formatINR(val)}
              />
              <Bar dataKey="income" name="Income" fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={14} isAnimationActive={false} />
              <Bar dataKey="expense" name="Expense" fill="#0B1F3A" radius={[6, 6, 0, 0]} maxBarSize={14} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <h2 className="text-sm font-bold text-navy-900">Recent Transactions</h2>
          <button
            onClick={() => onNavigate('history')}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
          >
            See all
          </button>
        </div>
        <div className="space-y-2">
          {transactions.slice(0, 5).map((tx) => (
            <button
              key={tx.id}
              onClick={() => onSelectTx(tx)}
              className="w-full bg-white hover:bg-slate-50 rounded-2xl p-3 border border-slate-200/70 flex items-center gap-3 text-left transition shadow-sm"
            >
              <CategoryIcon category={tx.category} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-navy-900 truncate">{tx.title}</p>
                <p className="text-[11px] text-slate-500 truncate">
                  {tx.category} • {tx.date.slice(5)}
                </p>
              </div>
              <span
                className={`text-xs font-bold tabular-nums whitespace-nowrap ${
                  tx.amount >= 0 ? 'text-emerald-600' : 'text-navy-900'
                }`}
              >
                {formatINR(tx.amount, true)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

interface BalanceProps {
  accounts: AccountCard[];
  transactions: Transaction[];
  frozenCardIds: string[];
  onToggleFreeze: (accountId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Investments: '#0B1F3A',
  Shopping: '#10B981',
  Transfer: '#059669',
  Groceries: '#334E68',
  Utilities: '#34D399',
  Dining: '#F59E0B',
  Transport: '#64748B',
  Entertainment: '#6366F1',
  Health: '#F43F5E',
};

export const AccountBalanceScreen: React.FC<BalanceProps> = ({
  accounts,
  transactions,
  frozenCardIds,
  onToggleFreeze,
  onNavigate,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const total = accounts.reduce((sum, a) => sum + a.balance, 0);
  const active = accounts[activeIdx];
  const isActiveFrozen = frozenCardIds.includes(active.id);

  const dynamicBreakdown = useMemo(() => {
    const totals = new Map<string, number>();
    for (const tx of transactions) {
      if (tx.amount < 0) {
        const key = tx.category;
        totals.set(key, (totals.get(key) || 0) + Math.abs(tx.amount));
      }
    }
    const sorted = Array.from(totals.entries())
      .map(([name, value]) => ({
        name,
        value: Math.round(value),
        color: CATEGORY_COLORS[name] || '#94A3B8',
      }))
      .sort((a, b) => b.value - a.value);

    if (sorted.length <= 5) return sorted;
    const top = sorted.slice(0, 5);
    const otherTotal = sorted.slice(5).reduce((s, item) => s + item.value, 0);
    return [...top, { name: 'Other', value: Math.round(otherTotal), color: '#94A3B8' }];
  }, [transactions]);

  const breakdownData = dynamicBreakdown.length > 0 ? dynamicBreakdown : SPENDING_BREAKDOWN;

  const handleCopy = () => {
    navigator.clipboard?.writeText(`Finova ${active.name} ${active.numberMasked}`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="px-5 pt-5 pb-24 space-y-5 overflow-y-auto no-scrollbar h-full bg-slate-50">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-navy-900">Balances & Cards</h1>
          <p className="text-xs text-slate-500">{accounts.length} active demo accounts</p>
        </div>
        <button
          onClick={() => onNavigate('transfer')}
          className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition"
        >
          + Transfer
        </button>
      </div>

      {/* Selected Card Preview */}
      <div
        className={`relative rounded-3xl p-5 text-white shadow-card bg-gradient-to-br ${active.color} transition-all ${
          isActiveFrozen ? 'opacity-75 grayscale-[0.45]' : ''
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-white/70 font-semibold">
              {active.type}
            </p>
            <p className="text-sm font-bold">{active.name}</p>
          </div>
          {isActiveFrozen ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-400/25 text-sky-100">
              <Snowflake className="w-3 h-3" /> Frozen
            </span>
          ) : (
            <CreditCard className="w-6 h-6 text-emerald-300" />
          )}
        </div>
        <p className="text-xs text-white/70 mb-0.5">Available Balance</p>
        <p className="text-2xl font-extrabold tabular-nums mb-4">{formatINR(active.balance)}</p>
        <div className="flex items-center justify-between text-xs text-white/80">
          <span className="tracking-widest font-mono">{active.numberMasked}</span>
          {active.apy ? (
            <span className="px-2 py-0.5 rounded-full bg-white/15 font-semibold">{active.apy}</span>
          ) : (
            <span>Demo Card</span>
          )}
        </div>
      </div>

      {/* Card Action Controls */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={handleCopy}
          className="py-2.5 px-3 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-navy-900 flex items-center justify-center gap-1.5 hover:bg-slate-50 transition"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Ref' : 'Copy Card Ref'}
        </button>
        <button
          onClick={() => onToggleFreeze(active.id)}
          className={`py-2.5 px-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
            isActiveFrozen
              ? 'bg-sky-50 border-sky-200 text-sky-700'
              : 'bg-white border-slate-200 text-navy-900 hover:bg-slate-50'
          }`}
        >
          <Snowflake className="w-4 h-4" />
          {isActiveFrozen ? 'Unfreeze Card' : 'Freeze Card'}
        </button>
      </div>

      {/* Account Switcher List */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            All Accounts
          </h2>
          <span className="text-xs font-bold text-navy-900 tabular-nums">
            Total: {formatINR(total)}
          </span>
        </div>
        {accounts.map((acc, idx) => {
          const accFrozen = frozenCardIds.includes(acc.id);
          return (
            <button
              key={acc.id}
              onClick={() => setActiveIdx(idx)}
              className={`w-full p-3.5 rounded-2xl border flex items-center justify-between text-left transition ${
                idx === activeIdx
                  ? 'bg-white border-emerald-500 ring-2 ring-emerald-500/15'
                  : 'bg-white border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div>
                <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                  {acc.name}
                  {accFrozen && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-100 text-sky-700">
                      Frozen
                    </span>
                  )}
                </p>
                <p className="text-[11px] text-slate-500">
                  {acc.type} • {acc.numberMasked}
                </p>
              </div>
              <p className="text-sm font-extrabold text-navy-900 tabular-nums">
                {formatINR(acc.balance)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Spending Breakdown Donut */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/70 shadow-sm">
        <h2 className="text-sm font-bold text-navy-900 mb-0.5">December Spending</h2>
        <p className="text-[11px] text-slate-500 mb-3">Live allocation by category</p>
        <div className="flex items-center gap-3">
          <div className="w-28 h-28 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={breakdownData}
                  dataKey="value"
                  innerRadius={30}
                  outerRadius={48}
                  paddingAngle={2}
                  isAnimationActive={false}
                >
                  {breakdownData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => formatINR(val)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-1.5">
            {breakdownData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  {item.name}
                </span>
                <span className="font-bold text-navy-900 tabular-nums">
                  {formatINR(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface HistoryProps {
  transactions: Transaction[];
  onSelectTx: (tx: Transaction) => void;
}

export const TransactionHistoryScreen: React.FC<HistoryProps> = ({
  transactions,
  onSelectTx,
}) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense' | 'transfer'>('all');
  const [category, setCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const set = new Set<TransactionCategory>(transactions.map((t) => t.category));
    return ['All', ...Array.from(set)];
  }, [transactions]);

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesType = filterType === 'all' || tx.type === filterType;
      const matchesCat = category === 'All' || tx.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        tx.title.toLowerCase().includes(q) ||
        tx.merchant.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q);
      return matchesType && matchesCat && matchesQuery;
    });
  }, [transactions, query, filterType, category]);

  const netTotal = filtered.reduce((s, t) => s + t.amount, 0);

  return (
    <div className="px-5 pt-5 pb-24 space-y-4 overflow-y-auto no-scrollbar h-full bg-slate-50">
      <div>
        <h1 className="text-xl font-extrabold text-navy-900">Transactions</h1>
        <p className="text-xs text-slate-500">
          {filtered.length} records • Net{' '}
          <span className={netTotal >= 0 ? 'text-emerald-600 font-semibold' : 'text-rose-600 font-semibold'}>
            {formatINR(netTotal, true)}
          </span>
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search merchant or category..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs text-navy-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500"
        />
      </div>

      {/* Type filter pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {(['all', 'income', 'expense', 'transfer'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize whitespace-nowrap transition ${
              filterType === type
                ? 'bg-navy-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Category dropdown */}
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
          className="text-xs font-semibold text-navy-800 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'All Categories' : c}
            </option>
          ))}
        </select>
      </div>

      {/* List */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-2.5">
            <p className="text-sm font-bold text-navy-900">No matching transactions</p>
            <p className="text-xs text-slate-500">Try clearing your search or category filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilterType('all');
                setCategory('All');
              }}
              className="mt-1 px-4 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filtered.map((tx) => (
            <button
              key={tx.id}
              onClick={() => onSelectTx(tx)}
              className="w-full bg-white hover:bg-slate-50 rounded-2xl p-3 border border-slate-200/70 flex items-center gap-3 text-left transition shadow-sm"
            >
              <CategoryIcon category={tx.category} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-navy-900 truncate">{tx.title}</p>
                <p className="text-[11px] text-slate-500 truncate">
                  {tx.merchant} • {tx.date}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p
                  className={`text-xs font-bold tabular-nums ${
                    tx.amount >= 0 ? 'text-emerald-600' : 'text-navy-900'
                  }`}
                >
                  {formatINR(tx.amount, true)}
                </p>
                <p className="text-[10px] text-slate-400">{tx.status}</p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

interface DetailProps {
  transaction: Transaction;
  onBack: () => void;
}

export const TransactionDetailScreen: React.FC<DetailProps> = ({ transaction, onBack }) => {
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const text = [
      'FINOVA — SIMULATED TRANSACTION RECEIPT',
      '======================================',
      `Title: ${transaction.title}`,
      `Merchant: ${transaction.merchant}`,
      `Amount: ${formatINR(transaction.amount, true)}`,
      `Status: ${transaction.status}`,
      `Category: ${transaction.category}`,
      `Date & Time: ${transaction.date} at ${transaction.time}`,
      `Method: ${transaction.paymentMethod}`,
      `Reference ID: ${transaction.referenceId}`,
      transaction.location ? `Location: ${transaction.location}` : '',
      transaction.note ? `Note: ${transaction.note}` : '',
      '',
      'Note: Sample data from the Finova student UI/UX concept app.',
    ]
      .filter(Boolean)
      .join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finova-receipt-${transaction.referenceId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(transaction.referenceId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const isPositive = transaction.amount >= 0;

  return (
    <div className="px-5 pt-5 pb-24 space-y-5 overflow-y-auto no-scrollbar h-full bg-slate-50">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          aria-label="Back"
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-navy-900 hover:bg-slate-100 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-extrabold text-navy-900">Transaction Details</h1>
      </div>

      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm text-center">
        <div className="flex justify-center mb-3">
          <CategoryIcon category={transaction.category} size="lg" />
        </div>
        <p className="text-xs font-semibold text-slate-500">{transaction.merchant}</p>
        <h2 className="text-base font-bold text-navy-900 mb-2">{transaction.title}</h2>
        <p
          className={`text-3xl font-extrabold tabular-nums tracking-tight mb-3 ${
            isPositive ? 'text-emerald-600' : 'text-navy-900'
          }`}
        >
          {formatINR(transaction.amount, true)}
        </p>
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
            transaction.status === 'Completed'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-amber-50 text-amber-700'
          }`}
        >
          {transaction.status === 'Completed' ? (
            <CheckCircle2 className="w-3.5 h-3.5" />
          ) : (
            <Clock className="w-3.5 h-3.5" />
          )}
          {transaction.status}
        </span>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-sm divide-y divide-slate-100 text-xs">
        <div className="flex justify-between py-2.5">
          <span className="text-slate-500">Type</span>
          <span className="font-semibold text-navy-900 capitalize inline-flex items-center gap-1">
            {isPositive ? (
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
            )}
            {transaction.type}
          </span>
        </div>
        <div className="flex justify-between py-2.5">
          <span className="text-slate-500">Category</span>
          <span className="font-semibold text-navy-900">{transaction.category}</span>
        </div>
        <div className="flex justify-between py-2.5">
          <span className="text-slate-500">Date & Time</span>
          <span className="font-semibold text-navy-900">
            {transaction.date} • {transaction.time}
          </span>
        </div>
        <div className="flex justify-between py-2.5">
          <span className="text-slate-500">Payment Method</span>
          <span className="font-semibold text-navy-900">{transaction.paymentMethod}</span>
        </div>
        {transaction.location && (
          <div className="flex justify-between py-2.5">
            <span className="text-slate-500">Location</span>
            <span className="font-semibold text-navy-900 inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {transaction.location}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between py-2.5">
          <span className="text-slate-500">Reference ID</span>
          <button
            onClick={handleCopyRef}
            className="font-mono font-semibold text-navy-900 inline-flex items-center gap-1 hover:text-emerald-600"
          >
            {transaction.referenceId}
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
          </button>
        </div>
        {transaction.note && (
          <div className="pt-2.5">
            <span className="text-slate-500 block mb-1">Note</span>
            <p className="font-medium text-navy-800 bg-slate-50 rounded-xl p-2.5">
              {transaction.note}
            </p>
          </div>
        )}
      </div>

      <button
        onClick={handleDownload}
        className="w-full py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition"
      >
        <Download className="w-4 h-4" /> Download Demo Receipt (.txt)
      </button>
    </div>
  );
};

interface NotifProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkRead: (id: string) => void;
  onBack: () => void;
}

export const NotificationsScreen: React.FC<NotifProps> = ({
  notifications,
  onMarkAllRead,
  onMarkRead,
  onBack,
}) => (
  <div className="px-5 pt-5 pb-24 space-y-4 overflow-y-auto no-scrollbar h-full bg-slate-50">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          aria-label="Back"
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-navy-900"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-extrabold text-navy-900">Notifications</h1>
      </div>
      <button
        onClick={onMarkAllRead}
        className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
      >
        Mark all read
      </button>
    </div>

    <div className="space-y-2.5">
      {notifications.map((item) => (
        <button
          key={item.id}
          onClick={() => onMarkRead(item.id)}
          className={`w-full text-left p-4 rounded-2xl border transition ${
            item.read
              ? 'bg-white border-slate-200/70'
              : 'bg-emerald-50/60 border-emerald-200'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-xs font-bold text-navy-900 flex items-center gap-2">
              {!item.read && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
              {item.title}
            </p>
            <span className="text-[10px] text-slate-400 whitespace-nowrap">{item.time}</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{item.message}</p>
        </button>
      ))}
    </div>
  </div>
);
