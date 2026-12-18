import React from 'react';
import { Home, UtensilsCrossed, ShoppingBag, Wallet, Sparkles } from 'lucide-react';
import { EmptyState } from '../../shared/ui';

interface PlaceholderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const StudentPlaceholder: React.FC<PlaceholderProps> = ({ title, description, icon }) => (
  <div className="flex flex-col gap-6">
    <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">{title}</h1>
    <EmptyState title={`${title} coming soon`} description={description} icon={icon} />
  </div>
);

export const StudentHomePlaceholder: React.FC = () => (
  <StudentPlaceholder
    title="Home"
    description="Today's mess meals, skip cutoff countdown, and tonight's 7 PM group batch will live here."
    icon={<Home className="h-6 w-6" aria-hidden="true" />}
  />
);

export const StudentRestaurantsPlaceholder: React.FC = () => (
  <StudentPlaceholder
    title="Restaurants"
    description="Browse partner restaurants and add items to tonight's 7 PM group delivery batch."
    icon={<UtensilsCrossed className="h-6 w-6" aria-hidden="true" />}
  />
);

export const StudentOrdersPlaceholder: React.FC = () => (
  <StudentPlaceholder
    title="Orders"
    description="Track your active group delivery orders and past Swiggy orders."
    icon={<ShoppingBag className="h-6 w-6" aria-hidden="true" />}
  />
);

export const StudentWalletPlaceholder: React.FC = () => (
  <StudentPlaceholder
    title="Wallet"
    description="View your hostel credits, expiry dates, and skip/redemption ledger."
    icon={<Wallet className="h-6 w-6" aria-hidden="true" />}
  />
);

export const StudentServicesPlaceholder: React.FC = () => (
  <StudentPlaceholder
    title="Services"
    description="Redeem hostel credits on washing machine slots, parlour, and vending."
    icon={<Sparkles className="h-6 w-6" aria-hidden="true" />}
  />
);
