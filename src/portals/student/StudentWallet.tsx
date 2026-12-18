import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ShieldCheck, Wallet } from 'lucide-react';
import { HOSTEL } from '../../shared/mockData';
import type { WalletTxn } from '../../shared/types';
import {
  Badge,
  Button,
  Card,
  DataTable,
  EmptyState,
  type DataTableColumn,
} from '../../shared/ui';
import { useStudent } from './StudentContext';

type LedgerFilter = 'all' | 'credit' | 'debit';

export const StudentWallet: React.FC = () => {
  const { state } = useStudent();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<LedgerFilter>('all');

  const filteredLedger = useMemo(() => {
    if (filter === 'all') return state.walletLedger;
    return state.walletLedger.filter((t) => t.type === filter);
  }, [state.walletLedger, filter]);

  const totalEarned = useMemo(
    () =>
      state.walletLedger
        .filter((t) => t.type === 'credit')
        .reduce((s, t) => s + t.amount, 0),
    [state.walletLedger],
  );

  const totalUsed = useMemo(
    () =>
      state.walletLedger
        .filter((t) => t.type === 'debit')
        .reduce((s, t) => s + t.amount, 0),
    [state.walletLedger],
  );

  const skipsLeft = Math.max(0, HOSTEL.maxSkipsPerMonth - state.skipsThisMonth);
  const firstCreditWithExpiry = state.walletLedger.find(
    (t) => t.type === 'credit' && t.expiresOn,
  );

  const columns: DataTableColumn<WalletTxn>[] = [
    { key: 'date', header: 'Date', render: (r) => r.date },
    { key: 'description', header: 'Description', render: (r) => r.description },
    {
      key: 'type',
      header: 'Type',
      render: (r) => (
        <Badge variant={r.type === 'credit' ? 'success' : 'neutral'}>
          {r.type === 'credit' ? 'Earned' : 'Used'}
        </Badge>
      ),
    },
    {
      key: 'expiry',
      header: 'Expires',
      render: (r) => (r.expiresOn ? r.expiresOn : '—'),
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (r) => (
        <span
          className={`font-bold ${
            r.type === 'credit' ? 'text-success' : 'text-ink'
          }`}
        >
          {r.type === 'credit' ? `+${r.amount}` : `-${r.amount}`}
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
          Hostel wallet
        </h1>
        <p className="text-sm sm:text-base text-slate">
          Track credits earned from skipped meals and spent on hostel services.
        </p>
      </div>

      {/* Balance card */}
      <Card padding="lg" className="bg-ink text-surface border-ink">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-brand-orange">
              <Wallet className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wide">
                Available balance
              </span>
            </div>
            <div className="text-2xl font-extrabold font-display text-surface">
              {state.walletCredits} credits
            </div>
            <p className="text-sm text-surface/80">
              Credits are not cash. Use them on hostel services only.
            </p>
          </div>

          <Button
            variant="primary"
            onClick={() => navigate('/student/services')}
            className="shrink-0"
          >
            Use credits
          </Button>
        </div>
      </Card>

      {firstCreditWithExpiry && (
        <div>
          <Badge variant="warning">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            {firstCreditWithExpiry.amount} credits expire on {firstCreditWithExpiry.expiresOn}
          </Badge>
        </div>
      )}

      {/* Ledger */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="text-lg font-bold text-ink">Credit ledger</h2>
          <div className="flex gap-2" role="group" aria-label="Ledger filters">
            {(
              [
                { key: 'all', label: 'All' },
                { key: 'credit', label: 'Earned' },
                { key: 'debit', label: 'Used' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`min-h-[44px] px-4 py-2 rounded-pill text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                  filter === tab.key
                    ? 'bg-brand-orange text-ink border-brand-orange'
                    : 'bg-surface text-slate border-border hover:bg-brand-tint hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredLedger.length === 0 ? (
          <EmptyState
            title="No ledger entries"
            description="No credit or debit transactions match this filter yet."
          />
        ) : (
          <>
            {/* Desktop DataTable */}
            <div className="hidden md:block">
              <DataTable
                columns={columns}
                rows={filteredLedger}
                rowKey={(r) => r.id}
              />
            </div>

            {/* Mobile card list */}
            <div className="md:hidden flex flex-col gap-3">
              {filteredLedger.map((txn) => (
                <Card key={txn.id} padding="sm" className="flex items-center justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-ink">{txn.description}</span>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate">
                      <span>{txn.date}</span>
                      {txn.expiresOn && <span>• Expires {txn.expiresOn}</span>}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span
                      className={`text-sm font-extrabold ${
                        txn.type === 'credit' ? 'text-success' : 'text-ink'
                      }`}
                    >
                      {txn.type === 'credit' ? `+${txn.amount}` : `-${txn.amount}`}
                    </span>
                    <Badge variant={txn.type === 'credit' ? 'success' : 'neutral'}>
                      {txn.type === 'credit' ? 'Earned' : 'Used'}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Explainer + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card padding="md" className="lg:col-span-2 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brand-orange-d" aria-hidden="true" />
            <h2 className="text-lg font-bold text-ink">How credits work</h2>
          </div>
          <ul className="text-sm text-slate flex flex-col gap-2 list-disc pl-4">
            <li>Earn 40 credits each time you skip a meal and order outside.</li>
            <li>Credits expire after {HOSTEL.creditExpiryDays} days.</li>
            <li>Usable on washing machine, parlour, and vending.</li>
            <li>Maximum {HOSTEL.maxSkipsPerMonth} skips per month; no cash value.</li>
          </ul>
        </Card>

        <Card padding="md" className="flex flex-col gap-3 justify-between">
          <h2 className="text-lg font-bold text-ink">This month</h2>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate">Total earned</span>
              <span className="font-bold text-success">+{totalEarned}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate">Total used</span>
              <span className="font-bold text-ink">-{totalUsed}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="text-slate">Skips left</span>
              <span className="font-bold text-ink">{skipsLeft} of {HOSTEL.maxSkipsPerMonth}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
