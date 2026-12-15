/* ==================== FILE: package.json ==================== */
{
  "name": "deshwallet",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port=3000 --host=0.0.0.0",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.120.1",
    "@tailwindcss/vite": "^4.3.3",
    "@vitejs/plugin-react": "^6.1.1",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "tailwindcss": "^4.3.3",
    "typescript": "^7.0.2"
  }
}

/* ==================== FILE: index.html ==================== */
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>deshwallet — Mobile Wallet & Payments</title>
    <meta name="description" content="Mobile wallet and instant digital payments app connected to Supabase." />
    <meta property="og:title" content="deshwallet — Mobile Wallet & Payments" />
    <meta property="og:description" content="Mobile wallet and instant digital payments app connected to Supabase." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#F6F7F9] text-slate-900 antialiased dark:bg-[#0B0F14] dark:text-slate-100">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

/* ==================== FILE: src/index.css ==================== */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@layer base {
  :root {
    --font-display: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    --font-body: 'DM Sans', system-ui, -apple-system, sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  }

  body {
    font-family: var(--font-body);
    -webkit-tap-highlight-color: transparent;
  }

  h1, h2, h3, h4, .font-display {
    font-family: var(--font-display);
  }

  .font-mono-num {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

.pb-safe {
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ==================== FILE: src/main.tsx ==================== */
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

/* ==================== FILE: src/types/wallet.ts ==================== */
export type TransactionType = 'send' | 'receive' | 'topup' | 'bill' | 'vault';

export type TransactionStatus = 'completed' | 'pending' | 'failed';

export interface Transaction {
  id: string;
  type: TransactionType;
  title: string;
  counterparty: string;
  handle: string;
  category: string;
  amount: number;
  fee: number;
  status: TransactionStatus;
  reference: string;
  note?: string;
  createdAt: string;
}

export interface Contact {
  id: string;
  name: string;
  handle: string;
  phone: string;
  network: string;
  initials: string;
}

export interface SavingsVault {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  category: string;
}

export interface VirtualCard {
  id: string;
  label: string;
  last4: string;
  fullNumber: string;
  expiry: string;
  cvv: string;
  frozen: boolean;
  monthlyLimit: number;
  spentThisMonth: number;
  network: 'Visa' | 'Mastercard';
}

export interface WalletProfile {
  fullName: string;
  walletTag: string;
  phone: string;
  email: string;
  balance: number;
  currency: 'BDT';
  accountTier: string;
}

export type SupabaseSyncMode =
  | 'checking'
  | 'tables_connected'
  | 'auth_metadata'
  | 'local_preview';

export interface WalletSnapshot {
  profile: WalletProfile;
  transactions: Transaction[];
  contacts: Contact[];
  vaults: SavingsVault[];
  cards: VirtualCard[];
}

export type ActiveTab = 'home' | 'cards' | 'history' | 'profile';

export type ActiveSheet =
  | null
  | 'send'
  | 'topup'
  | 'bills'
  | 'request'
  | 'new_vault'
  | 'auth'
  | 'sql_setup';

/* ==================== FILE: src/utils/format.ts ==================== */
export function formatBDT(amount: number, hidden = false): string {
  if (hidden) {
    return '৳ ••••••';
  }
  const abs = Math.abs(amount);
  const formatted = new Intl.NumberFormat('en-BD', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs);
  return `${amount < 0 ? '-' : ''}৳${formatted}`;
}

export function formatCompactBDT(amount: number, hidden = false): string {
  if (hidden) {
    return '৳••••';
  }
  return `৳${new Intl.NumberFormat('en-BD', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function formatRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return 'Recently';
  }

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dateStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round(
    (todayStart.getTime() - dateStart.getTime()) / (1000 * 60 * 60 * 24)
  );

  const timeStr = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  if (diffDays === 0) {
    return `Today, ${timeStr}`;
  }
  if (diffDays === 1) {
    return `Yesterday, ${timeStr}`;
  }
  return (
    date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }) + `, ${timeStr}`
  );
}

export function generateReference(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `DW-${num}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DW';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/* ==================== FILE: src/lib/supabase.ts ==================== */
import { createClient } from '@supabase/supabase-js';

function normalizeSupabaseUrl(rawUrl: string): string {
  return rawUrl
    .trim()
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/+$/, '');
}

const DEFAULT_SUPABASE_URL = 'https://lspeqocmqtjnoghnobiy.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_Ntzoh0L8rLPO252TOsmscQ_k0KXUeLF';

export const SUPABASE_PROJECT_URL = normalizeSupabaseUrl(
  import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL
);

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || DEFAULT_SUPABASE_KEY;

export const supabase = createClient(SUPABASE_PROJECT_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export const SUPABASE_SCHEMA_SQL = `-- Run this in your Supabase SQL Editor to enable full Postgres table sync for deshwallet
create extension if not exists "pgcrypto";

create table if not exists public.wallets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade unique not null,
  full_name text not null default 'Tahmid Hasan',
  wallet_tag text not null default '@tahmid',
  phone text not null default '+880 1711-000000',
  balance numeric(14, 2) not null default 48250.00,
  currency text not null default 'BDT',
  account_tier text not null default 'Verified Personal',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  type text not null check (type in ('send', 'receive', 'topup', 'bill', 'vault')),
  title text not null,
  counterparty text not null,
  handle text not null default '',
  category text not null default 'Transfer',
  amount numeric(14, 2) not null,
  fee numeric(10, 2) not null default 0,
  status text not null default 'completed',
  reference text not null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.savings_vaults (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  target_amount numeric(14, 2) not null,
  current_amount numeric(14, 2) not null default 0,
  category text not null default 'Goal',
  created_at timestamptz not null default now()
);

create table if not exists public.virtual_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  label text not null,
  last4 text not null,
  full_number text not null,
  expiry text not null,
  cvv text not null,
  frozen boolean not null default false,
  monthly_limit numeric(14, 2) not null default 100000,
  spent_this_month numeric(14, 2) not null default 0,
  network text not null default 'Visa',
  created_at timestamptz not null default now()
);

alter table public.wallets enable row level security;
alter table public.transactions enable row level security;
alter table public.savings_vaults enable row level security;
alter table public.virtual_cards enable row level security;

create policy "Users manage own wallet" on public.wallets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own transactions" on public.transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own vaults" on public.savings_vaults
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own cards" on public.virtual_cards
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);`;

/* ==================== FILE: src/hooks/useWalletStore.ts ==================== */
import { useCallback, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type {
  Contact,
  SavingsVault,
  SupabaseSyncMode,
  Transaction,
  VirtualCard,
  WalletProfile,
  WalletSnapshot,
} from '../types/wallet';
import { generateReference, getInitials } from '../utils/format';

const STORAGE_KEY = 'deshwallet_snapshot_v1';

function buildInitialSnapshot(overrides?: Partial<WalletProfile>): WalletSnapshot {
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3600 * 1000).toISOString();

  const contacts: Contact[] = [
    {
      id: 'c-1',
      name: 'Nusrat Jahan',
      handle: '@nusrat.j',
      phone: '+880 1712-448910',
      network: 'deshwallet',
      initials: 'NJ',
    },
    {
      id: 'c-2',
      name: 'Rafiqul Islam',
      handle: '@rafiq.dev',
      phone: '+880 1819-302944',
      network: 'bKash',
      initials: 'RI',
    },
    {
      id: 'c-3',
      name: 'Farhana Karim',
      handle: '@farhana.k',
      phone: '+880 1911-784512',
      network: 'deshwallet',
      initials: 'FK',
    },
    {
      id: 'c-4',
      name: 'Arif Chowdhury',
      handle: '@arif.c',
      phone: '+880 1675-992104',
      network: 'Nagad',
      initials: 'AC',
    },
    {
      id: 'c-5',
      name: 'Mehnaz Rahman',
      handle: '@mehnaz.r',
      phone: '+880 1755-618203',
      network: 'City Bank',
      initials: 'MR',
    },
  ];

  const transactions: Transaction[] = [
    {
      id: 'tx-1',
      type: 'receive',
      title: 'Freelance Retainer',
      counterparty: 'Northstar Studio Dhaka',
      handle: '@northstar.bd',
      category: 'Income',
      amount: 32500,
      fee: 0,
      status: 'completed',
      reference: 'DW-904812',
      note: 'December design milestone',
      createdAt: hoursAgo(3),
    },
    {
      id: 'tx-2',
      type: 'bill',
      title: 'DESCO Postpaid Electricity',
      counterparty: 'DESCO Dhaka',
      handle: 'Meter 4092817',
      category: 'Utilities',
      amount: 2480,
      fee: 0,
      status: 'completed',
      reference: 'DW-904651',
      note: 'Banani Block C bill',
      createdAt: hoursAgo(9),
    },
    {
      id: 'tx-3',
      type: 'send',
      title: 'Dinner Split',
      counterparty: 'Nusrat Jahan',
      handle: '@nusrat.j',
      category: 'Transfer',
      amount: 1450,
      fee: 0,
      status: 'completed',
      reference: 'DW-903920',
      note: 'Dhanmondi cafe split',
      createdAt: hoursAgo(27),
    },
    {
      id: 'tx-4',
      type: 'bill',
      title: 'Grameenphone FlexiPlan',
      counterparty: 'Grameenphone',
      handle: '+880 1711-842091',
      category: 'Mobile Top-up',
      amount: 499,
      fee: 0,
      status: 'completed',
      reference: 'DW-902114',
      note: '30-day 25GB pack',
      createdAt: hoursAgo(52),
    },
    {
      id: 'tx-5',
      type: 'topup',
      title: 'City Bank Instant Add',
      counterparty: 'Citytouch Account ••4419',
      handle: 'NPSB Instant',
      category: 'Add Money',
      amount: 15000,
      fee: 0,
      status: 'completed',
      reference: 'DW-901008',
      createdAt: hoursAgo(76),
    },
    {
      id: 'tx-6',
      type: 'vault',
      title: 'Moved to Emergency Reserve',
      counterparty: 'Emergency Reserve Vault',
      handle: 'Savings Vault',
      category: 'Savings',
      amount: 5000,
      fee: 0,
      status: 'completed',
      reference: 'DW-900431',
      createdAt: hoursAgo(102),
    },
  ];

  const vaults: SavingsVault[] = [
    {
      id: 'v-1',
      name: 'Emergency Reserve',
      targetAmount: 100000,
      currentAmount: 42500,
      category: 'Safety Net',
    },
    {
      id: 'v-2',
      name: 'Sylhet Retreat',
      targetAmount: 35000,
      currentAmount: 18500,
      category: 'Travel',
    },
  ];

  const cards: VirtualCard[] = [
    {
      id: 'card-1',
      label: 'deshwallet Everyday',
      last4: '4829',
      fullNumber: '4532 8910 3314 4829',
      expiry: '09/29',
      cvv: '742',
      frozen: false,
      monthlyLimit: 120000,
      spentThisMonth: 18450,
      network: 'Visa',
    },
    {
      id: 'card-2',
      label: 'Online Subscriptions',
      last4: '9104',
      fullNumber: '5412 7701 6620 9104',
      expiry: '11/28',
      cvv: '318',
      frozen: false,
      monthlyLimit: 25000,
      spentThisMonth: 4290,
      network: 'Mastercard',
    },
  ];

  return {
    profile: {
      fullName: 'Tahmid Hasan',
      walletTag: '@tahmid',
      phone: '+880 1711-842091',
      email: 'tahmid@deshwallet.app',
      balance: 48250,
      currency: 'BDT',
      accountTier: 'Verified Personal',
      ...overrides,
    },
    transactions,
    contacts,
    vaults,
    cards,
  };
}

function loadLocalSnapshot(): WalletSnapshot {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WalletSnapshot;
      if (parsed && parsed.profile && Array.isArray(parsed.transactions)) {
        return parsed;
      }
    }
  } catch {
    // ignore corrupted cache
  }
  return buildInitialSnapshot();
}

function saveLocalSnapshot(snapshot: WalletSnapshot) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // ignore storage quota errors
  }
}

export function useWalletStore() {
  const [snapshot, setSnapshot] = useState<WalletSnapshot>(() => loadLocalSnapshot());
  const [user, setUser] = useState<User | null>(null);
  const [syncMode, setSyncMode] = useState<SupabaseSyncMode>('checking');
  const [tablesAvailable, setTablesAvailable] = useState<boolean | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const probeTables = useCallback(async (): Promise<boolean> => {
    try {
      const { error } = await supabase.from('wallets').select('id').limit(1);
      if (error && (error.code === 'PGRST205' || error.code === '42P01')) {
        setTablesAvailable(false);
        return false;
      }
      setTablesAvailable(true);
      return true;
    } catch {
      setTablesAvailable(false);
      return false;
    }
  }, []);

  const hydrateFromSupabase = useCallback(
    async (activeUser: User | null) => {
      setIsSyncing(true);
      setSyncError(null);

      const hasTables = await probeTables();

      if (!activeUser) {
        setSyncMode('local_preview');
        setIsSyncing(false);
        return;
      }

      if (hasTables) {
        try {
          const [walletRes, txRes, vaultRes, cardRes] = await Promise.all([
            supabase.from('wallets').select('*').eq('user_id', activeUser.id).maybeSingle(),
            supabase
              .from('transactions')
              .select('*')
              .eq('user_id', activeUser.id)
              .order('created_at', { ascending: false })
              .limit(100),
            supabase
              .from('savings_vaults')
              .select('*')
              .eq('user_id', activeUser.id)
              .order('created_at', { ascending: true }),
            supabase
              .from('virtual_cards')
              .select('*')
              .eq('user_id', activeUser.id)
              .order('created_at', { ascending: true }),
          ]);

          if (walletRes.data) {
            const w = walletRes.data;
            const next: WalletSnapshot = {
              profile: {
                fullName: w.full_name || activeUser.user_metadata?.full_name || 'deshwallet User',
                walletTag:
                  w.wallet_tag ||
                  `@${(activeUser.email || 'user').split('@')[0].replace(/[^a-z0-9]/gi, '')}`,
                phone: w.phone || activeUser.user_metadata?.phone || '+880 1711-000000',
                email: activeUser.email || '',
                balance: Number(w.balance ?? 0),
                currency: 'BDT',
                accountTier: w.account_tier || 'Verified Personal',
              },
              transactions: (txRes.data || []).map((row) => ({
                id: String(row.id),
                type: row.type,
                title: row.title,
                counterparty: row.counterparty,
                handle: row.handle || '',
                category: row.category || 'Transfer',
                amount: Number(row.amount),
                fee: Number(row.fee || 0),
                status: row.status || 'completed',
                reference: row.reference,
                note: row.note || undefined,
                createdAt: row.created_at,
              })),
              vaults: (vaultRes.data || []).map((v) => ({
                id: String(v.id),
                name: v.name,
                targetAmount: Number(v.target_amount),
                currentAmount: Number(v.current_amount),
                category: v.category || 'Goal',
              })),
              cards: (cardRes.data || []).map((c) => ({
                id: String(c.id),
                label: c.label,
                last4: c.last4,
                fullNumber: c.full_number,
                expiry: c.expiry,
                cvv: c.cvv,
                frozen: Boolean(c.frozen),
                monthlyLimit: Number(c.monthly_limit),
                spentThisMonth: Number(c.spent_this_month),
                network: c.network === 'Mastercard' ? 'Mastercard' : 'Visa',
              })),
              contacts: loadLocalSnapshot().contacts,
            };
            setSnapshot(next);
            saveLocalSnapshot(next);
            setSyncMode('tables_connected');
            setIsSyncing(false);
            return;
          }

          const starter = buildInitialSnapshot({
            fullName: activeUser.user_metadata?.full_name || 'deshwallet User',
            email: activeUser.email || '',
            phone: activeUser.user_metadata?.phone || '+880 1711-842091',
            walletTag: `@${(activeUser.email || 'user').split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase()}`,
          });

          await supabase.from('wallets').insert({
            user_id: activeUser.id,
            full_name: starter.profile.fullName,
            wallet_tag: starter.profile.walletTag,
            phone: starter.profile.phone,
            balance: starter.profile.balance,
            currency: 'BDT',
            account_tier: starter.profile.accountTier,
          });

          await supabase.from('transactions').insert(
            starter.transactions.map((t) => ({
              user_id: activeUser.id,
              type: t.type,
              title: t.title,
              counterparty: t.counterparty,
              handle: t.handle,
              category: t.category,
              amount: t.amount,
              fee: t.fee,
              status: t.status,
              reference: t.reference,
              note: t.note || null,
              created_at: t.createdAt,
            }))
          );

          await supabase.from('savings_vaults').insert(
            starter.vaults.map((v) => ({
              user_id: activeUser.id,
              name: v.name,
              target_amount: v.targetAmount,
              current_amount: v.currentAmount,
              category: v.category,
            }))
          );

          await supabase.from('virtual_cards').insert(
            starter.cards.map((c) => ({
              user_id: activeUser.id,
              label: c.label,
              last4: c.last4,
              full_number: c.fullNumber,
              expiry: c.expiry,
              cvv: c.cvv,
              frozen: c.frozen,
              monthly_limit: c.monthlyLimit,
              spent_this_month: c.spentThisMonth,
              network: c.network,
            }))
          );

          setSnapshot(starter);
          saveLocalSnapshot(starter);
          setSyncMode('tables_connected');
          setIsSyncing(false);
          return;
        } catch (err) {
          setSyncError(err instanceof Error ? err.message : 'Failed to sync Supabase tables');
        }
      }

      const metaSnapshot = activeUser.user_metadata?.deshwallet_state as WalletSnapshot | undefined;
      if (metaSnapshot && metaSnapshot.profile) {
        setSnapshot(metaSnapshot);
        saveLocalSnapshot(metaSnapshot);
      } else {
        const seeded = buildInitialSnapshot({
          fullName: activeUser.user_metadata?.full_name || 'Tahmid Hasan',
          email: activeUser.email || '',
          phone: activeUser.user_metadata?.phone || '+880 1711-842091',
          walletTag: `@${(activeUser.email || 'user').split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase()}`,
        });
        setSnapshot(seeded);
        saveLocalSnapshot(seeded);
        await supabase.auth.updateUser({
          data: { deshwallet_state: seeded },
        });
      }

      setSyncMode('auth_metadata');
      setIsSyncing(false);
    },
    [probeTables]
  );

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const sessionUser = data.session?.user ?? null;
      setUser(sessionUser);
      hydrateFromSupabase(sessionUser);
    });

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      hydrateFromSupabase(nextUser);
    });

    return () => {
      mounted = false;
      authSub.subscription.unsubscribe();
    };
  }, [hydrateFromSupabase]);

  const persistSnapshot = useCallback(
    async (
      next: WalletSnapshot,
      newTransaction?: Transaction,
      updatedVault?: SavingsVault,
      updatedCard?: VirtualCard
    ) => {
      setSnapshot(next);
      saveLocalSnapshot(next);

      if (!user) return;

      if (syncMode === 'tables_connected' && tablesAvailable) {
        try {
          await supabase
            .from('wallets')
            .update({
              balance: next.profile.balance,
              updated_at: new Date().toISOString(),
            })
            .eq('user_id', user.id);

          if (newTransaction) {
            await supabase.from('transactions').insert({
              user_id: user.id,
              type: newTransaction.type,
              title: newTransaction.title,
              counterparty: newTransaction.counterparty,
              handle: newTransaction.handle,
              category: newTransaction.category,
              amount: newTransaction.amount,
              fee: newTransaction.fee,
              status: newTransaction.status,
              reference: newTransaction.reference,
              note: newTransaction.note || null,
              created_at: newTransaction.createdAt,
            });
          }

          if (updatedVault) {
            const existsInDb = /^[0-9a-f-]{36}$/i.test(updatedVault.id);
            if (existsInDb) {
              await supabase
                .from('savings_vaults')
                .update({ current_amount: updatedVault.currentAmount })
                .eq('id', updatedVault.id)
                .eq('user_id', user.id);
            } else {
              await supabase.from('savings_vaults').insert({
                user_id: user.id,
                name: updatedVault.name,
                target_amount: updatedVault.targetAmount,
                current_amount: updatedVault.currentAmount,
                category: updatedVault.category,
              });
            }
          }

          if (updatedCard) {
            await supabase
              .from('virtual_cards')
              .update({
                frozen: updatedCard.frozen,
                monthly_limit: updatedCard.monthlyLimit,
              })
              .eq('id', updatedCard.id)
              .eq('user_id', user.id);
          }
        } catch (err) {
          setSyncError(err instanceof Error ? err.message : 'Cloud sync warning');
        }
      } else {
        await supabase.auth.updateUser({
          data: { deshwallet_state: next },
        });
      }
    },
    [syncMode, tablesAvailable, user]
  );

  const sendMoney = useCallback(
    async (params: {
      recipientName: string;
      recipientHandle: string;
      amount: number;
      note?: string;
    }) => {
      const { recipientName, recipientHandle, amount, note } = params;
      if (amount <= 0) throw new Error('Enter a valid amount greater than ৳0.');
      if (amount > snapshot.profile.balance) {
        throw new Error('Insufficient wallet balance for this transfer.');
      }

      const tx: Transaction = {
        id: crypto.randomUUID ? crypto.randomUUID() : `tx-${Date.now()}`,
        type: 'send',
        title: `Sent to ${recipientName}`,
        counterparty: recipientName,
        handle: recipientHandle,
        category: 'Transfer',
        amount,
        fee: 0,
        status: 'completed',
        reference: generateReference(),
        note: note?.trim() || undefined,
        createdAt: new Date().toISOString(),
      };

      const existingContact = snapshot.contacts.some(
        (c) => c.handle.toLowerCase() === recipientHandle.toLowerCase()
      );
      const nextContacts = existingContact
        ? snapshot.contacts
        : [
            {
              id: `c-${Date.now()}`,
              name: recipientName,
              handle: recipientHandle,
              phone: recipientHandle.startsWith('+880') ? recipientHandle : '+880 1700-000000',
              network: 'deshwallet',
              initials: getInitials(recipientName),
            },
            ...snapshot.contacts,
          ].slice(0, 12);

      const next: WalletSnapshot = {
        ...snapshot,
        profile: {
          ...snapshot.profile,
          balance: Number((snapshot.profile.balance - amount).toFixed(2)),
        },
        transactions: [tx, ...snapshot.transactions],
        contacts: nextContacts,
      };

      await persistSnapshot(next, tx);
      return tx;
    },
    [persistSnapshot, snapshot]
  );

  const addMoney = useCallback(
    async (params: { sourceLabel: string; handle: string; amount: number }) => {
      const { sourceLabel, handle, amount } = params;
      if (amount <= 0) throw new Error('Enter an amount greater than ৳0.');

      const tx: Transaction = {
        id: crypto.randomUUID ? crypto.randomUUID() : `tx-${Date.now()}`,
        type: 'topup',
        title: `Added from ${sourceLabel}`,
        counterparty: sourceLabel,
        handle,
        category: 'Add Money',
        amount,
        fee: 0,
        status: 'completed',
        reference: generateReference(),
        createdAt: new Date().toISOString(),
      };

      const next: WalletSnapshot = {
        ...snapshot,
        profile: {
          ...snapshot.profile,
          balance: Number((snapshot.profile.balance + amount).toFixed(2)),
        },
        transactions: [tx, ...snapshot.transactions],
      };

      await persistSnapshot(next, tx);
      return tx;
    },
    [persistSnapshot, snapshot]
  );

  const payBill = useCallback(
    async (params: {
      billerName: string;
      accountNumber: string;
      category: string;
      amount: number;
    }) => {
      const { billerName, accountNumber, category, amount } = params;
      if (amount <= 0) throw new Error('Enter a valid bill amount.');
      if (amount > snapshot.profile.balance) {
        throw new Error('Insufficient balance to pay this bill.');
      }

      const tx: Transaction = {
        id: crypto.randomUUID ? crypto.randomUUID() : `tx-${Date.now()}`,
        type: 'bill',
        title: `${billerName}`,
        counterparty: billerName,
        handle: accountNumber,
        category,
        amount,
        fee: 0,
        status: 'completed',
        reference: generateReference(),
        createdAt: new Date().toISOString(),
      };

      const next: WalletSnapshot = {
        ...snapshot,
        profile: {
          ...snapshot.profile,
          balance: Number((snapshot.profile.balance - amount).toFixed(2)),
        },
        transactions: [tx, ...snapshot.transactions],
      };

      await persistSnapshot(next, tx);
      return tx;
    },
    [persistSnapshot, snapshot]
  );

  const receiveInstantPayment = useCallback(
    async (params: { fromName: string; fromHandle: string; amount: number; note?: string }) => {
      const { fromName, fromHandle, amount, note } = params;
      if (amount <= 0) throw new Error('Enter a valid amount.');

      const tx: Transaction = {
        id: crypto.randomUUID ? crypto.randomUUID() : `tx-${Date.now()}`,
        type: 'receive',
        title: `Received from ${fromName}`,
        counterparty: fromName,
        handle: fromHandle,
        category: 'Income',
        amount,
        fee: 0,
        status: 'completed',
        reference: generateReference(),
        note: note?.trim() || undefined,
        createdAt: new Date().toISOString(),
      };

      const next: WalletSnapshot = {
        ...snapshot,
        profile: {
          ...snapshot.profile,
          balance: Number((snapshot.profile.balance + amount).toFixed(2)),
        },
        transactions: [tx, ...snapshot.transactions],
      };

      await persistSnapshot(next, tx);
      return tx;
    },
    [persistSnapshot, snapshot]
  );

  const transferVault = useCallback(
    async (params: { vaultId: string; amount: number; direction: 'deposit' | 'withdraw' }) => {
      const { vaultId, amount, direction } = params;
      const targetVault = snapshot.vaults.find((v) => v.id === vaultId);
      if (!targetVault) throw new Error('Savings vault not found.');
      if (amount <= 0) throw new Error('Enter an amount greater than ৳0.');

      if (direction === 'deposit' && amount > snapshot.profile.balance) {
        throw new Error('Insufficient main wallet balance.');
      }
      if (direction === 'withdraw' && amount > targetVault.currentAmount) {
        throw new Error('Amount exceeds vault savings balance.');
      }

      const deltaBalance = direction === 'deposit' ? -amount : amount;
      const updatedVault: SavingsVault = {
        ...targetVault,
        currentAmount: Number(
          (targetVault.currentAmount + (direction === 'deposit' ? amount : -amount)).toFixed(2)
        ),
      };

      const tx: Transaction = {
        id: crypto.randomUUID ? crypto.randomUUID() : `tx-${Date.now()}`,
        type: direction === 'deposit' ? 'vault' : 'receive',
        title:
          direction === 'deposit'
            ? `Saved to ${targetVault.name}`
            : `Withdrawn from ${targetVault.name}`,
        counterparty: targetVault.name,
        handle: 'Savings Vault',
        category: 'Savings',
        amount,
        fee: 0,
        status: 'completed',
        reference: generateReference(),
        createdAt: new Date().toISOString(),
      };

      const next: WalletSnapshot = {
        ...snapshot,
        profile: {
          ...snapshot.profile,
          balance: Number((snapshot.profile.balance + deltaBalance).toFixed(2)),
        },
        vaults: snapshot.vaults.map((v) => (v.id === vaultId ? updatedVault : v)),
        transactions: [tx, ...snapshot.transactions],
      };

      await persistSnapshot(next, tx, updatedVault);
      return tx;
    },
    [persistSnapshot, snapshot]
  );

  const createVault = useCallback(
    async (params: { name: string; targetAmount: number; category: string }) => {
      const newVault: SavingsVault = {
        id: crypto.randomUUID ? crypto.randomUUID() : `v-${Date.now()}`,
        name: params.name.trim(),
        targetAmount: params.targetAmount,
        currentAmount: 0,
        category: params.category || 'Goal',
      };

      const next: WalletSnapshot = {
        ...snapshot,
        vaults: [...snapshot.vaults, newVault],
      };

      await persistSnapshot(next, undefined, newVault);
      return newVault;
    },
    [persistSnapshot, snapshot]
  );

  const toggleCardFreeze = useCallback(
    async (cardId: string) => {
      let updatedCard: VirtualCard | undefined;
      const nextCards = snapshot.cards.map((card) => {
        if (card.id !== cardId) return card;
        updatedCard = { ...card, frozen: !card.frozen };
        return updatedCard;
      });
      const next: WalletSnapshot = { ...snapshot, cards: nextCards };
      await persistSnapshot(next, undefined, undefined, updatedCard);
    },
    [persistSnapshot, snapshot]
  );

  const updateCardLimit = useCallback(
    async (cardId: string, monthlyLimit: number) => {
      let updatedCard: VirtualCard | undefined;
      const nextCards = snapshot.cards.map((card) => {
        if (card.id !== cardId) return card;
        updatedCard = { ...card, monthlyLimit };
        return updatedCard;
      });
      const next: WalletSnapshot = { ...snapshot, cards: nextCards };
      await persistSnapshot(next, undefined, undefined, updatedCard);
    },
    [persistSnapshot, snapshot]
  );

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }, []);

  const signUpWithEmail = useCallback(
    async (email: string, password: string, fullName: string, phone: string) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
          },
        },
      });
      if (error) throw error;
      return data;
    },
    []
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSyncMode('local_preview');
  }, []);

  const recheckSupabaseSchema = useCallback(async () => {
    await hydrateFromSupabase(user);
  }, [hydrateFromSupabase, user]);

  const resetDemoData = useCallback(async () => {
    const fresh = buildInitialSnapshot(
      user
        ? {
            fullName: user.user_metadata?.full_name || 'Tahmid Hasan',
            email: user.email || '',
          }
        : undefined
    );
    await persistSnapshot(fresh);
  }, [persistSnapshot, user]);

  return {
    snapshot,
    user,
    syncMode,
    tablesAvailable,
    syncError,
    isSyncing,
    sendMoney,
    addMoney,
    payBill,
    receiveInstantPayment,
    transferVault,
    createVault,
    toggleCardFreeze,
    updateCardLimit,
    signInWithEmail,
    signUpWithEmail,
    signOut,
    recheckSupabaseSchema,
    resetDemoData,
  };
}

/* ==================== FILE: src/components/BottomSheet.tsx ==================== */
import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}

export function BottomSheet({
  open,
  title,
  subtitle,
  onClose,
  children,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-lg max-h-[90dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="sm:hidden pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        <div className="px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="min-w-0">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  );
}

/* ==================== FILE: src/components/TransactionRow.tsx ==================== */
import {
  ArrowDownLeft,
  ArrowUpRight,
  PiggyBank,
  Plus,
  Receipt,
} from 'lucide-react';
import type { Transaction } from '../types/wallet';
import { formatBDT, formatRelativeTime } from '../utils/format';

interface TransactionRowProps {
  transaction: Transaction;
  hideBalances: boolean;
  onSelect: (tx: Transaction) => void;
}

export function TransactionRow({
  transaction,
  hideBalances,
  onSelect,
}: TransactionRowProps) {
  const isIncoming =
    transaction.type === 'receive' ||
    transaction.type === 'topup' ||
    (transaction.type === 'vault' && transaction.title.startsWith('Withdrawn'));

  const Icon =
    transaction.type === 'receive'
      ? ArrowDownLeft
      : transaction.type === 'topup'
        ? Plus
        : transaction.type === 'bill'
          ? Receipt
          : transaction.type === 'vault'
            ? PiggyBank
            : ArrowUpRight;

  const iconBg = isIncoming
    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
    : transaction.type === 'bill'
      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

  return (
    <button
      type="button"
      onClick={() => onSelect(transaction)}
      className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 active:bg-slate-100 dark:active:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-inset"
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}
        aria-hidden="true"
      >
        <Icon className="w-[18px] h-[18px]" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-medium text-slate-900 dark:text-slate-100 truncate">
          {transaction.title}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
          <span>{transaction.category}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span>{formatRelativeTime(transaction.createdAt)}</span>
        </p>
      </div>

      <div className="text-right shrink-0 pl-2">
        <p
          className={`font-mono-num text-[15px] font-semibold ${
            isIncoming
              ? 'text-emerald-700 dark:text-emerald-400'
              : 'text-slate-900 dark:text-slate-100'
          }`}
        >
          {hideBalances
            ? '৳ ••••'
            : `${isIncoming ? '+' : '-'}${formatBDT(transaction.amount)}`}
        </p>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 capitalize mt-0.5">
          {transaction.status}
        </p>
      </div>
    </button>
  );
}

/* ==================== FILE: src/components/TransactionReceiptModal.tsx ==================== */
import { CheckCircle2, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import type { Transaction } from '../types/wallet';
import { formatBDT, formatRelativeTime } from '../utils/format';
import { BottomSheet } from './BottomSheet';

interface TransactionReceiptModalProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export function TransactionReceiptModal({
  transaction,
  onClose,
}: TransactionReceiptModalProps) {
  const [copiedRef, setCopiedRef] = useState(false);

  if (!transaction) return null;

  const isIncoming =
    transaction.type === 'receive' ||
    transaction.type === 'topup' ||
    (transaction.type === 'vault' && transaction.title.startsWith('Withdrawn'));

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(transaction.reference);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <BottomSheet
      open={Boolean(transaction)}
      title="Transaction Receipt"
      subtitle={`${transaction.category} · ${formatRelativeTime(transaction.createdAt)}`}
      onClose={onClose}
    >
      <div className="space-y-5">
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 p-5 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span className="capitalize">{transaction.status}</span>
          </div>
          <p
            className={`font-mono-num text-3xl font-bold mt-2 ${
              isIncoming
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-slate-900 dark:text-slate-100'
            }`}
          >
            {isIncoming ? '+' : '-'}
            {formatBDT(transaction.amount)}
          </p>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mt-1">
            {transaction.title}
          </p>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
          <div className="py-3 flex items-center justify-between gap-4">
            <span className="text-slate-500 dark:text-slate-400">Counterparty</span>
            <span className="font-medium text-slate-900 dark:text-slate-100 text-right">
              {transaction.counterparty}
            </span>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <span className="text-slate-500 dark:text-slate-400">Account / Handle</span>
            <span className="font-mono-num text-slate-900 dark:text-slate-100 text-right">
              {transaction.handle || '—'}
            </span>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <span className="text-slate-500 dark:text-slate-400">Transfer Fee</span>
            <span className="font-mono-num text-slate-900 dark:text-slate-100">
              {formatBDT(transaction.fee)}
            </span>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <span className="text-slate-500 dark:text-slate-400">Reference ID</span>
            <button
              type="button"
              onClick={handleCopyRef}
              className="inline-flex items-center gap-1.5 font-mono-num text-emerald-700 dark:text-emerald-400 font-medium min-h-[36px]"
            >
              <span>{transaction.reference}</span>
              {copiedRef ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
          {transaction.note && (
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-slate-400">Note</span>
              <span className="text-slate-900 dark:text-slate-100 text-right">
                {transaction.note}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Done
        </button>
      </div>
    </BottomSheet>
  );
}

/* ==================== FILE: src/components/HomeView.tsx ==================== */
import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  PiggyBank,
  Plus,
  QrCode,
  Receipt,
  Send,
} from 'lucide-react';
import type {
  ActiveSheet,
  ActiveTab,
  Contact,
  SavingsVault,
  Transaction,
  WalletProfile,
} from '../types/wallet';
import { formatBDT, formatCompactBDT } from '../utils/format';
import { TransactionRow } from './TransactionRow';

interface HomeViewProps {
  profile: WalletProfile;
  transactions: Transaction[];
  contacts: Contact[];
  vaults: SavingsVault[];
  hideBalances: boolean;
  onToggleHideBalances: () => void;
  onOpenSheet: (sheet: ActiveSheet, contact?: Contact) => void;
  onNavigateTab: (tab: ActiveTab) => void;
  onSelectTransaction: (tx: Transaction) => void;
}

export function HomeView({
  profile,
  transactions,
  contacts,
  vaults,
  hideBalances,
  onToggleHideBalances,
  onOpenSheet,
  onNavigateTab,
  onSelectTransaction,
}: HomeViewProps) {
  const [copiedTag, setCopiedTag] = useState(false);

  const recentTransactions = transactions.slice(0, 6);

  const monthInflow = transactions
    .filter((t) => t.type === 'receive' || t.type === 'topup')
    .reduce((acc, t) => acc + t.amount, 0);

  const monthOutflow = transactions
    .filter((t) => t.type === 'send' || t.type === 'bill')
    .reduce((acc, t) => acc + t.amount, 0);

  const handleCopyTag = async () => {
    try {
      await navigator.clipboard.writeText(profile.walletTag);
      setCopiedTag(true);
      setTimeout(() => setCopiedTag(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 space-y-6">
        <section
          aria-label="Wallet balance overview"
          className="relative overflow-hidden rounded-3xl bg-[#0D1F1A] text-white p-6 sm:p-7 shadow-sm border border-emerald-900/40"
        >
          <div
            className="pointer-events-none absolute -right-14 -top-14 w-56 h-56 rounded-full bg-emerald-500/15 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-wide text-emerald-200/80">
                Available Balance · {profile.currency}
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums">
                  {formatBDT(profile.balance, hideBalances)}
                </h1>
                <button
                  type="button"
                  onClick={onToggleHideBalances}
                  aria-label={hideBalances ? 'Show balance' : 'Hide balance'}
                  className="min-w-[44px] min-h-[44px] -my-2 flex items-center justify-center rounded-full text-emerald-200/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  {hideBalances ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenSheet('request')}
              aria-label="Show wallet QR code"
              className="min-w-[44px] min-h-[44px] px-3 rounded-2xl bg-white/10 hover:bg-white/15 flex items-center gap-2 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden sm:inline">My QR</span>
            </button>
          </div>

          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs text-emerald-100/80">
            <div className="flex items-center gap-2 min-w-0">
              <span className="truncate">{profile.fullName}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleCopyTag}
                className="inline-flex items-center gap-1.5 font-mono-num text-emerald-300 hover:text-white transition-colors min-h-[32px]"
              >
                <span>{profile.walletTag}</span>
                {copiedTag ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center gap-4 tabular-nums">
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <ArrowDownLeft className="w-3.5 h-3.5" />
                In {formatCompactBDT(monthInflow, hideBalances)}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <ArrowUpRight className="w-3.5 h-3.5" />
                Out {formatCompactBDT(monthOutflow, hideBalances)}
              </span>
            </div>
          </div>
        </section>

        <section aria-label="Quick actions" className="grid grid-cols-4 gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenSheet('send')}
            className="min-h-[80px] rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-3 flex flex-col items-center justify-center gap-2 hover:border-emerald-500/50 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center">
              <Send className="w-[18px] h-[18px]" />
            </div>
            <span className="text-xs font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
              Send
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenSheet('topup')}
            className="min-h-[80px] rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-3 flex flex-col items-center justify-center gap-2 hover:border-emerald-500/50 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 flex items-center justify-center">
              <Plus className="w-[18px] h-[18px]" />
            </div>
            <span className="text-xs font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
              Add Money
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenSheet('bills')}
            className="min-h-[80px] rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-3 flex flex-col items-center justify-center gap-2 hover:border-emerald-500/50 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 flex items-center justify-center">
              <Receipt className="w-[18px] h-[18px]" />
            </div>
            <span className="text-xs font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
              Pay Bills
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenSheet('request')}
            className="min-h-[80px] rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-3 flex flex-col items-center justify-center gap-2 hover:border-emerald-500/50 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 flex items-center justify-center">
              <QrCode className="w-[18px] h-[18px]" />
            </div>
            <span className="text-xs font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
              Request
            </span>
          </button>
        </section>

        <section
          aria-label="Quick send contacts"
          className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Quick Send
            </h2>
            <button
              type="button"
              onClick={() => onOpenSheet('send')}
              className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline min-h-[36px] px-1 whitespace-nowrap"
            >
              New transfer
            </button>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                type="button"
                onClick={() => onOpenSheet('send', contact)}
                className="min-w-[72px] py-1.5 flex flex-col items-center gap-1.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 shrink-0"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900 dark:bg-emerald-900/50 text-white dark:text-emerald-200 font-display text-sm font-semibold flex items-center justify-center">
                  {contact.initials}
                </div>
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200 max-w-[68px] truncate">
                  {contact.name.split(' ')[0]}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 max-w-[68px] truncate">
                  {contact.network}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          aria-label="Savings vaults"
          className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <PiggyBank className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                Savings Vaults
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('cards')}
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline min-h-[36px] px-1 whitespace-nowrap"
            >
              <span>Manage</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {vaults.slice(0, 2).map((vault) => {
              const pct = Math.min(
                100,
                Math.round((vault.currentAmount / Math.max(1, vault.targetAmount)) * 100)
              );
              return (
                <button
                  key={vault.id}
                  type="button"
                  onClick={() => onNavigateTab('cards')}
                  className="text-left p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {vault.name}
                    </span>
                    <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                      {pct}%
                    </span>
                  </div>
                  <p className="font-mono-num text-base font-semibold text-slate-900 dark:text-slate-100 mt-1.5">
                    {formatCompactBDT(vault.currentAmount, hideBalances)}
                    <span className="text-xs font-normal text-slate-400 dark:text-slate-500 ml-1">
                      / {formatCompactBDT(vault.targetAmount, hideBalances)}
                    </span>
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <div className="lg:col-span-5">
        <section
          aria-label="Recent transactions"
          className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 overflow-hidden"
        >
          <div className="px-4 sm:px-5 py-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('history')}
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline min-h-[36px] px-1 whitespace-nowrap"
            >
              <span>See all</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No transactions yet. Send or add money to get started.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {recentTransactions.map((tx) => (
                <TransactionRow
                  key={tx.id}
                  transaction={tx}
                  hideBalances={hideBalances}
                  onSelect={onSelectTransaction}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* ==================== FILE: src/components/CardsVaultsView.tsx ==================== */
import { useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  PiggyBank,
  Plus,
  Unlock,
} from 'lucide-react';
import type { ActiveSheet, SavingsVault, VirtualCard } from '../types/wallet';
import { formatBDT, formatCompactBDT } from '../utils/format';

interface CardsVaultsViewProps {
  cards: VirtualCard[];
  vaults: SavingsVault[];
  mainBalance: number;
  hideBalances: boolean;
  onToggleCardFreeze: (cardId: string) => Promise<void>;
  onUpdateCardLimit: (cardId: string, limit: number) => Promise<void>;
  onTransferVault: (params: {
    vaultId: string;
    amount: number;
    direction: 'deposit' | 'withdraw';
  }) => Promise<unknown>;
  onOpenSheet: (sheet: ActiveSheet) => void;
}

export function CardsVaultsView({
  cards,
  vaults,
  mainBalance,
  hideBalances,
  onToggleCardFreeze,
  onUpdateCardLimit,
  onTransferVault,
  onOpenSheet,
}: CardsVaultsViewProps) {
  const [revealedCardId, setRevealedCardId] = useState<string | null>(null);
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [activeVaultId, setActiveVaultId] = useState<string | null>(null);
  const [vaultDirection, setVaultDirection] = useState<'deposit' | 'withdraw'>('deposit');
  const [vaultAmount, setVaultAmount] = useState('1000');
  const [vaultError, setVaultError] = useState<string | null>(null);
  const [busyVaultId, setBusyVaultId] = useState<string | null>(null);

  const handleCopyCard = async (card: VirtualCard) => {
    try {
      await navigator.clipboard.writeText(card.fullNumber.replace(/\s+/g, ''));
      setCopiedCardId(card.id);
      setTimeout(() => setCopiedCardId(null), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const handleVaultSubmit = async (vaultId: string) => {
    setVaultError(null);
    const parsed = Number(vaultAmount);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setVaultError('Enter a valid amount.');
      return;
    }
    setBusyVaultId(vaultId);
    try {
      await onTransferVault({ vaultId, amount: parsed, direction: vaultDirection });
      setActiveVaultId(null);
      setVaultAmount('1000');
    } catch (err) {
      setVaultError(err instanceof Error ? err.message : 'Transfer failed');
    } finally {
      setBusyVaultId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <section className="lg:col-span-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Virtual Cards
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Instant online cards backed by your deshwallet balance
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {cards.map((card) => {
            const isRevealed = revealedCardId === card.id;
            const limitPct = Math.min(
              100,
              Math.round((card.spentThisMonth / Math.max(1, card.monthlyLimit)) * 100)
            );

            return (
              <div
                key={card.id}
                className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 space-y-4"
              >
                <div
                  className={`rounded-2xl p-5 text-white transition-opacity ${
                    card.frozen
                      ? 'bg-slate-700 opacity-85'
                      : card.network === 'Visa'
                        ? 'bg-slate-900'
                        : 'bg-[#0D1F1A]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-white/80">
                      {card.label}
                      {card.frozen ? ' · Frozen' : ''}
                    </span>
                    <span className="font-display text-sm font-bold tracking-wide">
                      {card.network}
                    </span>
                  </div>

                  <p className="font-mono-num text-lg sm:text-xl font-semibold tracking-wider mt-6">
                    {isRevealed ? card.fullNumber : `•••• •••• •••• ${card.last4}`}
                  </p>

                  <div className="mt-5 flex items-center justify-between text-xs text-white/80 font-mono-num">
                    <div className="flex items-center gap-5">
                      <div>
                        <span className="block text-[10px] text-white/50">EXPIRES</span>
                        <span>{card.expiry}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-white/50">CVV</span>
                        <span>{isRevealed ? card.cvv : '•••'}</span>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-white/60" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setRevealedCardId(isRevealed ? null : card.id)}
                    className="min-h-[44px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 text-xs font-medium text-slate-800 dark:text-slate-100 flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    <span>{isRevealed ? 'Hide' : 'Reveal'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyCard(card)}
                    className="min-h-[44px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 text-xs font-medium text-slate-800 dark:text-slate-100 flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    {copiedCardId === card.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>{copiedCardId === card.id ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleCardFreeze(card.id)}
                    className={`min-h-[44px] px-3 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                      card.frozen
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/50 dark:hover:text-rose-300'
                    }`}
                  >
                    {card.frozen ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    <span>{card.frozen ? 'Unfreeze' : 'Freeze'}</span>
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-500 dark:text-slate-400">
                      Monthly spending limit
                    </span>
                    <span className="font-mono-num font-medium text-slate-900 dark:text-slate-100">
                      {formatCompactBDT(card.spentThisMonth, hideBalances)} /{' '}
                      {formatCompactBDT(card.monthlyLimit)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3">
                    <div
                      className="h-full rounded-full bg-emerald-600"
                      style={{ width: `${limitPct}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={250000}
                    step={5000}
                    aria-label={`Monthly limit for ${card.label}`}
                    value={card.monthlyLimit}
                    onChange={(e) => onUpdateCardLimit(card.id, Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="lg:col-span-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Savings Vaults
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Ring-fenced goals · Main wallet: {formatBDT(mainBalance, hideBalances)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenSheet('new_vault')}
            className="min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>New Vault</span>
          </button>
        </div>

        <div className="space-y-3">
          {vaults.map((vault) => {
            const pct = Math.min(
              100,
              Math.round((vault.currentAmount / Math.max(1, vault.targetAmount)) * 100)
            );
            const isExpanded = activeVaultId === vault.id;

            return (
              <div
                key={vault.id}
                className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <PiggyBank className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {vault.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {vault.category} · {pct}% funded
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-mono-num text-base font-bold text-slate-900 dark:text-slate-100">
                      {formatCompactBDT(vault.currentAmount, hideBalances)}
                    </p>
                    <p className="font-mono-num text-xs text-slate-400 dark:text-slate-500">
                      of {formatCompactBDT(vault.targetAmount)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveVaultId(isExpanded && vaultDirection === 'deposit' ? null : vault.id);
                      setVaultDirection('deposit');
                      setVaultError(null);
                    }}
                    className="flex-1 min-h-[44px] rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    Deposit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveVaultId(
                        isExpanded && vaultDirection === 'withdraw' ? null : vault.id
                      );
                      setVaultDirection('withdraw');
                      setVaultError(null);
                    }}
                    className="flex-1 min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200/80 dark:hover:bg-slate-700 transition-colors"
                  >
                    Withdraw
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-num text-sm text-slate-500">
                          ৳
                        </span>
                        <input
                          type="number"
                          min="1"
                          value={vaultAmount}
                          onChange={(e) => setVaultAmount(e.target.value)}
                          className="w-full min-h-[44px] pl-8 pr-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-num text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>
                      <button
                        type="button"
                        disabled={busyVaultId === vault.id}
                        onClick={() => handleVaultSubmit(vault.id)}
                        className="min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
                      >
                        {busyVaultId === vault.id
                          ? 'Moving...'
                          : vaultDirection === 'deposit'
                            ? 'Confirm Deposit'
                            : 'Confirm Withdraw'}
                      </button>
                    </div>
                    {vaultError && (
                      <p className="text-xs text-rose-600 dark:text-rose-400">{vaultError}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ==================== FILE: src/components/HistoryView.tsx ==================== */
import { useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Search } from 'lucide-react';
import type { Transaction } from '../types/wallet';
import { formatBDT } from '../utils/format';
import { TransactionRow } from './TransactionRow';

interface HistoryViewProps {
  transactions: Transaction[];
  hideBalances: boolean;
  onSelectTransaction: (tx: Transaction) => void;
}

type FilterKey = 'all' | 'sent' | 'received' | 'bills' | 'savings';

export function HistoryView({
  transactions,
  hideBalances,
  onSelectTransaction,
}: HistoryViewProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');

  const { totalIn, totalOut, filtered } = useMemo(() => {
    let inflow = 0;
    let outflow = 0;
    for (const tx of transactions) {
      if (tx.type === 'receive' || tx.type === 'topup') inflow += tx.amount;
      if (tx.type === 'send' || tx.type === 'bill') outflow += tx.amount;
    }

    const q = query.trim().toLowerCase();
    const list = transactions.filter((tx) => {
      if (filter === 'sent' && tx.type !== 'send') return false;
      if (filter === 'received' && tx.type !== 'receive' && tx.type !== 'topup') return false;
      if (filter === 'bills' && tx.type !== 'bill') return false;
      if (filter === 'savings' && tx.type !== 'vault') return false;
      if (!q) return true;
      return (
        tx.title.toLowerCase().includes(q) ||
        tx.counterparty.toLowerCase().includes(q) ||
        tx.reference.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q)
      );
    });

    return { totalIn: inflow, totalOut: outflow, filtered: list };
  }, [filter, query, transactions]);

  const tabs: { key: FilterKey; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'sent', label: 'Sent' },
    { key: 'received', label: 'Received' },
    { key: 'bills', label: 'Bills' },
    { key: 'savings', label: 'Savings' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Transaction History
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {transactions.length} recorded transfers, bills, and top-ups
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:w-auto">
          <div className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 px-4 py-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-600" />
              <span>Total In</span>
            </p>
            <p className="font-mono-num text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-400 mt-1">
              {formatBDT(totalIn, hideBalances)}
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 px-4 py-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
              <span>Total Out</span>
            </p>
            <p className="font-mono-num text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mt-1">
              {formatBDT(totalOut, hideBalances)}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, category, or DW reference..."
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                filter === tab.key
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No matching transactions found.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filtered.map((tx) => (
              <TransactionRow
                key={tx.id}
                transaction={tx}
                hideBalances={hideBalances}
                onSelect={onSelectTransaction}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== FILE: src/components/ProfileView.tsx ==================== */
import type { User } from '@supabase/supabase-js';
import {
  CheckCircle2,
  Database,
  LogIn,
  LogOut,
  Moon,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { SUPABASE_PROJECT_URL } from '../lib/supabase';
import type { ActiveSheet, SupabaseSyncMode, WalletProfile } from '../types/wallet';

interface ProfileViewProps {
  profile: WalletProfile;
  user: User | null;
  syncMode: SupabaseSyncMode;
  tablesAvailable: boolean | null;
  isSyncing: boolean;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSheet: (sheet: ActiveSheet) => void;
  onRecheckSchema: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onResetDemo: () => Promise<void>;
}

export function ProfileView({
  profile,
  user,
  syncMode,
  tablesAvailable,
  isSyncing,
  darkMode,
  onToggleDarkMode,
  onOpenSheet,
  onRecheckSchema,
  onSignOut,
  onResetDemo,
}: ProfileViewProps) {
  const syncLabel =
    syncMode === 'tables_connected'
      ? 'Postgres Tables Active'
      : syncMode === 'auth_metadata'
        ? 'Supabase Auth Cloud Sync'
        : syncMode === 'checking'
          ? 'Checking Connection...'
          : 'Local Preview Mode';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <section className="lg:col-span-6 space-y-4">
        <div className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#0D1F1A] text-white font-display text-lg font-bold flex items-center justify-center shrink-0">
              {profile.fullName
                .split(' ')
                .map((p) => p[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 truncate">
                {profile.fullName}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {profile.walletTag} · {profile.phone}
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{profile.accountTier}</span>
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-slate-400">Account Email</span>
              <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                {user?.email || profile.email}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-slate-400">Wallet Currency</span>
              <span className="font-mono-num font-medium text-slate-900 dark:text-slate-100">
                BDT (৳)
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {user ? (
              <button
                type="button"
                onClick={onSignOut}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onOpenSheet('auth')}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In or Create Supabase Account</span>
              </button>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="w-full min-h-[60px] px-5 py-3 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors rounded-t-2xl"
          >
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon className="w-5 h-5 text-emerald-400" />
              ) : (
                <Sun className="w-5 h-5 text-amber-600" />
              )}
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Appearance
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {darkMode ? 'Dark mode enabled' : 'Light daylight theme enabled'}
                </p>
              </div>
            </div>
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Switch
            </span>
          </button>

          <button
            type="button"
            onClick={onResetDemo}
            className="w-full min-h-[60px] px-5 py-3 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors rounded-b-2xl"
          >
            <div className="flex items-center gap-3">
              <RotateCcw className="w-5 h-5 text-slate-500" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Reset Sample Activity
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Restore starter ৳48,250.00 balance and transactions
                </p>
              </div>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Reset</span>
          </button>
        </div>
      </section>

      <section className="lg:col-span-6">
        <div className="rounded-2xl bg-white dark:bg-[#131922] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Supabase Connection
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{syncLabel}</p>
              </div>
            </div>

            <button
              type="button"
              disabled={isSyncing}
              onClick={onRecheckSchema}
              className="min-h-[40px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>Verify</span>
            </button>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">Project URL</span>
              <span className="font-mono-num text-slate-900 dark:text-slate-100 truncate">
                {SUPABASE_PROJECT_URL}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">Auth Session</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {user ? `Signed in (${user.email})` : 'Not signed in'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">Postgres Tables</span>
              <span className="font-medium text-slate-900 dark:text-slate-100 flex items-center gap-1">
                {tablesAvailable ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Ready (wallets, transactions, vaults, cards)</span>
                  </>
                ) : (
                  <span>Not created yet (using Auth / local sync)</span>
                )}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {tablesAvailable
                ? 'Your Supabase Postgres tables are active with Row Level Security. Sign in to sync balances, transfers, cards, and vaults across devices.'
                : 'Your app is connected to Supabase Auth and works immediately. To persist rows in dedicated Postgres tables (wallets, transactions, savings_vaults, virtual_cards), copy and run the SQL schema in your Supabase SQL Editor.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenSheet('sql_setup')}
              className="w-full min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Database className="w-4 h-4" />
              <span>View Supabase SQL Schema</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== FILE: src/components/ActionSheets.tsx ==================== */
import { useEffect, useState, type FormEvent } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  Flame,
  Smartphone,
  Wifi,
  Zap,
} from 'lucide-react';
import { SUPABASE_SCHEMA_SQL } from '../lib/supabase';
import type { ActiveSheet, Contact, WalletProfile } from '../types/wallet';
import { formatBDT } from '../utils/format';
import { BottomSheet } from './BottomSheet';

interface ActionSheetsProps {
  activeSheet: ActiveSheet;
  selectedContact: Contact | null;
  contacts: Contact[];
  profile: WalletProfile;
  onClose: () => void;
  onSendMoney: (params: {
    recipientName: string;
    recipientHandle: string;
    amount: number;
    note?: string;
  }) => Promise<unknown>;
  onAddMoney: (params: {
    sourceLabel: string;
    handle: string;
    amount: number;
  }) => Promise<unknown>;
  onPayBill: (params: {
    billerName: string;
    accountNumber: string;
    category: string;
    amount: number;
  }) => Promise<unknown>;
  onReceiveInstant: (params: {
    fromName: string;
    fromHandle: string;
    amount: number;
    note?: string;
  }) => Promise<unknown>;
  onCreateVault: (params: {
    name: string;
    targetAmount: number;
    category: string;
  }) => Promise<unknown>;
  onSignIn: (email: string, password: string) => Promise<unknown>;
  onSignUp: (
    email: string,
    password: string,
    fullName: string,
    phone: string
  ) => Promise<{ user: unknown; session: unknown }>;
  onRecheckSchema: () => Promise<void>;
}

const AMOUNT_PRESETS = [500, 1000, 2500, 5000];

const BILLERS = [
  { id: 'desco', name: 'DESCO Electricity', category: 'Utilities', icon: Zap },
  { id: 'wasa', name: 'Dhaka WASA', category: 'Utilities', icon: Droplets },
  { id: 'titas', name: 'Titas Gas', category: 'Utilities', icon: Flame },
  { id: 'link3', name: 'Link3 Fiber Internet', category: 'Internet', icon: Wifi },
  { id: 'gp', name: 'Grameenphone Recharge', category: 'Mobile Top-up', icon: Smartphone },
  { id: 'robi', name: 'Robi Axiata Recharge', category: 'Mobile Top-up', icon: Smartphone },
];

const FUNDING_SOURCES = [
  { id: 'city', label: 'City Bank Citytouch', handle: 'Account ••4419' },
  { id: 'brac', label: 'BRAC Bank Astha', handle: 'Account ••8812' },
  { id: 'bkash', label: 'bKash Agent Wallet', handle: '+880 1711-009281' },
  { id: 'visa', label: 'Visa Debit Card', handle: 'Card ••3902' },
];

function DeterministicQrSvg({ seed }: { seed: string }) {
  const cells = 11;
  const hashChar = (index: number) => {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> (index % 24)) ^ (index * 31)) & 1;
  };

  const isFinder = (r: number, c: number) =>
    (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);

  return (
    <svg
      viewBox={`0 0 ${cells * 10} ${cells * 10}`}
      className="w-40 h-40 mx-auto rounded-xl bg-white p-2 border border-slate-200"
      aria-label={`Wallet QR code for ${seed}`}
    >
      {Array.from({ length: cells }).map((_, r) =>
        Array.from({ length: cells }).map((__, c) => {
          const filled = isFinder(r, c) ? true : hashChar(r * cells + c) === 1;
          if (!filled) return null;
          return (
            <rect
              key={`${r}-${c}`}
              x={c * 10 + 1}
              y={r * 10 + 1}
              width={8}
              height={8}
              rx={1.5}
              fill="#0D1F1A"
            />
          );
        })
      )}
    </svg>
  );
}

export function ActionSheets({
  activeSheet,
  selectedContact,
  contacts,
  profile,
  onClose,
  onSendMoney,
  onAddMoney,
  onPayBill,
  onReceiveInstant,
  onCreateVault,
  onSignIn,
  onSignUp,
  onRecheckSchema,
}: ActionSheetsProps) {
  const [recipientName, setRecipientName] = useState('');
  const [recipientHandle, setRecipientHandle] = useState('');
  const [amount, setAmount] = useState('1000');
  const [note, setNote] = useState('');
  const [selectedSourceId, setSelectedSourceId] = useState(FUNDING_SOURCES[0].id);
  const [selectedBillerId, setSelectedBillerId] = useState(BILLERS[0].id);
  const [accountNumber, setAccountNumber] = useState('4092817');
  const [vaultName, setVaultName] = useState('');
  const [vaultTarget, setVaultTarget] = useState('50000');
  const [vaultCategory, setVaultCategory] = useState('Goal');

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+880 17');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);
  const [copiedTag, setCopiedTag] = useState(false);

  useEffect(() => {
    setError(null);
    setSuccessMsg(null);
    setBusy(false);
    if (selectedContact) {
      setRecipientName(selectedContact.name);
      setRecipientHandle(selectedContact.handle);
    } else if (activeSheet === 'send') {
      setRecipientName('');
      setRecipientHandle('');
    }
  }, [activeSheet, selectedContact]);

  const handleSendSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = Number(amount);
    if (!recipientName.trim() || !recipientHandle.trim()) {
      setError('Enter recipient name and wallet tag or phone.');
      return;
    }
    setBusy(true);
    try {
      await onSendMoney({
        recipientName: recipientName.trim(),
        recipientHandle: recipientHandle.trim(),
        amount: parsed,
        note,
      });
      setSuccessMsg(`Sent ${formatBDT(parsed)} to ${recipientName.trim()}`);
      setNote('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transfer failed');
    } finally {
      setBusy(false);
    }
  };

  const handleTopupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = Number(amount);
    const src = FUNDING_SOURCES.find((s) => s.id === selectedSourceId) || FUNDING_SOURCES[0];
    setBusy(true);
    try {
      await onAddMoney({
        sourceLabel: src.label,
        handle: src.handle,
        amount: parsed,
      });
      setSuccessMsg(`Added ${formatBDT(parsed)} to your wallet.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Top-up failed');
    } finally {
      setBusy(false);
    }
  };

  const handleBillSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = Number(amount);
    const biller = BILLERS.find((b) => b.id === selectedBillerId) || BILLERS[0];
    if (!accountNumber.trim()) {
      setError('Enter meter, subscriber, or mobile number.');
      return;
    }
    setBusy(true);
    try {
      await onPayBill({
        billerName: biller.name,
        accountNumber: accountNumber.trim(),
        category: biller.category,
        amount: parsed,
      });
      setSuccessMsg(`Paid ${formatBDT(parsed)} to ${biller.name}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed');
    } finally {
      setBusy(false);
    }
  };

  const handleReceiveSimulate = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = Number(amount);
    setBusy(true);
    try {
      await onReceiveInstant({
        fromName: recipientName.trim() || 'Client Payment',
        fromHandle: recipientHandle.trim() || '@client.bd',
        amount: parsed,
        note: note || 'Instant QR payment',
      });
      setSuccessMsg(`Received ${formatBDT(parsed)} into your wallet.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setBusy(false);
    }
  };

  const handleVaultSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const target = Number(vaultTarget);
    if (!vaultName.trim() || !Number.isFinite(target) || target <= 0) {
      setError('Enter a vault name and valid target amount.');
      return;
    }
    setBusy(true);
    try {
      await onCreateVault({ name: vaultName.trim(), targetAmount: target, category: vaultCategory });
      setVaultName('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create vault');
    } finally {
      setBusy(false);
    }
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setBusy(true);
    try {
      if (authMode === 'signin') {
        await onSignIn(email.trim(), password);
        onClose();
      } else {
        const res = await onSignUp(
          email.trim(),
          password,
          fullName.trim() || 'deshwallet User',
          phone.trim()
        );
        if (res.session) {
          onClose();
        } else {
          setSuccessMsg(
            'Account created! Check your email inbox to confirm your address, then sign in.'
          );
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setBusy(false);
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyTag = async () => {
    try {
      await navigator.clipboard.writeText(profile.walletTag);
      setCopiedTag(true);
      setTimeout(() => setCopiedTag(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <BottomSheet
        open={activeSheet === 'send'}
        title="Send Money"
        subtitle={`Available balance: ${formatBDT(profile.balance)}`}
        onClose={onClose}
      >
        {successMsg ? (
          <div className="py-4 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {successMsg}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendSubmit} className="space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                Recent Contacts
              </p>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {contacts.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setRecipientName(c.name);
                      setRecipientHandle(c.handle);
                    }}
                    className={`min-h-[40px] px-3 rounded-xl border text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      recipientHandle === c.handle
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  Recipient Name
                </label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Nusrat Jahan"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  Wallet Tag or Phone
                </label>
                <input
                  type="text"
                  required
                  value={recipientHandle}
                  onChange={(e) => setRecipientHandle(e.target.value)}
                  placeholder="@nusrat.j or +88017..."
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Amount (BDT)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-num text-base font-semibold text-slate-500">
                  ৳
                </span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full min-h-[48px] pl-9 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {AMOUNT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(String(preset))}
                    className="min-h-[38px] rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-mono-num text-xs font-medium text-slate-800 dark:text-slate-200"
                  >
                    ৳{preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Note (optional)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Dinner split, rent, gift..."
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-50 transition-colors"
            >
              {busy ? 'Sending...' : `Send ${formatBDT(Number(amount) || 0)}`}
            </button>
          </form>
        )}
      </BottomSheet>

      <BottomSheet
        open={activeSheet === 'topup'}
        title="Add Money"
        subtitle="Instant zero-fee deposit into deshwallet"
        onClose={onClose}
      >
        {successMsg ? (
          <div className="py-4 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {successMsg}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleTopupSubmit} className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Select Funding Source
              </p>
              <div className="grid grid-cols-1 gap-2">
                {FUNDING_SOURCES.map((src) => (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => setSelectedSourceId(src.id)}
                    className={`min-h-[54px] px-4 rounded-xl border flex items-center justify-between text-left transition-colors ${
                      selectedSourceId === src.id
                        ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Building2 className="w-4 h-4 text-slate-500" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {src.label}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{src.handle}</p>
                      </div>
                    </div>
                    {selectedSourceId === src.id && (
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Deposit Amount (BDT)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-num text-base font-semibold text-slate-500">
                  ৳
                </span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full min-h-[48px] pl-9 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {[1000, 5000, 10000, 25000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(String(preset))}
                    className="min-h-[38px] rounded-lg bg-slate-100 dark:bg-slate-800 font-mono-num text-xs font-medium text-slate-800 dark:text-slate-200"
                  >
                    ৳{preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-50"
            >
              {busy ? 'Adding funds...' : `Add ${formatBDT(Number(amount) || 0)}`}
            </button>
          </form>
        )}
      </BottomSheet>

      <BottomSheet
        open={activeSheet === 'bills'}
        title="Pay Bills & Recharge"
        subtitle={`Available balance: ${formatBDT(profile.balance)}`}
        onClose={onClose}
      >
        {successMsg ? (
          <div className="py-4 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {successMsg}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleBillSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {BILLERS.map((biller) => {
                const Icon = biller.icon;
                const active = selectedBillerId === biller.id;
                return (
                  <button
                    key={biller.id}
                    type="button"
                    onClick={() => setSelectedBillerId(biller.id)}
                    className={`min-h-[56px] p-3 rounded-xl border text-left flex items-center gap-2.5 transition-colors ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-900 dark:text-slate-100 line-clamp-2">
                      {biller.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Meter / Account / Mobile Number
              </label>
              <input
                type="text"
                required
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="e.g. Meter 4092817 or +880 17..."
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-num text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Bill Amount (BDT)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-num text-base font-semibold text-slate-500">
                  ৳
                </span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full min-h-[48px] pl-9 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-50"
            >
              {busy ? 'Paying...' : `Pay ${formatBDT(Number(amount) || 0)}`}
            </button>
          </form>
        )}
      </BottomSheet>

      <BottomSheet
        open={activeSheet === 'request'}
        title="Receive & Request Money"
        subtitle="Share your deshwallet QR or tag to get paid instantly"
        onClose={onClose}
      >
        {successMsg ? (
          <div className="py-4 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {successMsg}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 p-5 text-center space-y-3">
              <DeterministicQrSvg seed={profile.walletTag} />
              <div>
                <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {profile.fullName}
                </p>
                <button
                  type="button"
                  onClick={handleCopyTag}
                  className="mt-1 inline-flex items-center gap-1.5 font-mono-num text-xs text-emerald-700 dark:text-emerald-400 min-h-[36px]"
                >
                  <span>{profile.walletTag}</span>
                  {copiedTag ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <form
              onSubmit={handleReceiveSimulate}
              className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3"
            >
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Record an incoming transfer test
              </p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Sender name"
                  className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                />
                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Amount ৳"
                  className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-num text-xs text-slate-900 dark:text-slate-100"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full min-h-[44px] rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold"
              >
                {busy ? 'Receiving...' : 'Simulate Incoming Payment'}
              </button>
            </form>
          </div>
        )}
      </BottomSheet>

      <BottomSheet
        open={activeSheet === 'new_vault'}
        title="Create Savings Vault"
        subtitle="Set aside funds for a specific goal"
        onClose={onClose}
      >
        <form onSubmit={handleVaultSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Goal Name
            </label>
            <input
              type="text"
              required
              value={vaultName}
              onChange={(e) => setVaultName(e.target.value)}
              placeholder="e.g. New MacBook, Cox's Bazar Trip"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Target (BDT)
              </label>
              <input
                type="number"
                min="100"
                required
                value={vaultTarget}
                onChange={(e) => setVaultTarget(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-num text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Category
              </label>
              <select
                value={vaultCategory}
                onChange={(e) => setVaultCategory(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="Goal">Goal</option>
                <option value="Travel">Travel</option>
                <option value="Safety Net">Safety Net</option>
                <option value="Education">Education</option>
                <option value="Hardware">Hardware</option>
              </select>
            </div>
          </div>

          {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
          >
            {busy ? 'Creating...' : 'Create Vault'}
          </button>
        </form>
      </BottomSheet>

      <BottomSheet
        open={activeSheet === 'auth'}
        title={authMode === 'signin' ? 'Sign In to deshwallet' : 'Create deshwallet Account'}
        subtitle="Connects directly to your Supabase Auth & database"
        onClose={onClose}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => {
                setAuthMode('signin');
                setError(null);
              }}
              className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors ${
                authMode === 'signin'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup');
                setError(null);
              }}
              className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors ${
                authMode === 'signup'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
            {authMode === 'signup' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Tahmid Hasan"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1711-000000"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
            {successMsg && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400">{successMsg}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-50"
            >
              {busy
                ? 'Connecting...'
                : authMode === 'signin'
                  ? 'Sign In'
                  : 'Create Supabase Account'}
            </button>
          </form>
        </div>
      </BottomSheet>

      <BottomSheet
        open={activeSheet === 'sql_setup'}
        title="Supabase Postgres Schema"
        subtitle="Paste into Supabase SQL Editor to enable relational tables & RLS"
        onClose={onClose}
      >
        <div className="space-y-4">
          <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-100 font-mono-num text-[11px] leading-relaxed overflow-x-auto max-h-72">
            {SUPABASE_SCHEMA_SQL}
          </pre>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopySql}
              className="min-h-[44px] px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-center gap-1.5"
            >
              {copiedSql ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedSql ? 'Copied SQL' : 'Copy SQL'}</span>
            </button>
            <button
              type="button"
              onClick={async () => {
                await onRecheckSchema();
                onClose();
              }}
              className="min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
            >
              Verify Tables
            </button>
          </div>
        </div>
      </BottomSheet>
    </>
  );
}

/* ==================== FILE: src/App.tsx ==================== */
import { useEffect, useState } from 'react';
import {
  Clock,
  CreditCard,
  Home,
  LogIn,
  Moon,
  Send,
  Sun,
  User,
  Wallet,
} from 'lucide-react';
import { ActionSheets } from './components/ActionSheets';
import { CardsVaultsView } from './components/CardsVaultsView';
import { HistoryView } from './components/HistoryView';
import { HomeView } from './components/HomeView';
import { ProfileView } from './components/ProfileView';
import { TransactionReceiptModal } from './components/TransactionReceiptModal';
import { useWalletStore } from './hooks/useWalletStore';
import type { ActiveSheet, ActiveTab, Contact, Transaction } from './types/wallet';

export default function App() {
  const {
    snapshot,
    user,
    syncMode,
    tablesAvailable,
    syncError,
    isSyncing,
    sendMoney,
    addMoney,
    payBill,
    receiveInstantPayment,
    transferVault,
    createVault,
    toggleCardFreeze,
    updateCardLimit,
    signInWithEmail,
    signUpWithEmail,
    signOut,
    recheckSupabaseSchema,
    resetDemoData,
  } = useWalletStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [hideBalances, setHideBalances] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('deshwallet_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('deshwallet_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('deshwallet_theme', 'light');
    }
  }, [darkMode]);

  const handleOpenSheet = (sheet: ActiveSheet, contact?: Contact) => {
    setSelectedContact(contact ?? null);
    setActiveSheet(sheet);
  };

  const navItems: { id: ActiveTab; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'cards', label: 'Cards', icon: CreditCard },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-dvh flex bg-[#F6F7F9] dark:bg-[#0B0F14] text-slate-900 dark:text-slate-100">
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white dark:bg-[#131922] border-r border-slate-200/80 dark:border-slate-800 px-4 py-6">
        <div className="px-2 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#0D1F1A] text-white flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
            deshwallet
          </span>
        </div>

        <nav aria-label="Primary navigation" className="mt-8 flex-1 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full min-h-[46px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <button
            type="button"
            onClick={() => handleOpenSheet('send')}
            className="w-full min-h-[46px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Send Money</span>
          </button>

          {!user && (
            <button
              type="button"
              onClick={() => handleOpenSheet('auth')}
              className="w-full min-h-[44px] px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Supabase Sign In</span>
            </button>
          )}
        </div>
      </aside>

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-13 lg:h-16 bg-white/85 dark:bg-[#131922]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-[#0D1F1A] text-white flex items-center justify-center shrink-0">
              <Wallet className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="font-display text-base font-bold tracking-tight whitespace-nowrap">
              deshwallet
            </span>
          </div>

          <div className="hidden lg:block min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
              Welcome back, {snapshot.profile.fullName.split(' ')[0]}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {syncMode === 'tables_connected'
                ? 'Synced with Supabase Postgres'
                : syncMode === 'auth_metadata'
                  ? 'Synced with Supabase Auth'
                  : 'Local Preview · Sign in to sync with Supabase'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            {!user ? (
              <button
                type="button"
                onClick={() => handleOpenSheet('auth')}
                className="min-h-[40px] px-3.5 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                Sign In
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                aria-label="Open profile"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <span className="w-8 h-8 rounded-full bg-[#0D1F1A] text-white font-display text-xs font-bold flex items-center justify-center">
                  {snapshot.profile.fullName
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:pb-10">
          {syncError && (
            <div className="mb-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-3 text-xs text-amber-900 dark:text-amber-200">
              {syncError}
            </div>
          )}

          {activeTab === 'home' && (
            <HomeView
              profile={snapshot.profile}
              transactions={snapshot.transactions}
              contacts={snapshot.contacts}
              vaults={snapshot.vaults}
              hideBalances={hideBalances}
              onToggleHideBalances={() => setHideBalances((p) => !p)}
              onOpenSheet={handleOpenSheet}
              onNavigateTab={setActiveTab}
              onSelectTransaction={setSelectedTransaction}
            />
          )}

          {activeTab === 'cards' && (
            <CardsVaultsView
              cards={snapshot.cards}
              vaults={snapshot.vaults}
              mainBalance={snapshot.profile.balance}
              hideBalances={hideBalances}
              onToggleCardFreeze={toggleCardFreeze}
              onUpdateCardLimit={updateCardLimit}
              onTransferVault={transferVault}
              onOpenSheet={handleOpenSheet}
            />
          )}

          {activeTab === 'history' && (
            <HistoryView
              transactions={snapshot.transactions}
              hideBalances={hideBalances}
              onSelectTransaction={setSelectedTransaction}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              profile={snapshot.profile}
              user={user}
              syncMode={syncMode}
              tablesAvailable={tablesAvailable}
              isSyncing={isSyncing}
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode((p) => !p)}
              onOpenSheet={handleOpenSheet}
              onRecheckSchema={recheckSupabaseSchema}
              onSignOut={signOut}
              onResetDemo={resetDemoData}
            />
          )}
        </main>
      </div>

      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-[#131922]/90 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-4 h-15 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center transition-colors ${
                  active
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-[21px] h-[21px]" strokeWidth={active ? 2.25 : 1.75} />
                <span className="text-[11px] font-medium tracking-tight mt-0.5">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <ActionSheets
        activeSheet={activeSheet}
        selectedContact={selectedContact}
        contacts={snapshot.contacts}
        profile={snapshot.profile}
        onClose={() => {
          setActiveSheet(null);
          setSelectedContact(null);
        }}
        onSendMoney={sendMoney}
        onAddMoney={addMoney}
        onPayBill={payBill}
        onReceiveInstant={receiveInstantPayment}
        onCreateVault={createVault}
        onSignIn={signInWithEmail}
        onSignUp={signUpWithEmail}
        onRecheckSchema={recheckSupabaseSchema}
      />

      <TransactionReceiptModal
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />
    </div>
  );
}
