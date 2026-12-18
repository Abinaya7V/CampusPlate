import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  Search,
  ShoppingBasket,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { Badge, useToast } from '../shared/ui';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [location, setLocation] = useState('');
  const [query, setQuery] = useState('');

  const handleDemoCard = () => {
    showToast('Demo only: this tab is not part of the prototype', 'info');
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      {/* Hero section */}
      <section className="bg-brand-orange pb-24 pt-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          {/* Top bar */}
          <header className="flex items-center justify-between gap-4">
            <a
              href="/"
              className="font-display font-extrabold text-xl text-surface tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-control px-1"
            >
              Swiggy
            </a>

            <nav aria-label="Swiggy navigation" className="flex items-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={handleDemoCard}
                className="hidden md:inline-flex items-center min-h-[44px] px-3 text-sm font-semibold text-ink hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-control"
              >
                Swiggy Corporate
              </button>
              <button
                type="button"
                onClick={handleDemoCard}
                className="hidden md:inline-flex items-center min-h-[44px] px-3 text-sm font-semibold text-ink hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-control"
              >
                Partner with us
              </button>
              <button
                type="button"
                onClick={handleDemoCard}
                className="hidden sm:inline-flex items-center min-h-[44px] px-4 rounded-control border border-ink text-sm font-semibold text-ink hover:bg-surface/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                Get the App
              </button>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="inline-flex items-center min-h-[44px] px-5 rounded-control bg-ink text-surface text-sm font-semibold hover:bg-ink/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-surface"
              >
                Sign in
              </button>
            </nav>
          </header>

          {/* Hero headline & decorative inputs */}
          <div className="flex flex-col items-center text-center gap-6 py-4">
            <div className="flex flex-col gap-2 max-w-3xl">
              <h1 className="text-xl sm:text-2xl font-extrabold font-display text-surface leading-tight">
                Order food &amp; groceries. Discover best restaurants.
              </h1>
              <p className="text-2xl font-extrabold font-display text-ink">
                Swiggy it!
              </p>
            </div>

            <div className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative flex items-center">
                <label htmlFor="hero-location" className="sr-only">
                  Enter your delivery location
                </label>
                <MapPin
                  className="h-5 w-5 text-brand-orange-d absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-location"
                  type="text"
                  placeholder="Kaveri Hostel, Block B"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full min-h-[48px] pl-11 pr-4 rounded-control bg-surface border border-border text-sm text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                />
              </div>

              <div className="relative flex items-center">
                <label htmlFor="hero-search" className="sr-only">
                  Search for restaurant, item or more
                </label>
                <Search
                  className="h-5 w-5 text-slate absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-search"
                  type="text"
                  placeholder="Search for restaurant, item or more"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full min-h-[48px] pl-11 pr-4 rounded-control bg-surface border border-border text-sm text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 4-card row */}
      <main className="flex-1 px-4 sm:px-6 -mt-14 pb-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-5">
          {/* Card 1: Food Delivery */}
          <button
            type="button"
            onClick={handleDemoCard}
            className="text-left bg-surface border border-border rounded-card shadow-card p-6 flex flex-col justify-between gap-6 hover:border-brand-orange transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <div className="flex flex-col gap-1">
              <span className="text-lg font-extrabold font-display text-ink">
                FOOD DELIVERY
              </span>
              <span className="text-sm text-slate">From restaurants</span>
              <span className="text-xs font-bold text-brand-orange-d mt-1">
                Up to 50% off
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="h-12 w-12 rounded-control bg-canvas border border-border flex items-center justify-center text-brand-orange-d">
                <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
              </div>
              <ArrowRight className="h-5 w-5 text-slate" aria-hidden="true" />
            </div>
          </button>

          {/* Card 2: Instamart */}
          <button
            type="button"
            onClick={handleDemoCard}
            className="text-left bg-surface border border-border rounded-card shadow-card p-6 flex flex-col justify-between gap-6 hover:border-brand-orange transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <div className="flex flex-col gap-1">
              <span className="text-lg font-extrabold font-display text-ink">
                INSTAMART
              </span>
              <span className="text-sm text-slate">Instant grocery</span>
              <span className="text-xs font-bold text-brand-orange-d mt-1">
                Up to 50% off
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="h-12 w-12 rounded-control bg-canvas border border-border flex items-center justify-center text-brand-orange-d">
                <ShoppingBasket className="h-6 w-6" aria-hidden="true" />
              </div>
              <ArrowRight className="h-5 w-5 text-slate" aria-hidden="true" />
            </div>
          </button>

          {/* Card 3: Dineout */}
          <button
            type="button"
            onClick={handleDemoCard}
            className="text-left bg-surface border border-border rounded-card shadow-card p-6 flex flex-col justify-between gap-6 hover:border-brand-orange transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <div className="flex flex-col gap-1">
              <span className="text-lg font-extrabold font-display text-ink">
                DINEOUT
              </span>
              <span className="text-sm text-slate">Eat out &amp; save more</span>
              <span className="text-xs font-bold text-brand-orange-d mt-1">
                Up to 50% off
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="h-12 w-12 rounded-control bg-canvas border border-border flex items-center justify-center text-brand-orange-d">
                <Store className="h-6 w-6" aria-hidden="true" />
              </div>
              <ArrowRight className="h-5 w-5 text-slate" aria-hidden="true" />
            </div>
          </button>

          {/* Card 4: Campus Plate (highlighted, first on mobile) */}
          <button
            type="button"
            aria-label="Campus Plate, skip the mess, eat out"
            onClick={() => navigate('/campus-plate')}
            className="order-first md:order-none text-left bg-brand-tint border-2 border-brand-orange rounded-card shadow-card p-6 flex flex-col justify-between gap-6 hover:bg-brand-tint/80 transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-lg font-extrabold font-display text-ink leading-snug xl:whitespace-nowrap">
                  CAMPUS PLATE
                </span>
                <Badge variant="orange">New</Badge>
              </div>
              <span className="text-sm text-slate">
                Skip the mess, eat out
              </span>
              <span className="text-xs font-bold text-brand-orange-d mt-1">
                Earn 40 hostel credits
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="h-12 w-12 rounded-control bg-surface border border-brand-orange/30 flex items-center justify-center text-brand-orange-d">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <span
                aria-hidden="true"
                className="h-10 w-10 rounded-pill bg-brand-orange text-ink flex items-center justify-center"
              >
                <ArrowRight className="h-5 w-5" />
              </span>
            </div>
          </button>
        </div>
      </main>

      {/* Footer strip */}
      <footer className="border-t border-border bg-surface py-4 px-4 sm:px-6 text-center">
        <p className="text-xs text-slate">
          Concept prototype for the Swiggy 2.0 hackathon. Not an official Swiggy product.
        </p>
      </footer>
    </div>
  );
};
