import React from 'react';
import {
  ArrowLeftRight,
  Briefcase,
  Car,
  Coffee,
  Film,
  HeartPulse,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Wallet,
  Zap,
} from 'lucide-react';
import type { TransactionCategory } from '../types';

const CATEGORY_MAP: Record<
  TransactionCategory,
  { icon: React.FC<{ className?: string }>; bg: string; fg: string }
> = {
  Salary: { icon: Wallet, bg: 'bg-emerald-50', fg: 'text-emerald-600' },
  Freelance: { icon: Briefcase, bg: 'bg-teal-50', fg: 'text-teal-600' },
  Dining: { icon: Coffee, bg: 'bg-amber-50', fg: 'text-amber-600' },
  Shopping: { icon: ShoppingBag, bg: 'bg-indigo-50', fg: 'text-indigo-600' },
  Groceries: { icon: ShoppingCart, bg: 'bg-lime-50', fg: 'text-lime-700' },
  Utilities: { icon: Zap, bg: 'bg-sky-50', fg: 'text-sky-600' },
  Transport: { icon: Car, bg: 'bg-slate-100', fg: 'text-slate-700' },
  Entertainment: { icon: Film, bg: 'bg-purple-50', fg: 'text-purple-600' },
  Transfer: { icon: ArrowLeftRight, bg: 'bg-navy-50', fg: 'text-navy-700' },
  Investments: { icon: TrendingUp, bg: 'bg-emerald-50', fg: 'text-emerald-700' },
  Health: { icon: HeartPulse, bg: 'bg-rose-50', fg: 'text-rose-600' },
};

export const CategoryIcon: React.FC<{
  category: TransactionCategory;
  size?: 'sm' | 'md' | 'lg';
}> = ({ category, size = 'md' }) => {
  const meta = CATEGORY_MAP[category] || CATEGORY_MAP.Transfer;
  const Icon = meta.icon;
  const box =
    size === 'sm' ? 'h-9 w-9 rounded-xl' : size === 'lg' ? 'h-14 w-14 rounded-2xl' : 'h-11 w-11 rounded-2xl';
  const glyph = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
  return (
    <div className={`${box} ${meta.bg} ${meta.fg} flex items-center justify-center shrink-0`}>
      <Icon className={glyph} />
    </div>
  );
};
