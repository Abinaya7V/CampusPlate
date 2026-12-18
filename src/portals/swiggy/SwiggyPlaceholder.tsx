import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bike } from 'lucide-react';
import { useAuth } from '../../shared/auth/AuthContext';
import { Button, EmptyState } from '../../shared/ui';

export const SwiggyPlaceholder: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <EmptyState
          title="Swiggy Partner Portal"
          description="Coming from teammate. This portal is owned by the Swiggy Partner track."
          icon={<Bike className="h-6 w-6" aria-hidden="true" />}
          action={
            <Button
              variant="secondary"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Back to login
            </Button>
          }
        />
      </div>
    </div>
  );
};
