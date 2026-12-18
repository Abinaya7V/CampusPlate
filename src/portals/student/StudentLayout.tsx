import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Home, UtensilsCrossed, ShoppingBag, Wallet, Sparkles } from 'lucide-react';
import { useAuth } from '../../shared/auth/AuthContext';
import { HOSTEL } from '../../shared/mockData';
import { Sidebar, TopBar, useToast, type NavItem } from '../../shared/ui';
import { useStudent } from './StudentContext';

const NAV_ITEMS: NavItem[] = [
  { to: '/student', label: 'Home', icon: <Home className="h-5 w-5" aria-hidden="true" />, end: true },
  { to: '/student/restaurants', label: 'Restaurants', icon: <UtensilsCrossed className="h-5 w-5" aria-hidden="true" /> },
  { to: '/student/orders', label: 'Orders', icon: <ShoppingBag className="h-5 w-5" aria-hidden="true" /> },
  { to: '/student/wallet', label: 'Wallet', icon: <Wallet className="h-5 w-5" aria-hidden="true" /> },
  { to: '/student/services', label: 'Services', icon: <Sparkles className="h-5 w-5" aria-hidden="true" /> },
];

export const StudentLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const { state, startOnboarding, resetDemo } = useStudent();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const handleShowOnboarding = () => {
    startOnboarding();
    navigate('/student/welcome');
  };

  const handleResetDemo = () => {
    resetDemo();
    showToast('Demo data reset to initial state.', 'info');
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <TopBar
        hostelName={HOSTEL.name}
        credits={state.walletCredits}
        studentName={user?.name ?? 'Priya'}
        onLogout={handleLogout}
        onWalletClick={() => navigate('/student/wallet')}
        onProfileClick={() => navigate('/student/profile')}
        onShowOnboarding={handleShowOnboarding}
        onResetDemo={handleResetDemo}
      />

      <div className="flex flex-1">
        <Sidebar items={NAV_ITEMS} />
        <main className="flex-1 min-w-0 pb-20 md:pb-8">
          <div className="max-w-[1280px] mx-auto p-4 sm:p-6 flex flex-col gap-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
