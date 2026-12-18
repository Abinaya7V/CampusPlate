import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Star, UtensilsCrossed } from 'lucide-react';
import { getMenuByRestaurant, getRestaurants, TONIGHT_BATCH } from '../../shared/mockData';
import { Badge, Button, Card, EmptyState } from '../../shared/ui';
import { useStudent } from './StudentContext';

type FilterKey = 'all' | 'under100' | 'veg' | 'fast';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'under100', label: 'Under 100' },
  { key: 'veg', label: 'Veg' },
  { key: 'fast', label: 'Fast delivery' },
];

const TILE_CLASSES = ['bg-brand-tint', 'bg-canvas', 'bg-brand-tint/70'];

export const StudentRestaurants: React.FC = () => {
  const { state } = useStudent();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const restaurants = getRestaurants();

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((rest) => {
      const items = getMenuByRestaurant(rest.id);
      if (activeFilter === 'under100') {
        return items.some((i) => i.price < 100);
      }
      if (activeFilter === 'veg') {
        return items.some((i) => i.isVeg);
      }
      if (activeFilter === 'fast') {
        return rest.prepTimeMins <= 20;
      }
      return true;
    });
  }, [restaurants, activeFilter]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
          Order outside tonight
        </h1>
        <p className="text-sm sm:text-base text-slate">
          Hostel group delivery at {TONIGHT_BATCH.deliveryTime} • {TONIGHT_BATCH.pickupLocation}
        </p>
      </div>

      {/* Context banner */}
      {state.skipStatus === 'confirmed' ? (
        <Card padding="sm" className="bg-brand-tint border-brand-orange/30">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span className="text-sm font-semibold text-ink">
              Skip confirmed. Group delivery at {TONIGHT_BATCH.deliveryTime}, you will earn 40 credits.
            </span>
            <Badge variant="success">40 credits eligible</Badge>
          </div>
        </Card>
      ) : state.skipStatus === 'none' ? (
        <Card padding="sm" className="bg-brand-tint border-brand-orange/30">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <span className="text-sm font-semibold text-ink">
              Skip dinner before 5:00 PM to earn 40 hostel credits on your order.
            </span>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/student')}
              className="shrink-0"
            >
              Skip dinner first
            </Button>
          </div>
        </Card>
      ) : null}

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Restaurant filters">
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setActiveFilter(f.key)}
              className={`min-h-[44px] px-4 py-2 rounded-pill text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                isActive
                  ? 'bg-brand-orange text-ink border-brand-orange'
                  : 'bg-surface text-slate border-border hover:bg-brand-tint hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Restaurant grid */}
      {filteredRestaurants.length === 0 ? (
        <EmptyState
          title="No restaurants match this filter"
          description="Try selecting All to see every partner kitchen delivering at 7:00 PM."
          action={
            <Button variant="secondary" onClick={() => setActiveFilter('all')}>
              Show all restaurants
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRestaurants.map((rest, idx) => {
            const items = getMenuByRestaurant(rest.id);
            const minPrice = items.length > 0 ? Math.min(...items.map((i) => i.price)) : 90;
            return (
              <Card
                key={rest.id}
                padding="none"
                className="overflow-hidden hover:border-brand-orange transition-colors flex flex-col"
              >
                <div
                  className={`h-28 ${TILE_CLASSES[idx % TILE_CLASSES.length]} border-b border-border p-4 flex items-end justify-between`}
                >
                  <div className="h-10 w-10 rounded-control bg-surface border border-border flex items-center justify-center text-brand-orange-d">
                    <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant="neutral">
                    <Star className="h-3.5 w-3.5 text-brand-orange-d" aria-hidden="true" />
                    {rest.rating}
                  </Badge>
                </div>

                <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-bold text-ink">{rest.name}</h2>
                    <p className="text-sm text-slate">{rest.cuisine}</p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate">
                      <span>From ₹{minPrice}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Hostel group slot {TONIGHT_BATCH.deliveryTime}
                      </span>
                    </div>

                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => navigate(`/student/restaurants/${rest.id}`)}
                    >
                      View menu
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
