import React from 'react';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export const AccessDenied: React.FC<{ message?: string; requiredLevel?: string }> = ({
  message = 'You do not have the required role level to access this executive operational module.',
  requiredLevel = 'Manager (Level 50)',
}) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="glass-panel border border-red-500/20 max-w-md w-full p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto text-red-400">
          <ShieldAlert className="h-8 w-8" />
        </div>

        <div>
          <span className="font-montserrat uppercase tracking-[0.3em] text-red-400 text-xs font-bold">
            Law 1 Enforcement: Access Restricted
          </span>
          <h2 className="font-montserrat font-bold text-2xl text-white mt-2">
            Constitutional Role Guard
          </h2>
          <p className="text-gray-400 font-inter text-sm mt-2">{message}</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left space-y-1 text-xs font-inter text-gray-300">
          <p className="font-semibold text-white">Required Permission Level:</p>
          <p className="text-[#C46210] font-montserrat uppercase font-bold">{requiredLevel}</p>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <Button onClick={() => navigate('/dashboard')} className="w-full bg-[#C46210] hover:bg-[#A8550E] text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> Return to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};
