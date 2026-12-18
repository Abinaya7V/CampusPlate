import React, { useState } from 'react';
import { UtensilsCrossed, Wallet, Users } from 'lucide-react';
import { getWalletLedger } from '../../shared/mockData';
import type { WalletTxn } from '../../shared/types';
import {
  Badge,
  Button,
  Card,
  DataTable,
  EmptyState,
  Input,
  Modal,
  Skeleton,
  StatCard,
  WalletChip,
  useToast,
  type DataTableColumn,
} from '../../shared/ui';

export const ComponentsStyleGuide: React.FC = () => {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [sampleInput, setSampleInput] = useState('');

  const ledger = getWalletLedger();
  const columns: DataTableColumn<WalletTxn>[] = [
    { key: 'date', header: 'Date', render: (r) => r.date },
    { key: 'desc', header: 'Description', render: (r) => r.description },
    {
      key: 'type',
      header: 'Type',
      render: (r) => (
        <Badge variant={r.type === 'credit' ? 'success' : 'neutral'}>
          {r.type === 'credit' ? 'Credit' : 'Debit'}
        </Badge>
      ),
    },
    {
      key: 'amount',
      header: 'Credits',
      align: 'right',
      render: (r) => (
        <span className="font-semibold">
          {r.type === 'credit' ? `+${r.amount}` : `-${r.amount}`}
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
          Shared UI Components
        </h1>
        <p className="text-sm text-slate mt-1">
          Temporary style guide at /student/_components for reviewing Module 1 tokens and components.
        </p>
      </div>

      <Card className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-ink">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary Orange</Button>
          <Button variant="secondary">Secondary Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" loading>
            Loading
          </Button>
        </div>
      </Card>

      <Card className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-ink">Badges & WalletChip</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="orange">Orange</Badge>
          <WalletChip credits={120} />
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Wallet Balance"
          value="120 credits"
          hint="40 credits per skipped meal"
          icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
        />
        <StatCard
          label="Tonight's Batch"
          value="7:00 PM"
          hint="10 orders • 1 rider"
          icon={<UtensilsCrossed className="h-5 w-5" aria-hidden="true" />}
        />
        <StatCard
          label="Hostel Headcount"
          value="40 / 50"
          hint="10 students skipping dinner"
          icon={<Users className="h-5 w-5" aria-hidden="true" />}
        />
      </div>

      <Card className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-ink">Inputs, Modal & Toast</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Room number"
            placeholder="214"
            value={sampleInput}
            onChange={(e) => setSampleInput(e.target.value)}
          />
          <Input
            label="With error"
            placeholder="Enter value"
            error="This field is required"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setModalOpen(true)}>
            Open Modal
          </Button>
          <Button
            variant="primary"
            onClick={() => showToast('40 credits added to your wallet!', 'success')}
          >
            Trigger Toast
          </Button>
        </div>
      </Card>

      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold text-ink">DataTable</h2>
        <DataTable columns={columns} rows={ledger} rowKey={(r) => r.id} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <EmptyState
          title="No active orders"
          description="Place an order before 5:00 PM to join tonight's 7:00 PM group batch."
        />
        <Card className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-ink">Skeleton</h2>
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-11 w-32" />
        </Card>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Confirm Skip">
        <p className="text-sm text-slate mb-4">
          Skip tonight&apos;s dinner before 5:00 PM and earn 40 hostel credits.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setModalOpen(false);
              showToast('Dinner skipped! +40 credits', 'success');
            }}
          >
            Confirm
          </Button>
        </div>
      </Modal>
    </div>
  );
};
