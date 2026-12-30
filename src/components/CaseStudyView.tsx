import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Layers,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
} from 'lucide-react';
import { FinovaLogo } from './FinovaLogo';
import type { ScreenId } from '../types';

interface CaseStudyProps {
  onOpenApp: (screen?: ScreenId) => void;
}

const SWATCHES = [
  { name: 'Midnight Navy', hex: '#0B1F3A', role: 'Primary brand & trust surface' },
  { name: 'Deep Slate Navy', hex: '#102A4C', role: 'Card gradients & secondary headers' },
  { name: 'Emerald Pulse', hex: '#10B981', role: 'Positive actions, growth & CTAs' },
  { name: 'Emerald Deep', hex: '#059669', role: 'Hover & active text accents' },
  { name: 'Clean Canvas', hex: '#F8FAFC', role: 'Calm mobile screen background' },
  { name: 'Pure White', hex: '#FFFFFF', role: 'Card surfaces & readability' },
];

const JOURNEY = [
  {
    step: '01',
    title: 'Discover & Onboard',
    desc: 'Calm welcome screen with instant demo login and zero-friction registration validation.',
    screen: 'welcome' as ScreenId,
  },
  {
    step: '02',
    title: 'Monitor Balances',
    desc: 'Immediate net balance clarity, privacy eye-toggle, income vs. expense summary, and quick actions.',
    screen: 'home' as ScreenId,
  },
  {
    step: '03',
    title: 'Inspect Activity',
    desc: 'Searchable history with type pills, category filtering, and downloadable simulated receipts.',
    screen: 'history' as ScreenId,
  },
  {
    step: '04',
    title: 'Transfer with Confidence',
    desc: '3-step transfer flow (Entry → Review → Animated Success) with live balance validation.',
    screen: 'transfer' as ScreenId,
  },
  {
    step: '05',
    title: 'Control Security',
    desc: 'Card freeze toggle, 2FA/biometric preferences, daily transfer limit slider, and profile edits.',
    screen: 'settings' as ScreenId,
  },
];

const FEATURES = [
  '13 interactive mobile views covering onboarding, banking, transfers & security',
  'Demo login & registration with real-time validation',
  'Hide/reveal balance privacy toggle across accounts',
  '3 active accounts & virtual debit card freeze toggle',
  'Interactive Recharts cashflow bar & spending donut charts',
  'Full simulated money transfer updating balances & ledger',
  'Searchable, filterable transaction history with detail view',
  'Downloadable plain-text transaction receipt generator',
  'Editable profile state & simulated security settings',
  'Responsive mobile-first layout framed cleanly on desktop',
];

export const CaseStudyView: React.FC<CaseStudyProps> = ({ onOpenApp }) => (
  <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 space-y-12">
    {/* Header Hero */}
    <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white rounded-[2rem] p-7 sm:p-10 shadow-card relative overflow-hidden">
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="relative flex flex-wrap items-center justify-between gap-4 mb-6">
        <FinovaLogo size="md" inverted />
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
          Independent Student / Concept Project
        </span>
      </div>
      <h1 className="relative text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4 max-w-2xl">
        Finova — Designing a calm, trustworthy mobile banking experience.
      </h1>
      <p className="relative text-sm sm:text-base text-navy-200 max-w-2xl leading-relaxed mb-7">
        A UX/UI product design case study and functional React prototype built by Surendra Reddy
        (B.Tech CSE – AI & ML, REVA University, Bengaluru) to explore clear financial hierarchy,
        validated transfer workflows, and accessible fintech design systems.
      </p>
      <div className="relative flex flex-wrap gap-3">
        <button
          onClick={() => onOpenApp('home')}
          className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-navy-950 font-bold text-sm inline-flex items-center gap-2 transition"
        >
          Launch Live Prototype <ArrowRight className="w-4 h-4" />
        </button>
        <span className="px-4 py-3 rounded-2xl bg-white/10 text-white/90 text-xs font-medium inline-flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-300" /> Sample data only • No real banking
        </span>
      </div>
    </section>

    {/* Problem / Users / Objectives */}
    <section className="grid md:grid-cols-3 gap-5">
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
          <Compass className="w-5 h-5" />
        </div>
        <h2 className="text-base font-extrabold text-navy-900 mb-2">Problem Statement</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Many mobile banking interfaces overwhelm users with dense menus, unclear fee messaging,
          and anxiety-inducing transfer flows—causing hesitation before confirming everyday payments.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
          <Users className="w-5 h-5" />
        </div>
        <h2 className="text-base font-extrabold text-navy-900 mb-2">Target Users</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          College students, young professionals, and freelance earners who want instant clarity on
          net balance, categorized monthly cashflow, quick peer transfers, and simple card controls.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
        <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center mb-4">
          <Target className="w-5 h-5" />
        </div>
        <h2 className="text-base font-extrabold text-navy-900 mb-2">Design Objectives</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Pair high-trust navy surfaces with calm white cards and emerald action accents. Prioritize
          tabular numerals, privacy controls, and a transparent 3-step transfer confirmation loop.
        </p>
      </div>
    </section>

    {/* Design Process */}
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
      <div className="flex items-center gap-2.5 mb-5">
        <Layers className="w-5 h-5 text-emerald-600" />
        <h2 className="text-xl font-extrabold text-navy-900">Design Process</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { phase: '1. Research', text: 'Audited common digital banking pain points: cluttered home screens, hidden transaction details, and poor empty states.' },
          { phase: '2. Architecture', text: 'Mapped 13 essential views under a 5-slot thumb-friendly bottom navigation bar with a prominent Transfer CTA.' },
          { phase: '3. Design System', text: 'Defined Midnight Navy + Emerald tokens, 16–24px rounded radii, Plus Jakarta Sans typography, and Lucide iconography.' },
          { phase: '4. Prototype', text: 'Built a working React + TypeScript simulation with live state updates, validation, charts, and receipt downloads.' },
        ].map((p) => (
          <div key={p.phase} className="rounded-2xl bg-slate-50 p-4 border border-slate-200/70">
            <p className="text-xs font-extrabold text-emerald-600 uppercase tracking-wider mb-1.5">
              {p.phase}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">{p.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* User Journey */}
    <section>
      <h2 className="text-xl font-extrabold text-navy-900 mb-4 flex items-center gap-2.5">
        <Smartphone className="w-5 h-5 text-emerald-600" /> User Journey & Screen Flow
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {JOURNEY.map((item) => (
          <button
            key={item.step}
            onClick={() => onOpenApp(item.screen)}
            className="text-left bg-white hover:border-emerald-400 rounded-2xl p-4 border border-slate-200/80 shadow-sm transition group"
          >
            <span className="text-xs font-mono font-bold text-emerald-600 block mb-2">
              {item.step}
            </span>
            <h3 className="text-sm font-bold text-navy-900 mb-1.5 group-hover:text-emerald-700">
              {item.title}
            </h3>
            <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
          </button>
        ))}
      </div>
    </section>

    {/* Design System Tokens */}
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
      <h2 className="text-xl font-extrabold text-navy-900 mb-4">Visual System & Palette</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {SWATCHES.map((s) => (
          <div key={s.hex} className="rounded-2xl overflow-hidden border border-slate-200/80">
            <div className="h-16 w-full" style={{ backgroundColor: s.hex }} />
            <div className="p-2.5">
              <p className="text-xs font-bold text-navy-900">{s.name}</p>
              <p className="text-[10px] font-mono text-slate-500">{s.hex}</p>
              <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{s.role}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Typography
          </p>
          <p className="text-xl font-extrabold text-navy-900">Plus Jakarta Sans</p>
          <p className="text-xs text-slate-500">
            Weights 500–800 with{' '}
            <code className="font-mono text-navy-800 bg-slate-100 px-1 py-0.5 rounded">
              tabular-nums
            </code>{' '}
            for aligned currency amounts.
          </p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Main Features Delivered
          </p>
          <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-600">
            {FEATURES.slice(0, 5).map((f) => (
              <li key={f} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Full Features + Screenshots + Tech */}
    <section className="grid md:grid-cols-2 gap-5">
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft">
        <h2 className="text-lg font-extrabold text-navy-900 mb-3">Key Prototype Capabilities</h2>
        <ul className="space-y-2 text-xs text-slate-600">
          {FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Code2 className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-extrabold text-navy-900">Technologies Used</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'React 18',
              'TypeScript',
              'Vite 6',
              'Tailwind CSS',
              'Framer Motion',
              'Recharts',
              'Lucide React',
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl bg-navy-50 text-navy-900 text-xs font-semibold border border-navy-100"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
          <p className="text-xs font-bold text-navy-900 mb-1">Screenshots Folder</p>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            High-resolution captures of Welcome, Home Dashboard, Balances & Cards, Money Transfer,
            Transaction History, and Case Study views are saved inside the repository{' '}
            <code className="font-mono text-navy-800 bg-white px-1.5 py-0.5 rounded border border-slate-200">
              screenshots/
            </code>{' '}
            directory.
          </p>
        </div>

        <div className="text-[11px] text-slate-400">
          Concept project by Surendra Reddy • REVA University, Bengaluru • No real clients or payment processors.
        </div>
      </div>
    </section>
  </div>
);
