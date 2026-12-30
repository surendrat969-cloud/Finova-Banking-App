import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { formatINR } from '../data/mockData';
import type { AccountCard, Contact, Transaction, TransferDraft } from '../types';

interface TransferFormProps {
  contacts: Contact[];
  accounts: AccountCard[];
  frozenCardIds: string[];
  dailyLimit: number;
  draft: TransferDraft;
  onChangeDraft: (d: TransferDraft) => void;
  onAddContact: (c: Contact) => void;
  onContinue: () => void;
}

export const MoneyTransferScreen: React.FC<TransferFormProps> = ({
  contacts,
  accounts,
  frozenCardIds,
  dailyLimit,
  draft,
  onChangeDraft,
  onAddContact,
  onContinue,
}) => {
  const [error, setError] = useState('');
  const [contactError, setContactError] = useState('');
  const [addingNew, setAddingNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newHandle, setNewHandle] = useState('');

  const selectedAccount = accounts.find((a) => a.id === draft.fromAccountId) ?? accounts[0];
  const isSourceFrozen = frozenCardIds.includes(selectedAccount.id);
  const amountNum = Number(draft.amount);

  const handleAddRecipient = () => {
    if (newName.trim().length < 2) {
      setContactError('Enter at least 2 characters for the recipient name.');
      return;
    }
    setContactError('');
    const initials = newName
      .trim()
      .split(' ')
      .filter(Boolean)
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const created: Contact = {
      id: `c-${Date.now()}`,
      name: newName.trim(),
      handle: newHandle.trim() || `@${newName.trim().toLowerCase().replace(/\s+/g, '.')}`,
      bank: 'Finova Demo Network',
      accountLast4: String(Math.floor(1000 + Math.random() * 9000)),
      initials,
      color: 'bg-emerald-100 text-emerald-700',
    };
    onAddContact(created);
    onChangeDraft({ ...draft, recipient: created });
    setNewName('');
    setNewHandle('');
    setAddingNew(false);
  };

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.recipient) {
      setError('Select or add a recipient first.');
      return;
    }
    if (isSourceFrozen) {
      setError(`${selectedAccount.name} is currently frozen. Unfreeze it in Cards or Settings first.`);
      return;
    }
    if (!Number.isFinite(amountNum) || amountNum <= 0) {
      setError('Enter a valid amount greater than ₹0.');
      return;
    }
    if (amountNum > dailyLimit) {
      setError(`Amount exceeds your daily transfer limit of ${formatINR(dailyLimit)}.`);
      return;
    }
    if (amountNum > selectedAccount.balance) {
      setError('Amount exceeds selected account balance.');
      return;
    }
    setError('');
    onContinue();
  };

  return (
    <form
      onSubmit={handleProceed}
      className="px-5 pt-5 pb-24 space-y-5 overflow-y-auto no-scrollbar h-full bg-slate-50"
    >
      <div>
        <h1 className="text-xl font-extrabold text-navy-900">Send Money</h1>
        <p className="text-xs text-slate-500">Instant simulated transfer • Zero fees</p>
      </div>

      {/* Recipient Picker */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold text-navy-800">Select Recipient</label>
          <button
            type="button"
            onClick={() => setAddingNew(!addingNew)}
            className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1"
          >
            <UserPlus className="w-3.5 h-3.5" /> {addingNew ? 'Cancel' : 'Add New'}
          </button>
        </div>

        {addingNew && (
          <div className="bg-white rounded-2xl p-3 border border-emerald-200 mb-3 space-y-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
                if (contactError) setContactError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddRecipient();
                }
              }}
              placeholder="Recipient name"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newHandle}
                onChange={(e) => setNewHandle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddRecipient();
                  }
                }}
                placeholder="@handle (optional)"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={handleAddRecipient}
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                Save
              </button>
            </div>
            {contactError && (
              <p className="text-[11px] font-medium text-rose-600">{contactError}</p>
            )}
          </div>
        )}

        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {contacts.map((c) => {
            const active = draft.recipient?.id === c.id;
            return (
              <button
                type="button"
                key={c.id}
                onClick={() => onChangeDraft({ ...draft, recipient: c })}
                className={`flex flex-col items-center gap-1.5 min-w-[68px] p-2 rounded-2xl border transition ${
                  active
                    ? 'bg-white border-emerald-500 ring-2 ring-emerald-500/20'
                    : 'bg-white border-slate-200/70'
                }`}
              >
                <span className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${c.color}`}>
                  {c.initials}
                </span>
                <span className="text-[11px] font-semibold text-navy-900 truncate max-w-[60px]">
                  {c.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Amount Box */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-sm space-y-3">
        <label className="text-xs font-bold text-slate-500 block">Transfer Amount (INR)</label>
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <span className="text-2xl font-extrabold text-navy-400">₹</span>
          <input
            type="number"
            min="1"
            step="any"
            value={draft.amount}
            onChange={(e) => onChangeDraft({ ...draft, amount: e.target.value })}
            placeholder="0"
            className="w-full text-3xl font-extrabold text-navy-900 tabular-nums focus:outline-none bg-transparent"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {[500, 1000, 2500, 5000].map((preset) => (
            <button
              type="button"
              key={preset}
              onClick={() => onChangeDraft({ ...draft, amount: String(preset) })}
              className="px-3 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-[11px] font-bold text-navy-800 transition"
            >
              +₹{preset.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
      </div>

      {/* Source Account */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-bold text-navy-800">From Account</label>
          <span className="text-[10px] font-semibold text-slate-500">
            Daily limit: {formatINR(dailyLimit)}
          </span>
        </div>
        <select
          value={draft.fromAccountId}
          onChange={(e) => onChangeDraft({ ...draft, fromAccountId: e.target.value })}
          className="w-full px-3.5 py-3 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-navy-900 focus:outline-none focus:border-emerald-500"
        >
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name} ({a.numberMasked}) — {formatINR(a.balance)}
              {frozenCardIds.includes(a.id) ? ' [Frozen]' : ''}
            </option>
          ))}
        </select>
      </div>

      {/* Schedule & Note */}
      <div className="grid grid-cols-2 gap-2">
        {(['Instant', 'Next Day'] as const).map((mode) => (
          <button
            type="button"
            key={mode}
            onClick={() => onChangeDraft({ ...draft, schedule: mode })}
            className={`py-2.5 rounded-xl text-xs font-bold border transition ${
              draft.schedule === mode
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      <div>
        <label className="text-xs font-bold text-navy-800 mb-1.5 block">Note (optional)</label>
        <input
          type="text"
          value={draft.note}
          onChange={(e) => onChangeDraft({ ...draft, note: e.target.value })}
          placeholder="e.g., Rent share, lunch split..."
          className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
        />
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3.5 py-2.5 font-medium">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-soft transition"
      >
        Review Transfer <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

interface ConfirmProps {
  draft: TransferDraft;
  accounts: AccountCard[];
  onEdit: () => void;
  onConfirm: () => void;
}

export const TransferConfirmScreen: React.FC<ConfirmProps> = ({
  draft,
  accounts,
  onEdit,
  onConfirm,
}) => {
  const fromAcc = accounts.find((a) => a.id === draft.fromAccountId) ?? accounts[0];
  const amountNum = Number(draft.amount);

  return (
    <div className="px-5 pt-5 pb-24 flex flex-col h-full bg-slate-50 overflow-y-auto no-scrollbar">
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={onEdit}
          aria-label="Back to edit transfer"
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-navy-900"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-extrabold text-navy-900">Confirm Transfer</h1>
      </div>

      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm text-center mb-4">
        <p className="text-xs font-semibold text-slate-500 mb-1">You are sending</p>
        <p className="text-3xl font-extrabold text-navy-900 tabular-nums mb-1">
          {formatINR(amountNum)}
        </p>
        <p className="text-xs text-emerald-600 font-semibold">Fee: ₹0.00 • {draft.schedule}</p>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-sm divide-y divide-slate-100 text-xs mb-4">
        <div className="flex justify-between py-2.5">
          <span className="text-slate-500">To Recipient</span>
          <span className="font-bold text-navy-900 text-right">
            {draft.recipient?.name}
            <span className="block text-[10px] font-normal text-slate-400">
              {draft.recipient?.bank} •••• {draft.recipient?.accountLast4}
            </span>
          </span>
        </div>
        <div className="flex justify-between py-2.5">
          <span className="text-slate-500">From Account</span>
          <span className="font-bold text-navy-900 text-right">
            {fromAcc.name}
            <span className="block text-[10px] font-normal text-slate-400">
              {fromAcc.numberMasked}
            </span>
          </span>
        </div>
        <div className="flex justify-between py-2.5">
          <span className="text-slate-500">Estimated Arrival</span>
          <span className="font-semibold text-navy-900">
            {draft.schedule === 'Instant' ? 'Within seconds' : 'Next business day'}
          </span>
        </div>
        {draft.note && (
          <div className="flex justify-between py-2.5 gap-4">
            <span className="text-slate-500">Note</span>
            <span className="font-semibold text-navy-900 text-right">{draft.note}</span>
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 flex items-start gap-2 text-[11px] text-emerald-800 mb-6">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
        <span>
          This is a simulated demo transfer. No real banking network is connected and no actual money leaves any account.
        </span>
      </div>

      <div className="mt-auto space-y-2.5">
        <button
          onClick={onConfirm}
          className="w-full py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow-soft transition"
        >
          Confirm & Send {formatINR(amountNum)}
        </button>
        <button
          onClick={onEdit}
          className="w-full py-3 rounded-2xl bg-white border border-slate-200 text-navy-900 font-bold text-xs transition hover:bg-slate-50"
        >
          Edit Details
        </button>
      </div>
    </div>
  );
};

interface SuccessProps {
  transaction: Transaction;
  onViewDetail: () => void;
  onSendAnother: () => void;
  onHome: () => void;
}

export const TransferSuccessScreen: React.FC<SuccessProps> = ({
  transaction,
  onViewDetail,
  onSendAnother,
  onHome,
}) => (
  <div className="px-6 py-10 flex flex-col items-center justify-between h-full bg-white text-center overflow-y-auto no-scrollbar">
    <div className="w-full pt-4">
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-5 ring-8 ring-emerald-50"
      >
        <CheckCircle2 className="w-11 h-11" />
      </motion.div>

      <h1 className="text-2xl font-extrabold text-navy-900 mb-1.5">Transfer Successful!</h1>
      <p className="text-xs text-slate-500 mb-6">
        Your simulated payment to <strong>{transaction.merchant}</strong> has been recorded.
      </p>

      <div className="bg-slate-50 rounded-3xl p-5 border border-slate-200/80 text-left space-y-2.5 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-500">Amount Sent</span>
          <span className="font-extrabold text-navy-900 tabular-nums">
            {formatINR(Math.abs(transaction.amount))}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Reference ID</span>
          <span className="font-mono font-semibold text-navy-800">{transaction.referenceId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Date & Time</span>
          <span className="font-semibold text-navy-800">
            {transaction.date} • {transaction.time}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Status</span>
          <span className="font-bold text-emerald-600">Completed (Demo)</span>
        </div>
      </div>
    </div>

    <div className="w-full space-y-2.5 pt-8">
      <button
        onClick={onHome}
        className="w-full py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm transition"
      >
        Back to Home
      </button>
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={onViewDetail}
          className="py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs transition"
        >
          View Receipt
        </button>
        <button
          onClick={onSendAnother}
          className="py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-navy-900 font-bold text-xs transition"
        >
          Send Again
        </button>
      </div>
    </div>
  </div>
);
