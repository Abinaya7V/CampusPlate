import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Building2, Bike } from 'lucide-react';
import { useAuth } from '../shared/auth/AuthContext';
import { DEMO_USERS, HOSTEL } from '../shared/mockData';
import type { UserRole } from '../shared/types';
import { Badge, Button, Card, Input, useToast } from '../shared/ui';

const ROLE_ROUTES: Record<UserRole, string> = {
  student: '/student',
  hostel_admin: '/hostel',
  swiggy_partner: '/swiggy',
};

const DEMO_CARDS: Array<{
  role: UserRole;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
}> = [
  {
    role: 'student',
    title: `Student (${DEMO_USERS.student.name})`,
    subtitle: `${HOSTEL.name} • Room ${DEMO_USERS.student.roomNumber}`,
    badge: `${DEMO_USERS.student.walletCredits} credits`,
    icon: <GraduationCap className="h-5 w-5" aria-hidden="true" />,
  },
  {
    role: 'hostel_admin',
    title: `Hostel Admin (${DEMO_USERS.hostel_admin.name})`,
    subtitle: `${HOSTEL.name} • ${HOSTEL.enrolledStudents} students`,
    badge: 'Warden',
    icon: <Building2 className="h-5 w-5" aria-hidden="true" />,
  },
  {
    role: 'swiggy_partner',
    title: 'Swiggy Partner',
    subtitle: 'Campus batching & rider dispatch',
    badge: 'Partner',
    icon: <Bike className="h-5 w-5" aria-hidden="true" />,
  },
];

export const Login: React.FC = () => {
  const { loginAsRole } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleDemoLogin = (role: UserRole) => {
    const signedIn = loginAsRole(role);
    showToast(`Signed in as ${signedIn.name}`, 'success');
    navigate(ROLE_ROUTES[role], { replace: true });
  };

  const handleDecorativeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Select a demo account below to continue.', 'info');
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-control bg-brand-orange flex items-center justify-center font-display font-extrabold text-ink text-lg">
              M
            </div>
            <span className="font-display font-extrabold text-xl text-ink tracking-tight">
              MessMate
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink max-w-xl">
            Skip mess meals, earn hostel credits, order together.
          </h1>
          <p className="text-base text-slate max-w-lg">
            Choose a demo account to preview the Student, Hostel Admin, or Swiggy Partner portal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate">
              Quick demo sign-in
            </h2>
            {DEMO_CARDS.map((card) => (
              <Card key={card.role} padding="sm" className="hover:border-brand-orange transition-colors">
                <button
                  type="button"
                  onClick={() => handleDemoLogin(card.role)}
                  className="w-full flex items-center justify-between gap-4 text-left min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-control"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-control bg-brand-tint text-brand-orange-d flex items-center justify-center shrink-0">
                      {card.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-base font-bold text-ink">{card.title}</span>
                      <span className="text-sm text-slate">{card.subtitle}</span>
                    </div>
                  </div>
                  <Badge variant="orange">{card.badge}</Badge>
                </button>
              </Card>
            ))}
          </div>

          <Card padding="md" className="lg:col-span-2">
            <form onSubmit={handleDecorativeSubmit} className="flex flex-col gap-4">
              <h2 className="text-lg font-bold text-ink">Sign in with email</h2>
              <Input
                label="Email"
                type="email"
                placeholder="priya.214@kaverihostel.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="submit" variant="secondary" className="w-full">
                Sign in
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
