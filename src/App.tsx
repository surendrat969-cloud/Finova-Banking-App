import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  CreditCard,
  History,
  Home,
  Send,
  Smartphone,
  User,
  Wifi,
  BatteryMedium,
} from 'lucide-react';
import { FinovaLogo } from './components/FinovaLogo';
import { CaseStudyView } from './components/CaseStudyView';
import { LoginScreen, RegisterScreen, WelcomeScreen } from './screens/AuthScreens';
import {
  AccountBalanceScreen,
  HomeDashboard,
  NotificationsScreen,
  TransactionDetailScreen,
  TransactionHistoryScreen,
} from './screens/CoreScreens';
import {
  MoneyTransferScreen,
  TransferConfirmScreen,
  TransferSuccessScreen,
} from './screens/TransferScreens';
import { ProfileScreen, SettingsScreen } from './screens/ProfileScreens';
import {
  DEMO_USER,
  INITIAL_ACCOUNTS,
  INITIAL_CONTACTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRANSACTIONS,
  formatINR,
} from './data/mockData';
import type {
  AccountCard,
  Contact,
  NotificationItem,
  ScreenId,
  Transaction,
  TransferDraft,
  UserProfile,
} from './types';

const QUICK_SCREENS: { id: ScreenId; label: string; group: string }[] = [
  { id: 'welcome', label: 'Welcome', group: 'Onboarding' },
  { id: 'login', label: 'Login', group: 'Onboarding' },
  { id: 'register', label: 'Register', group: 'Onboarding' },
  { id: 'home', label: 'Home Dashboard', group: 'Core' },
  { id: 'balance', label: 'Account Balance', group: 'Core' },
  { id: 'history', label: 'Transaction History', group: 'Core' },
  { id: 'tx-detail', label: 'Transaction Details', group: 'Core' },
  { id: 'transfer', label: 'Money Transfer', group: 'Transfers' },
  { id: 'transfer-confirm', label: 'Transfer Confirm', group: 'Transfers' },
  { id: 'transfer-success', label: 'Transfer Success', group: 'Transfers' },
  { id: 'notifications', label: 'Notifications', group: 'Account' },
  { id: 'profile', label: 'User Profile', group: 'Account' },
  { id: 'settings', label: 'Settings & Security', group: 'Account' },
];

const SHOW_BOTTOM_NAV: ScreenId[] = [
  'home',
  'balance',
  'history',
  'transfer',
  'profile',
];

export default function App() {
  const [mode, setMode] = useState<'app' | 'docs'>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('view') === 'docs' ? 'docs' : 'app';
  });

  const [screen, setScreen] = useState<ScreenId>(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('screen') as ScreenId | null;
    return s && QUICK_SCREENS.some((q) => q.id === s) ? s : 'welcome';
  });
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('home');

  const [user, setUser] = useState<UserProfile>(DEMO_USER);
  const [accounts, setAccounts] = useState<AccountCard[]>(INITIAL_ACCOUNTS);
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [selectedTx, setSelectedTx] = useState<Transaction>(INITIAL_TRANSACTIONS[0]);
  const [lastCompletedTx, setLastCompletedTx] = useState<Transaction>(INITIAL_TRANSACTIONS[4]);
  const [hideBalance, setHideBalance] = useState(false);
  const [frozenCardIds, setFrozenCardIds] = useState<string[]>([]);
  const [dailyLimit, setDailyLimit] = useState(50000);
  const [draft, setDraft] = useState<TransferDraft>({
    recipient: INITIAL_CONTACTS[0],
    amount: '2500',
    fromAccountId: INITIAL_ACCOUNTS[0].id,
    note: 'Weekend dinner split',
    schedule: 'Instant',
  });

  const navigateTo = (target: ScreenId) => {
    if (target !== screen) {
      setPreviousScreen(screen);
      setScreen(target);
    }
  };

  const toggleFreezeCard = (accountId: string) => {
    setFrozenCardIds((prev) =>
      prev.includes(accountId) ? prev.filter((id) => id !== accountId) : [...prev, accountId]
    );
  };

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const openTxDetail = (tx: Transaction) => {
    setPreviousScreen(screen);
    setSelectedTx(tx);
    setScreen('tx-detail');
  };

  const handleConfirmTransfer = () => {
    const amountNum = Number(draft.amount);
    if (!draft.recipient || !Number.isFinite(amountNum) || amountNum <= 0) return;

    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10);
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const refId = `FNV${String(now.getTime()).slice(-11)}`;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      title: `Transfer to ${draft.recipient.name}`,
      merchant: draft.recipient.name,
      category: 'Transfer',
      amount: -amountNum,
      type: 'transfer',
      date: dateStr,
      time: timeStr,
      status: 'Completed',
      referenceId: refId,
      paymentMethod: `Finova ${draft.schedule} Pay`,
      note: draft.note || undefined,
      location: draft.recipient.bank,
    };

    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === draft.fromAccountId
          ? { ...acc, balance: Math.max(0, Number((acc.balance - amountNum).toFixed(2))) }
          : acc
      )
    );
    setTransactions((prev) => [newTx, ...prev]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Transfer Completed',
        message: `${formatINR(amountNum)} sent to ${draft.recipient?.name} (Ref ${refId}).`,
        time: 'Just now',
        read: false,
        type: 'transfer',
      },
      ...prev,
    ]);
    setLastCompletedTx(newTx);
    setSelectedTx(newTx);
    setScreen('transfer-success');
  };

  const handleOpenAppFromDocs = (target?: ScreenId) => {
    setMode('app');
    if (target) setScreen(target);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return (
          <WelcomeScreen
            onNavigate={navigateTo}
            onDemoLogin={() => navigateTo('home')}
          />
        );
      case 'login':
        return (
          <LoginScreen
            onNavigate={navigateTo}
            onSuccess={() => navigateTo('home')}
          />
        );
      case 'register':
        return (
          <RegisterScreen
            onNavigate={navigateTo}
            onRegister={(profile) => {
              setUser((u) => ({ ...u, ...profile }));
              navigateTo('home');
            }}
          />
        );
      case 'home':
        return (
          <HomeDashboard
            user={user}
            accounts={accounts}
            transactions={transactions}
            unreadCount={unreadCount}
            hideBalance={hideBalance}
            onToggleHide={() => setHideBalance((h) => !h)}
            onNavigate={navigateTo}
            onSelectTx={openTxDetail}
          />
        );
      case 'balance':
        return (
          <AccountBalanceScreen
            accounts={accounts}
            transactions={transactions}
            frozenCardIds={frozenCardIds}
            onToggleFreeze={toggleFreezeCard}
            onNavigate={navigateTo}
          />
        );
      case 'history':
        return (
          <TransactionHistoryScreen
            transactions={transactions}
            onSelectTx={openTxDetail}
          />
        );
      case 'tx-detail':
        return (
          <TransactionDetailScreen
            transaction={selectedTx}
            onBack={() =>
              setScreen(
                previousScreen === 'home' || previousScreen === 'history' || previousScreen === 'transfer-success'
                  ? previousScreen
                  : 'history'
              )
            }
          />
        );
      case 'transfer':
        return (
          <MoneyTransferScreen
            contacts={contacts}
            accounts={accounts}
            frozenCardIds={frozenCardIds}
            dailyLimit={dailyLimit}
            draft={draft}
            onChangeDraft={setDraft}
            onAddContact={(c) => setContacts((prev) => [c, ...prev])}
            onContinue={() => navigateTo('transfer-confirm')}
          />
        );
      case 'transfer-confirm':
        return (
          <TransferConfirmScreen
            draft={draft}
            accounts={accounts}
            onEdit={() => setScreen('transfer')}
            onConfirm={handleConfirmTransfer}
          />
        );
      case 'transfer-success':
        return (
          <TransferSuccessScreen
            transaction={lastCompletedTx}
            onViewDetail={() => openTxDetail(lastCompletedTx)}
            onSendAnother={() => {
              setDraft((d) => ({ ...d, amount: '', note: '' }));
              setScreen('transfer');
            }}
            onHome={() => setScreen('home')}
          />
        );
      case 'notifications':
        return (
          <NotificationsScreen
            notifications={notifications}
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            onMarkRead={(id) =>
              setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
              )
            }
            onBack={() =>
              setScreen(previousScreen === 'profile' ? 'profile' : 'home')
            }
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            user={user}
            txCount={transactions.length}
            onUpdateUser={(patch) => setUser((u) => ({ ...u, ...patch }))}
            onNavigate={navigateTo}
            onSignOut={() => navigateTo('welcome')}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            primaryCardFrozen={frozenCardIds.includes('acc-checking')}
            onTogglePrimaryFreeze={() => toggleFreezeCard('acc-checking')}
            dailyLimit={dailyLimit}
            onChangeDailyLimit={setDailyLimit}
            onBack={() =>
              setScreen(previousScreen === 'home' ? 'home' : 'profile')
            }
            onSignOut={() => navigateTo('welcome')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-emerald-50/40 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FinovaLogo size="sm" />
            <span className="hidden md:inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full bg-navy-50 text-navy-700 border border-navy-100">
              Student UI/UX Concept
            </span>
          </div>

          <div className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200/70 shrink-0">
            <button
              onClick={() => setMode('app')}
              className={`px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition ${
                mode === 'app'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">App</span>
              <span className="hidden sm:inline">Interactive App</span>
            </button>
            <button
              onClick={() => setMode('docs')}
              className={`px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition ${
                mode === 'docs'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Case Study</span>
              <span className="hidden sm:inline">Case Study & Docs</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {mode === 'docs' ? (
        <main className="flex-1">
          <CaseStudyView onOpenApp={handleOpenAppFromDocs} />
        </main>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-0 sm:px-6 py-0 sm:py-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-0 sm:gap-8">
          {/* Desktop Context Panel (left) */}
          <aside className="hidden lg:flex flex-col w-72 shrink-0 space-y-5 pt-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
                FinTech Mobile App Concept
              </p>
              <h1 className="text-2xl font-extrabold text-navy-900 leading-tight mb-2">
                Explore every screen interactively.
              </h1>
              <p className="text-xs text-slate-600 leading-relaxed">
                Click inside the phone mockup like a real banking app, or jump straight to any screen below. All balances and transfers are simulated locally.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-soft space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Screen Quick-Jumper (13 Views)
              </p>
              <div className="grid grid-cols-1 gap-1">
                {QUICK_SCREENS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setScreen(item.id)}
                    className={`w-full px-3 py-1.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition ${
                      screen === item.id
                        ? 'bg-navy-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[10px] ${
                        screen === item.id ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {item.group}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Phone Frame (full-bleed native feel on small mobile, framed mockup on sm+) */}
          <section className="w-full sm:max-w-[412px] shrink-0">
            <div className="relative bg-white sm:bg-navy-950 rounded-none sm:rounded-[2.75rem] p-0 sm:p-3 shadow-none sm:shadow-phone border-0 sm:border sm:border-navy-800/80">
              {/* Inner Screen */}
              <div className="relative bg-white rounded-none sm:rounded-[2.2rem] overflow-hidden h-[calc(100dvh-4rem)] min-h-[600px] sm:min-h-0 sm:h-[760px] flex flex-col">
                {/* Simulated Mobile Status Bar (desktop/tablet mockup only) */}
                <div className="hidden sm:flex h-8 px-6 items-center justify-between text-[11px] font-semibold text-navy-900 bg-white/95 shrink-0 select-none">
                  <span>9:41</span>
                  <div className="w-20 h-4 bg-navy-950 rounded-full" />
                  <div className="flex items-center gap-1.5 text-navy-900">
                    <Wifi className="w-3.5 h-3.5" />
                    <BatteryMedium className="w-4 h-4" />
                  </div>
                </div>

                {/* Active Screen */}
                <div className="flex-1 relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={screen}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="h-full"
                    >
                      {renderScreen()}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Navigation */}
                {SHOW_BOTTOM_NAV.includes(screen) && (
                  <nav
                    aria-label="Mobile navigation"
                    className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-3 pt-2 pb-3 flex items-end justify-around"
                  >
                    <button
                      onClick={() => setScreen('home')}
                      className={`flex flex-col items-center gap-0.5 text-[10px] font-bold px-2 ${
                        screen === 'home' ? 'text-emerald-600' : 'text-slate-400 hover:text-navy-700'
                      }`}
                    >
                      <Home className="w-5 h-5" />
                      Home
                    </button>
                    <button
                      onClick={() => setScreen('balance')}
                      className={`flex flex-col items-center gap-0.5 text-[10px] font-bold px-2 ${
                        screen === 'balance' ? 'text-emerald-600' : 'text-slate-400 hover:text-navy-700'
                      }`}
                    >
                      <CreditCard className="w-5 h-5" />
                      Cards
                    </button>
                    <button
                      onClick={() => setScreen('transfer')}
                      aria-label="Send money"
                      className="-mt-6 flex flex-col items-center gap-1"
                    >
                      <span
                        className={`w-12 h-12 rounded-2xl shadow-card flex items-center justify-center transition ${
                          screen === 'transfer'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-navy-900 hover:bg-emerald-600 text-white'
                        }`}
                      >
                        <Send className="w-5 h-5" />
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          screen === 'transfer' ? 'text-emerald-600' : 'text-slate-500'
                        }`}
                      >
                        Send
                      </span>
                    </button>
                    <button
                      onClick={() => setScreen('history')}
                      className={`flex flex-col items-center gap-0.5 text-[10px] font-bold px-2 ${
                        screen === 'history' ? 'text-emerald-600' : 'text-slate-400 hover:text-navy-700'
                      }`}
                    >
                      <History className="w-5 h-5" />
                      History
                    </button>
                    <button
                      onClick={() => setScreen('profile')}
                      className={`flex flex-col items-center gap-0.5 text-[10px] font-bold px-2 ${
                        screen === 'profile' ? 'text-emerald-600' : 'text-slate-400 hover:text-navy-700'
                      }`}
                    >
                      <User className="w-5 h-5" />
                      Profile
                    </button>
                  </nav>
                )}
              </div>
            </div>

            {/* Mobile/tablet screen selector pill row (all 13 views) */}
            <div className="lg:hidden px-3 py-3 sm:px-0 sm:mt-4 flex gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center bg-slate-50 sm:bg-transparent border-t sm:border-t-0 border-slate-200/80">
              {QUICK_SCREENS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap shrink-0 transition ${
                    screen === item.id
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          {/* Desktop Tip Panel (right) */}
          <aside className="hidden xl:flex flex-col w-64 shrink-0 space-y-4 pt-4">
            <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-soft space-y-3">
              <p className="text-xs font-extrabold text-navy-900">Try these flows</p>
              <ul className="space-y-2 text-[11px] text-slate-600 leading-relaxed">
                <li>• Click <strong>Try Demo</strong> on Welcome to enter the dashboard.</li>
                <li>• Use the eye icon to toggle balance privacy.</li>
                <li>• Tap <strong>Send</strong> to simulate a transfer and watch your balance & ledger update live.</li>
                <li>• Open any transaction and download its simulated receipt.</li>
                <li>• Switch to <strong>Case Study & Docs</strong> above for the UX documentation.</li>
              </ul>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-4 text-[11px] text-emerald-900 space-y-1">
              <p className="font-bold">Demo Concept Disclaimer</p>
              <p className="leading-relaxed">
                Created as an independent student UI/UX project by Surendra Reddy. No real bank APIs, accounts, or transactions are connected.
              </p>
            </div>
          </aside>
        </main>
      )}
    </div>
  );
}
