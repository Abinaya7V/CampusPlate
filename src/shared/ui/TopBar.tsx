import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, ChevronDown, RotateCcw, User, ShieldAlert } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WalletChip } from './WalletChip';

export interface TopBarProps {
  hostelName: string;
  credits: number;
  studentName: string;
  onLogout: () => void;
  onWalletClick?: () => void;
  onProfileClick?: () => void;
  onShowOnboarding?: () => void;
  onResetDemo?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  hostelName,
  credits,
  studentName,
  onLogout,
  onWalletClick,
  onProfileClick,
  onShowOnboarding,
  onResetDemo,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const initial = studentName.trim().charAt(0).toUpperCase() || 'S';

  return (
    <header className="sticky top-0 z-30 h-16 bg-surface border-b border-border px-4 md:px-6 flex items-center justify-between gap-4">
      <Link
        to="/student"
        className="rounded-control focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
      >
        <BrandLogo size="sm" />
      </Link>

      <div className="flex items-center gap-2 sm:gap-3">
        <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-pill bg-canvas border border-border text-xs font-semibold text-slate">
          {hostelName}
        </span>

        <WalletChip credits={credits} onClick={onWalletClick} />

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-2 min-h-[44px] px-2 py-1 rounded-control hover:bg-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <span className="h-8 w-8 rounded-pill bg-ink text-surface text-sm font-bold flex items-center justify-center">
              {initial}
            </span>
            <span className="hidden md:inline text-sm font-semibold text-ink">
              {studentName}
            </span>
            <ChevronDown className="h-4 w-4 text-slate" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 bg-surface border border-border rounded-card shadow-card py-1 z-40"
            >
              {onProfileClick && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onProfileClick();
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-ink hover:bg-brand-tint text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <User className="h-4 w-4 text-slate" aria-hidden="true" />
                  Profile
                </button>
              )}
              {(onResetDemo || onShowOnboarding) && (
                <div className="border-t border-border my-1 pt-1">
                  <span className="block px-4 py-1 text-xs font-semibold uppercase tracking-wide text-slate">
                    Demo controls
                  </span>
                  {onShowOnboarding && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        onShowOnboarding();
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-ink hover:bg-brand-tint text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    >
                      <ShieldAlert className="h-4 w-4 text-slate" aria-hidden="true" />
                      Show allergy onboarding
                    </button>
                  )}
                  {onResetDemo && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        onResetDemo();
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-ink hover:bg-brand-tint text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    >
                      <RotateCcw className="h-4 w-4 text-slate" aria-hidden="true" />
                      Reset demo
                    </button>
                  )}
                </div>
              )}
              <div className="border-t border-border mt-1 pt-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-danger hover:bg-brand-tint text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
