import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Button, EmptyState } from '../../shared/ui';

export const StudentNotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="py-8">
      <EmptyState
        title="Page not found"
        description="The student portal page you are looking for does not exist."
        icon={<Compass className="h-6 w-6" aria-hidden="true" />}
        action={
          <Button variant="primary" onClick={() => navigate('/student')}>
            Back to home
          </Button>
        }
      />
    </div>
  );
};
