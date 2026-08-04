import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Hotel, ArrowLeft, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const AuthenticatedLayout: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col font-inter">
      <header className="bg-slate-900 border-b border-slate-800 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Hotel className="h-6 w-6 text-[#C46210]" />
            <span className="font-montserrat font-bold text-lg">Telso Hotel Asaba</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button size="sm" variant="outline" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="mr-1.5 h-4 w-4" /> Dashboard
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};
