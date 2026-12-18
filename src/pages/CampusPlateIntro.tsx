import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandLogo, Button, Card } from '../shared/ui';

export const CampusPlateIntro: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        <Card padding="lg" className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Link
              to="/"
              className="self-start rounded-control focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <BrandLogo size="lg" />
            </Link>
            <p className="text-base text-slate">Skip the mess, eat out.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-control bg-canvas border border-border flex flex-col gap-1">
              <span className="text-xs font-bold text-brand-orange-d">Step 1</span>
              <span className="text-sm font-bold text-ink">Skip before the cutoff</span>
              <span className="text-xs text-slate">
                Let your hostel know before 5:00 PM so no food goes to waste.
              </span>
            </div>
            <div className="p-4 rounded-control bg-canvas border border-border flex flex-col gap-1">
              <span className="text-xs font-bold text-brand-orange-d">Step 2</span>
              <span className="text-sm font-bold text-ink">Order in one group delivery</span>
              <span className="text-xs text-slate">
                Free 7:00 PM batch delivery to your hostel main gate.
              </span>
            </div>
            <div className="p-4 rounded-control bg-canvas border border-border flex flex-col gap-1">
              <span className="text-xs font-bold text-brand-orange-d">Step 3</span>
              <span className="text-sm font-bold text-ink">Earn hostel credits</span>
              <span className="text-xs text-slate">
                Get 40 credits for washing machine, parlour, and vending.
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate hover:text-ink min-h-[44px]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Swiggy home
            </Link>
            <Button variant="primary" onClick={() => navigate('/login')}>
              Get started
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
